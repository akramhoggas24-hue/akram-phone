// حسابات الزبائن. الصفحة والتصاور يبقاو ملفات عادية، وهنا غير /api/*
import {DurableObject} from 'cloudflare:workers';

const MIN=60_000,DAY=1440*MIN,KEEP=90*DAY;
// بصمة مفتاح صاحب المحل. المفتاح روحو ماشي مكتوب هنا.
// إذا تسرّب المفتاح: بدّل البصمة، وبدّل BOSS (مثلا owner2) باش يخرجو الأجهزة القديمة
const OWNER='3365b95cba3b15be13266c66246d611fc93e686ed9d826aab39b597448931982';

const BOSS='owner';

const enc=new TextEncoder();
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const same=(a,b)=>{const x=enc.encode(a),y=enc.encode(b);return x.length===y.length&&crypto.subtle.timingSafeEqual(x,y)};
// المتصفح يبعث مفتاح مشتق من كلمة السر (PBKDF2, 600 ألف دورة)، ماشي الكلمة. وهنا نعاودو نخلطوه بملح قبل ما نخزنوه
const mix=async(pass,salt)=>{
 const k=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:20_000},k,256));
};
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export class Accounts extends DurableObject{
 constructor(ctx,env){
  super(ctx,env);
  this.sql=ctx.storage.sql;
  this.hits=new Map();
  this.sql.exec(`CREATE TABLE IF NOT EXISTS users(tel TEXT PRIMARY KEY,name TEXT NOT NULL,salt TEXT NOT NULL,hash TEXT NOT NULL,fav TEXT NOT NULL DEFAULT '[]',made INTEGER NOT NULL,fails INTEGER NOT NULL DEFAULT 0,until INTEGER NOT NULL DEFAULT 0,code TEXT,codeends INTEGER NOT NULL DEFAULT 0);
   CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,tel TEXT NOT NULL,ends INTEGER NOT NULL);
   CREATE INDEX IF NOT EXISTS bytel ON sessions(tel);
   CREATE TABLE IF NOT EXISTS orders(tel TEXT NOT NULL,id TEXT NOT NULL,made INTEGER NOT NULL,items TEXT NOT NULL,sold INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(tel,id));
   CREATE INDEX IF NOT EXISTS bymade ON orders(made);`);
 }
 // عدد المحاولات من نفس الشبكة. في الذاكرة برك، ما نخزنوش عنوان الزبون
 busy(who,max=60){
  const now=Date.now(),a=(this.hits.get(who)||[]).filter(t=>t>now-10*MIN);
  if(a.length>=max)return true;
  if(this.hits.size>5000){for(const[k,v]of this.hits)if(v.at(-1)<now-10*MIN)this.hits.delete(k);if(this.hits.size>5000)this.hits.clear()}
  a.push(now);this.hits.set(who,a);
  return false;
 }
 // حساب واحد ما يقدرش يعمّر القاعدة
 flood(s){return this.busy('t'+s.tel,120)}
 user(tel){return this.sql.exec('SELECT * FROM users WHERE tel=?',tel).toArray()[0]}
 view(u){return{ok:1,tel:u.tel,name:u.name,since:u.made,fav:JSON.parse(u.fav),orders:this.sql.exec('SELECT id,made,items,sold FROM orders WHERE tel=? ORDER BY made DESC',u.tel).toArray().map(o=>({id:o.id,t:o.made,sold:o.sold,items:JSON.parse(o.items)}))}}
 async start(tel){
  const token=random(32),id=await sha(token),now=Date.now();
  this.sql.exec('DELETE FROM sessions WHERE ends<?',now);
  this.sql.exec('INSERT INTO sessions VALUES(?,?,?)',id,tel,now+KEEP);
  this.sql.exec('DELETE FROM sessions WHERE tel=? AND id NOT IN (SELECT id FROM sessions WHERE tel=? ORDER BY ends DESC LIMIT 10)',tel,tel);
  return token;
 }
 async who(token){
  if(!token)return;
  const id=await sha(token),s=this.sql.exec('SELECT * FROM sessions WHERE id=? AND ends>?',id,Date.now()).toArray()[0];
  return s&&{...s,id};
 }
 async signup(ip,{tel,name,pass}){
  if(this.busy(ip))return{err:'slow'};
  if(this.user(tel))return{err:'exists'};
  // 10 حسابات جدد في 10 دقايق من نفس الخط، باش ما يعمروهاش بزبائن خاويين
  if(this.busy(ip+'n',10))return{err:'slow'};
  const salt=random(16),hash=await mix(pass,salt);
  if(this.sql.exec('INSERT INTO users(tel,name,salt,hash,made) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING RETURNING tel',tel,name,salt,hash,Date.now()).toArray().length===0)return{err:'exists'};
  return{...this.view(this.user(tel)),token:await this.start(tel)};
 }
 // تتحسب المحاولة قبل ما نشوفو الكلمة، باش ما يجربوش بزاف في نفس الوقت
 attempt(tel){
  const now=Date.now(),u=this.user(tel);
  if(!u)return{};
  if(u.until>now)return{locked:1};
  const fails=u.until?1:u.fails+1;
  this.sql.exec('UPDATE users SET fails=?,until=? WHERE tel=?',fails,fails>=8?now+15*MIN:0,tel);
  return{u};
 }
 async login(ip,{tel,pass}){
  if(this.busy(ip))return{err:'slow'};
  const{u,locked}=this.attempt(tel);
  if(locked)return{err:'locked'};
  const h=await mix(pass,u?u.salt:'-');
  if(!u||!same(h,u.hash))return{err:'wrong'};
  this.sql.exec('UPDATE users SET fails=0,until=0 WHERE tel=?',tel);
  return{...this.view(u),token:await this.start(tel)};
 }
 async reset(ip,{tel,code,pass}){
  if(this.busy(ip))return{err:'slow'};
  const{u,locked}=this.attempt(tel);
  if(locked)return{err:'locked'};
  if(!u||!u.code||u.codeends<Date.now()||!same(await sha(tel+code),u.code))return{err:'code'};
  const salt=random(16),hash=await mix(pass,salt);
  // الكود يخدم مرة وحدة، والأجهزة القديمة تخرج
  if(this.sql.exec('UPDATE users SET salt=?,hash=?,code=NULL,codeends=0,fails=0,until=0 WHERE tel=? AND code=? RETURNING tel',salt,hash,tel,u.code).toArray().length===0)return{err:'code'};
  this.sql.exec('DELETE FROM sessions WHERE tel=?',tel);
  return{...this.view(u),token:await this.start(tel)};
 }
 // بدّل كلمة السر من داخل الحساب: لازم القديمة، والأجهزة الأخرى تخرج
 async change(ip,token,{old,pass}){
  if(this.busy(ip))return{err:'slow'};
  const s=await this.who(token);
  if(!s||!this.user(s.tel))return{err:'out'};
  const{u,locked}=this.attempt(s.tel);
  if(locked)return{err:'locked'};
  if(!same(await mix(old,u.salt),u.hash))return{err:'old'};
  const salt=random(16),hash=await mix(pass,salt);
  this.sql.exec('UPDATE users SET salt=?,hash=?,code=NULL,codeends=0,fails=0,until=0 WHERE tel=?',salt,hash,s.tel);
  this.sql.exec('DELETE FROM sessions WHERE tel=?',s.tel);
  return{ok:1,token:await this.start(s.tel)};
 }
 async me(token){
  const s=await this.who(token),u=s&&this.user(s.tel);
  if(!u)return{err:'out'};
  const more=s.ends-Date.now()<KEEP-DAY;
  if(more)this.sql.exec('UPDATE sessions SET ends=? WHERE id=?',Date.now()+KEEP,s.id);
  return{...this.view(u),token:more?token:undefined};
 }
 async save(token,{name,fav}){
  const s=await this.who(token);
  if(!s||!this.user(s.tel))return{err:'out'};
  if(this.flood(s))return{err:'slow'};
  if(name)this.sql.exec('UPDATE users SET name=? WHERE tel=?',name,s.tel);
  if(fav)this.sql.exec('UPDATE users SET fav=? WHERE tel=?',JSON.stringify(fav),s.tel);
  return{ok:1};
 }
 // الطلب يتقيد كي يفتح الزبون واتساب. نخليو آخر 50 لكل زبون، منهم 20 برك مازال ما تباعوش
 async order(token,{id,t,items}){
  const s=await this.who(token);
  if(!s||!this.user(s.tel))return{err:'out'};
  if(this.flood(s))return{err:'slow'};
  const now=Date.now();
  this.sql.exec('INSERT INTO orders(tel,id,made,items) VALUES(?,?,?,?) ON CONFLICT DO NOTHING',s.tel,id,t>now-KEEP&&t<now?t:now,JSON.stringify(items));
  this.sql.exec('DELETE FROM orders WHERE tel=? AND id NOT IN (SELECT id FROM orders WHERE tel=? ORDER BY sold DESC,made DESC LIMIT 50)',s.tel,s.tel);
  this.sql.exec('DELETE FROM orders WHERE tel=? AND sold=0 AND id NOT IN (SELECT id FROM orders WHERE tel=? AND sold=0 ORDER BY made DESC LIMIT 20)',s.tel,s.tel);
  return{ok:1};
 }
 async drop(token,id){
  const s=await this.who(token);
  if(!s)return{err:'out'};
  if(this.flood(s))return{err:'slow'};
  this.sql.exec('DELETE FROM orders WHERE tel=? AND id=? AND sold=0',s.tel,id);
  return{ok:1};
 }
 async logout(token){if(token)this.sql.exec('DELETE FROM sessions WHERE id=?',await sha(token));return{ok:1}}
 async remove(token){
  const s=await this.who(token);
  if(!s)return{err:'out'};
  this.wipe(s.tel);
  return{ok:1};
 }
 wipe(tel){this.ctx.storage.transactionSync(()=>{for(const n of['sessions','orders','users'])this.sql.exec(`DELETE FROM ${n} WHERE tel=?`,tel)})}
 // صاحب المحل: يشوف الزبائن، ويخرّج كود للي نسى كلمة السر
 async claim(ip,key){
  if(this.busy(ip+'o',10))return{err:'slow'};
  return same(await sha(key),OWNER)?{ok:1,token:await this.start(BOSS)}:{err:'wrong'};
 }
 async clients(token){
  const s=await this.who(token);
  if(s?.tel!==BOSS)return{err:'out'};
  return{ok:1,all:this.sql.exec('SELECT tel,name,made FROM users ORDER BY made DESC LIMIT 500').toArray(),count:this.sql.exec('SELECT COUNT(*) n FROM users').one().n,
   orders:this.sql.exec('SELECT o.tel,o.id,o.made,o.items,o.sold,u.name FROM orders o JOIN users u ON u.tel=o.tel ORDER BY o.made DESC LIMIT 300').toArray().map(o=>({...o,items:JSON.parse(o.items)}))};
 }
 async mark(token,{tel,id,sold}){
  const s=await this.who(token);
  if(s?.tel!==BOSS)return{err:'out'};
  this.sql.exec('UPDATE orders SET sold=? WHERE tel=? AND id=?',sold?1:0,tel,id);
  return{ok:1};
 }
 // يمسح طلب خاوي (اللي تباع ما يتمسحش)، ولا زبون خاوي بكامل طلباتو
 async clear(token,{tel,id}){
  const s=await this.who(token);
  if(s?.tel!==BOSS)return{err:'out'};
  this.sql.exec('DELETE FROM orders WHERE tel=? AND id=? AND sold=0',tel,id);
  return{ok:1};
 }
 async expel(token,tel){
  const s=await this.who(token);
  if(s?.tel!==BOSS)return{err:'out'};
  // اللي شرا يبقى، باش ما تضيعش المبيعات بالغلطة
  if(this.sql.exec('SELECT 1 FROM orders WHERE tel=? AND sold=1 LIMIT 1',tel).toArray().length)return{err:'sold'};
  this.wipe(tel);
  return{ok:1};
 }
 async code(token,tel){
  const s=await this.who(token);
  if(s?.tel!==BOSS)return{err:'out'};
  const code=[...crypto.getRandomValues(new Uint8Array(24))].filter(x=>x<ABC.length*8).slice(0,8).map(x=>ABC[x%ABC.length]).join('');
  const done=this.sql.exec('UPDATE users SET code=?,codeends=?,fails=0,until=0 WHERE tel=? RETURNING tel',await sha(tel+code),Date.now()+DAY,tel).toArray().length;
  return done?{ok:1,code}:{err:'out'};
 }
}

const TEL=/^0[567]\d{8}$/,PASS=/^[0-9a-f]{64}$/,ID=/^[0-9a-f]{16}$/;
const text=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,n):'';
const list=(v,n)=>Array.isArray(v)?v.filter(x=>typeof x==='string'&&x.length<=160).slice(0,n):undefined;
const goods=v=>Array.isArray(v)&&v.length>0&&v.length<=20&&v.every(x=>x&&typeof x.k==='string'&&x.k.length<=160&&Number.isInteger(x.p)&&x.p>=0&&x.p<1e8)&&v.map(x=>({k:text(x.k,160),p:x.p}));
const cookie=(r,n)=>(r.headers.get('cookie')||'').split(/; */).find(c=>c.startsWith(n+'='))?.slice(n.length+1);
const reply=(d,status=200,cookies=[])=>{
 const h=new Headers({'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});
 for(const c of cookies)h.append('set-cookie',c);
 return new Response(JSON.stringify(d),{status,headers:h});
};
// الكوكي المهمة ما يقدرش الجافاسكريبت يقراها. الثانية (in) تقول للصفحة بلي كاين حساب مفتوح، برك
const give=(n,flag,token)=>{const a=`; Path=/; Secure; SameSite=Lax; Max-Age=${token?KEEP/1000:0}`;return[`__Host-${n}=${token||''}; HttpOnly${a}`,`${flag}=${token?1:''}${a}`]};

// خط IPv6 واحد عندو ملايين العناوين: نحسبوه كواحد (أول 4 أجزاء)
const line=ip=>{
 if(!ip.includes(':'))return ip;
 const[a,b]=ip.split('::'),x=a.split(':').filter(Boolean),y=(b||'').split(':').filter(Boolean);
 return[...x,...Array(b===undefined?0:Math.max(0,8-x.length-y.length)).fill('0'),...y].slice(0,4).map(v=>parseInt(v,16)).join(':');
};

// أكثر من 240 طلب في الدقيقة من نفس الخط: يتوقف هنا، قبل ما يوصل للقاعدة
let minute=0,seen=new Map();
const rush=ip=>{
 const m=Math.floor(Date.now()/MIN),n=m===minute?(seen.get(ip)||0)+1:1;
 if(m!==minute){minute=m;seen=new Map()}
 seen.set(ip,n);return n>240;
};

const api=async(request,env,path)=>{
 const ip=line(request.headers.get('cf-connecting-ip')||'-');
 if(rush(ip))return reply({err:'slow'},429);
 const db=env.ACCOUNTS.get(env.ACCOUNTS.idFromName('shop'),{locationHint:'weur'});
 const mine=cookie(request,'__Host-s'),own=cookie(request,'__Host-o');
 const send=(r,n='s',flag='in')=>{const{token,...d}=r;return reply(d,200,token?give(n,flag,token):r.err==='out'?give(n,flag):[])};
 if(request.method==='GET'){
  if(path==='me')return send(await db.me(mine));
  if(path==='clients')return send(await db.clients(own),'o','own');
  return reply({err:'path'},404);
 }
 if(request.method!=='POST')return reply({err:'path'},405);
 // غير صفحتنا تقدر تبعث
 if(request.headers.get('origin')!==new URL(request.url).origin||!(request.headers.get('content-type')||'').startsWith('application/json'))return reply({err:'path'},403);
 if(+(request.headers.get('content-length')||0)>16_000)return reply({err:'bad'},413);
 const raw=await request.text();
 if(raw.length>16_000)return reply({err:'bad'},413);
 let d;try{d=JSON.parse(raw)}catch{}
 if(!d||typeof d!=='object')return reply({err:'bad'},400);
 const tel=text(d.tel,20),name=text(d.name,40),pass=text(d.pass,64),id=text(d.id,16),account=TEL.test(tel)&&PASS.test(pass);
 if(path==='signup')return account&&name?send(await db.signup(ip,{tel,name,pass})):reply({err:'bad'},400);
 if(path==='login')return account?send(await db.login(ip,{tel,pass})):reply({err:'bad'},400);
 if(path==='reset')return account&&text(d.code,20)?send(await db.reset(ip,{tel,pass,code:text(d.code,20).toUpperCase()})):reply({err:'bad'},400);
 if(path==='pass'){const old=text(d.old,64);return PASS.test(old)&&PASS.test(pass)?send(await db.change(ip,mine,{old,pass})):reply({err:'bad'},400)}
 if(path==='save')return send(await db.save(mine,{name,fav:list(d.fav,60)}));
 if(path==='order'){const items=goods(d.items);return ID.test(id)&&items?send(await db.order(mine,{id,items,t:+d.t||0})):reply({err:'bad'},400)}
 if(path==='drop')return ID.test(id)?send(await db.drop(mine,id)):reply({err:'bad'},400);
 if(path==='logout'){await db.logout(mine);return reply({ok:1},200,give('s','in'))}
 if(path==='remove'){const r=await db.remove(mine);return reply(r,200,give('s','in'))}
 if(path==='owner')return send(await db.claim(ip,text(d.key,80)),'o','own');
 if(path==='ownerout'){await db.logout(own);return reply({ok:1},200,give('o','own'))}
 if(path==='mark')return TEL.test(tel)&&ID.test(id)?send(await db.mark(own,{tel,id,sold:d.sold}),'o','own'):reply({err:'bad'},400);
 if(path==='clear')return TEL.test(tel)&&ID.test(id)?send(await db.clear(own,{tel,id}),'o','own'):reply({err:'bad'},400);
 if(path==='expel')return TEL.test(tel)?send(await db.expel(own,tel),'o','own'):reply({err:'bad'},400);
 if(path==='code')return TEL.test(tel)?send(await db.code(own,tel),'o','own'):reply({err:'bad'},400);
 return reply({err:'path'},404);
};

export default{
 async fetch(request,env){
  const{pathname}=new URL(request.url);
  // عنوان غالط: الزبون يروح للمحل ديراكت
  if(!pathname.startsWith('/api/'))return request.method==='GET'&&(request.headers.get('accept')||'').includes('text/html')?Response.redirect(new URL('/',request.url),302):new Response('Not found',{status:404});
  try{return await api(request,env,pathname.slice(5))}
  catch(e){console.error(JSON.stringify({path:pathname,error:String(e?.message||e)}));return reply({err:'off'},500)}
 }
};
