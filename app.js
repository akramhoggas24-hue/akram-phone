'use strict';
{
const WA='213655999307';
// كل تيليفون سطر. b: الباتري، l: اللون، c: شحال من حبة، p:0 معناها "اسأل على السومة"
const phones=[
 {n:'iPhone 17 Pro Max',k:'iPhone',s:'256 GB',v:'256 512 1024 2048',l:'برتقالي',x:'غير مستعمل',p:345000,i:'iphone-17-pro-max'},
 {n:'iPhone 14 Pro Max',k:'iPhone',s:'128 GB',b:'80%',l:'بنفسجي Deep Purple',x:'مع العلبة',p:132000,i:'iphone-14-pro-max'},
 {n:'iPhone 13 Pro',k:'iPhone',s:'128 GB',b:'82%',l:'جرافيت',x:'أوروبي · مع العلبة',p:107000,i:'iphone-13-pro-graphite'},
 {n:'iPhone 13 Pro',k:'iPhone',s:'128 GB',b:'83%',l:'ذهبي',p:106000,i:'iphone-13-pro-gold'},
 {n:'iPhone 13',k:'iPhone',s:'128 GB',b:'99%',l:'أسود Midnight',p:84000,i:'iphone-13-midnight'},
 {n:'iPhone 13',k:'iPhone',s:'128 GB',b:'88%',c:2,l:'أسود Midnight',p:83000,i:'iphone-13-midnight'},
 {n:'iPhone 13',k:'iPhone',s:'128 GB',b:'77%',l:'أبيض Starlight',p:66200,i:'iphone-13-starlight'},
 {n:'iPhone 12 Pro Max',k:'iPhone',s:'128 GB',b:'88%',l:'أزرق Pacific Blue',x:'أوروبي',p:87000,i:'iphone-12-pro-max'},
 {n:'iPhone 12 Pro',k:'iPhone',s:'256 GB',b:'86%',l:'جرافيت',x:'أوروبي',p:81000,i:'iphone-12-pro'},
 {n:'iPhone 12',k:'iPhone',s:'128 GB',b:'91%',l:'أسود',x:'أوروبي',p:64000,i:'iphone-12'},
 {n:'iPhone 11',k:'iPhone',s:'64 GB',b:'84% و83%',c:2,l:'أسود',p:49000,i:'iphone-11'},
 {n:'iPhone XR',k:'iPhone',s:'64 GB',b:'77%',l:'أزرق',x:'أوروبي',p:35000,i:'iphone-xr'},
 {n:'Samsung Galaxy S23 Ultra',k:'Samsung',s:'12 / 512 GB',c:2,l:'أسود',x:'مستعمل',p:134000,i:'samsung-s23-ultra-black'},
 {n:'Samsung Galaxy A17 5G',k:'Samsung',s:'4 / 128 GB',v:'4/128 6/128 8/128 4/256 8/256',l:'رمادي',x:'غير مستعمل',p:49000,i:'samsung-a17-5g'},
 {n:'Samsung Galaxy A17',k:'Samsung',s:'4 / 128 GB',v:'4/128 6/128 8/128 4/256 8/256',c:2,l:'أزرق',x:'غير مستعمل',p:44000,i:'samsung-a17-blue'},
 {n:'Samsung Galaxy A17',k:'Samsung',s:'4 / 128 GB',v:'4/128 6/128 8/128 4/256 8/256',l:'رمادي',x:'غير مستعمل',p:44000,i:'samsung-a17-grey'},
 {n:'Samsung Galaxy M07',k:'Samsung',s:'4 / 64 GB',l:'أسود',x:'غير مستعمل',p:33000,i:'samsung-m07'},
 {n:'Honor Magic 6 Pro',k:'Honor',s:'16 / 512 GB',l:'أبيض',p:102000,i:'honor-magic6-pro'},
 {n:'OnePlus Ace 2 Pro',k:'OnePlus',s:'16 / 512 GB',l:'رمادي',x:'نسخة صينية',p:67000,i:'oneplus-ace-2-pro'},
 {n:'OnePlus 11R',k:'OnePlus',s:'16 / 512 GB',l:'أسود',p:62500,i:'oneplus-11r'},
 {n:'Honor X50 GT',k:'Honor',s:'12 / 256 GB',l:'أسود',p:52000,i:'honor-x50-gt-black'},
 {n:'Honor X50',k:'Honor',s:'12 / 256 GB',c:2,l:'أسود',p:46000,i:'honor-x50-black'},
 {n:'Honor X50',k:'Honor',s:'8 / 128 GB',l:'برتقالي',p:42000,i:'honor-x50'},
];
// الترجمة: كل كلمة جديدة بالعربية في الصفحة لازم يكون عندها سطر هنا
const FR={
'شريتو':"Acheté",'شوف السلة':"Voir le panier",'تباع ✓':"Vendu ✓",'معانا من':"Client depuis",'طلبات':"Commandes",'شريتهم':"Achetés",'الإعدادات':"Réglages",'الأجهزة الأخرى اللي داخلة بحسابك تخرج وحدها.':"Les autres appareils connectés à votre compte seront déconnectés.",'كلمة السر القديمة':"Ancien mot de passe",'اكتب كلمة السر القديمة.':"Entrez l'ancien mot de passe.",'كلمة السر القديمة غالطة.':"L'ancien mot de passe est incorrect.",'هاد الكلمة ساهلة بزاف ويقدرو يعرفوها. اختار وحدة أخرى.':"Ce mot de passe est trop facile à deviner. Choisissez-en un autre.",'تبدلت كلمة السر.':"Mot de passe modifié.",'الحساب':"Compte",'السلة':"Panier",'زيد للسلة':"Ajouter au panier",'المجموع':"Total",'نحّي':"Retirer",'نحّيه':"Retirer",'ما تخلّص والو هنا. الطلب يتأكد معاك في واتساب.':"Rien à payer ici. La commande se confirme avec vous sur WhatsApp.",'السلة فارغة. ادخل لأي تيليفون ودوس «زيد للسلة».':"Votre panier est vide. Ouvrez un téléphone et appuyez sur « Ajouter au panier ».",'طلباتك':"Vos commandes",'افتح حساب باش تلقى طلباتك في أي جهاز.':"Créez un compte pour retrouver vos commandes sur tous vos appareils.",'في انتظار التأكيد':"En attente de confirmation",'عاود ابعثو في واتساب':"Renvoyer sur WhatsApp",'الطلبات اللي تبعثهم في واتساب يبانو هنا، واللي شريتو ثاني.':"Vos commandes WhatsApp et vos achats apparaissent ici.",'حوس':"Chercher",'حساب جديد':"Nouveau compte",'باش تشوف طلباتك واللي عجبوك.':"Pour voir vos commandes et vos favoris.",'تتبع طلباتك، وتلقى اللي عجبوك في أي جهاز.':"Suivez vos commandes et retrouvez vos favoris sur tous vos appareils.",'نخزنو اسمك ورقمك وطلباتك واللي عجبوك، باش نجاوبوك برك. كلمة السر ما نقدروش نقراوها. وتقدر تمسح حسابك وقت ما تحب.':"Nous gardons votre nom, votre numéro, vos commandes et vos favoris, uniquement pour vous répondre. Nous ne pouvons pas lire votre mot de passe. Vous pouvez supprimer votre compte à tout moment.",'الطلبات':"Commandes",'السومة في الموقع درك:':"Prix actuel sur le site :",'علّم «تباع»':"Marquer « vendu »",'مازال ما كاين حتى طلب.':"Aucune commande pour le moment.",'الطلب يبان هنا كي يفتح الزبون واتساب. ما يعنيش بلي بعثو ولا شرا، حتى تعلّم «تباع».':"La commande apparaît quand le client ouvre WhatsApp. Elle n'est ni envoyée ni achetée à coup sûr, tant que vous ne la marquez pas « vendu ».",'شرا:':"Achats :",'حسابي':"Mon compte",'افتح حسابك':"Créer votre compte",'الاسم':"Nom",'رقم التيليفون':"Numéro de téléphone",'كلمة السر':"Mot de passe",'كلمة السر الجديدة':"Nouveau mot de passe",'8 حروف ولا أرقام على الأقل.':"Au moins 8 lettres ou chiffres.",'ورّي':"Afficher",'خبّي':"Masquer",'افتح الحساب':"Créer le compte",'ادخل لحسابك':"Se connecter",'ادخل':"Se connecter",'نسيت كلمة السر':"Mot de passe oublié",'ابعثلنا في واتساب من نفس الرقم، ونعطوك كود تبدّل بيه كلمة السر.':"Écrivez-nous sur WhatsApp depuis le même numéro : nous vous donnerons un code pour changer le mot de passe.",'اطلب الكود في واتساب':"Demander le code sur WhatsApp",'الكود':"Code",'بدّل كلمة السر':"Changer le mot de passe",'بدّل الاسم':"Modifier le nom",'الاسم اللي يتكتب في رسائل واتساب.':"Le nom ajouté à vos messages WhatsApp.",'احفظ':"Enregistrer",'رجوع':"Retour",'اخرج من الحساب':"Se déconnecter",'امسح الحساب':"Supprimer le compte",'متأكد؟ امسح كلش':"Confirmer : tout supprimer",'ثانية برك…':"Un instant…",'المفضلة':"Favoris",'دوس على القلب فوق أي تيليفون باش تحفظو هنا.':"Appuyez sur le cœur d'un téléphone pour le garder ici.",'ما بقاش في المحل':"N'est plus en magasin",'اكتب اسمك.':"Entrez votre nom.",'الرقم ماشي صحيح. مثال: 0612345678':"Le numéro n'est pas correct. Exemple : 0612345678",'اكتب الكود.':"Entrez le code.",'اكتب كلمة السر.':"Entrez le mot de passe.",'كلمة السر قصيرة. لازم 8 حروف ولا أرقام على الأقل.':"Mot de passe trop court : au moins 8 lettres ou chiffres.",'ما تستعملش رقم تيليفونك ككلمة سر.':"N'utilisez pas votre numéro comme mot de passe.",'هاد الرقم عندو حساب. ادخل بكلمة السر.':"Ce numéro a déjà un compte. Entrez le mot de passe.",'الرقم ولا كلمة السر غالطين.':"Numéro ou mot de passe incorrect.",'محاولات بزاف. عاود بعد ربع ساعة.':"Trop d'essais. Réessayez dans un quart d'heure.",'الكود غالط ولا فات وقتو.':"Code incorrect ou expiré.",'ما قدرناش نوصلو للحساب. عاود بعد شوية.':"Connexion au compte impossible. Réessayez dans un moment.",'زبائن الموقع':"Clients du site",'كود':"Code",'ابعثو':"Envoyer",'مازال ما فتح حتى زبون حساب.':"Aucun client n'a encore de compte.",'إذا زبون نسى كلمة السر: تأكد بلي الرسالة جات من نفس الرقم، دوس على «كود» وابعثهولو.':"Si un client a oublié son mot de passe : vérifiez que le message vient du même numéro, appuyez sur « Code » et envoyez-le-lui.",'اخرج من صفحة صاحب المحل':"Quitter la page du propriétaire",'المفتاح غالط.':"Clé incorrecte.",
'الأقسام':'Catégories','شوف كل التيليفونات':'Voir tous les téléphones','تيليفونات':'Téléphones','تيليفون':'Téléphone','ساعات':'Montres connectées','ساعة':'Montre','طابلات':'Tablettes','بيسي بورتابل':'PC portables','بيسي':'PC portable','اكسسوارات':'Accessoires','شارجورات':'Chargeurs','كابلات':'Câbles','سماعات':'Écouteurs','بوشات':'Coques','حماية الشاشة':'Protège-écrans','باور بانك':'Power banks','ما كاينش في الموقع درك. اسألنا عليه في واتساب.':"Pas sur le site pour le moment. Demandez-nous sur WhatsApp.",'اسأل في واتساب':'Demander sur WhatsApp','لوغو أكرم فون':'Logo Akram Phone','أكرم فون':'Akram Phone','خنشلة':'Khenchela','ڤيترينة أكرم فون':'Vitrine Akram Phone','القائمة':'Menu',
'المتجر':'Boutique','بدّل':'Échange','اطلب موديل':'Demander','المحل':'Magasin','اتصل':'Appeler','اتصل 0655 99 93 07':'Appeler le 0655 99 93 07',
'حوس على تيليفون':'Rechercher un téléphone','ثقتكم هي رأس مالنا':'Votre confiance est notre capital','جرّب التيليفون قبل ما تشريه':"Testez le téléphone avant de l'acheter",'لابتوب وآيباد وساعة وتيليفونات':'PC portable, iPad, montre et téléphones','شوف التيليفونات':'Voir les téléphones','الضمان':'Garantie','6 أشهر':'6 mois',
'تصفية':'Filtrer','الماركة':'Marque','الميزانية':'Budget','امسح التصفية':'Effacer les filtres','الكل':'Tout','بلا حد':'Sans limite','ما كاينش':'Aucun','ما كاين والو':'Aucun téléphone','سكّر':'Fermer',
'آخر تحديث: 30 ديسمبر 2026. الصور رسمية تاع الموديل. إذا اللون ماشي مكتوب، اسألنا عليه. اطلب تصاور التيليفون في واتساب.':"Mise à jour : 30 décembre 2026. Les photos sont celles du modèle officiel. Si la couleur n'est pas indiquée, demandez-nous. Vous pouvez demander les photos du téléphone sur WhatsApp.",
'بدّل تيليفونك':'Échangez votre téléphone',
'قولنا واش عندك وواش تحب تدّي. الرسالة تتحضر في واتساب، وأنت تبعثها ونجاوبوك بالسومة.':"Dites-nous ce que vous avez et ce que vous voulez. Le message se prépare dans WhatsApp, vous l'envoyez et on vous répond avec le prix.",
'خدش خفيف عادي. التيليفون المعاود ما نقبلوهش.':"Une légère rayure ne pose pas de problème. Nous n'acceptons pas les téléphones réparés ou reconditionnés.",'نظيف':'Propre','خدوش':'Rayures',
'التيليفون اللي عندك':'Votre téléphone','مثال: iPhone 12':'Ex. : iPhone 12','الباتري %':'Batterie %','التيليفون اللي تحبو':'Le téléphone que vous voulez','اختار من تيليفونات المحل':'Choisir un téléphone du magasin','ابعث في واتساب':'Envoyer sur WhatsApp',
'اختار التيليفون':'Choisir le téléphone','مازال ما اخترتش':'Pas encore choisi',
'ما لقيتش الموديل اللي تحوس عليه؟':'Vous ne trouvez pas votre modèle ?','اكتب الموديل والميزانية. الرسالة تتحضر في واتساب، وأنت تبعثها.':"Écrivez le modèle et le budget. Le message se prépare dans WhatsApp, vous l'envoyez.",
'الموديل':'Modèle','مثال: iPhone 14 Pro Max':'Ex. : iPhone 14 Pro Max','الميزانية بالدينار':'Budget en dinars','مثال: 130000':'Ex. : 130000','اطلب في واتساب':'Commander sur WhatsApp',
'امسح الطلب':'Supprimer','امسح الزبون':'Supprimer','متأكد؟ امسح':'Confirmer ?','تمسح الطلب.':'Commande supprimée.','تمسح الزبون.':'Client supprimé.','امسح غير الخاويين، وما يرجعوش. الزبون اللي شرا والطلب اللي تباع ما يتمسحوش.':"Supprimez uniquement les faux, c'est définitif. Un client qui a acheté et une commande vendue ne se suppriment pas.",'العنوان':'Adresse','ساعات العمل':'Horaires','السبت حتى الخميس':'Samedi à jeudi','الجمعة':'Vendredi','خنشلة، قدام مستشفى علي بوسحابة، بين لابو بن حورية ولاري عين طويلة':"Khenchela, en face de l'hôpital Ali Boushaba, entre le labo Ben Houria et l'arrêt Aïn Touila",'التيليفون':'Téléphone','إنستغرام':'Instagram','اتصل بالمحل':'Appeler le magasin','وصّلني للمحل':'Itinéraire',
'دج':'DA','اسأل':'Sur demande','اسأل على السومة':'Prix sur demande','متوفر':'Disponible','شوف التفاصيل':'Voir les détails','ما كاينش درك.':'Pas disponible pour le moment.','اطلبو ونعيطولك كي يدخل.':"Faites une demande, on vous appelle dès qu'il arrive.",'اطلب الموديل':'Demander ce modèle',
'الرام / التخزين':'RAM / Stockage','الرام':'RAM','غير متوفر':'Indisponible','التخزين':'Stockage','الباتري':'Batterie','اللون':'Couleur','الحالة':'État','عندك تيليفون قديم؟ بدّلو':'Un ancien téléphone ? Échangez-le',
'Akram Phone خنشلة | أكرم فون، التيليفونات بالسومة':'Akram Phone Khenchela | Téléphones disponibles et prix'};
// كلمات التيليفونات (الألوان والحالة)
const WORDS={'غير مستعمل':'Non utilisé','مستعمل':'Occasion','مع العلبة':'Avec boîte','نسخة صينية':'Version chinoise','أوروبي':'Version européenne','برتقالي':'Orange','جرافيت':'Graphite','ذهبي':'Doré','فضي':'Argent','رمادي':'Gris','أسود':'Noir','أبيض':'Blanc','أزرق':'Bleu','أخضر':'Vert','أحمر':'Rouge','وردي':'Rose','بنفسجي':'Violet','أصفر':'Jaune',' و':' et '};
let fr=false;
const t=s=>fr?FR[s]??s:s;
const tr=s=>{if(fr&&s)for(const w in WORDS)s=s.replaceAll(w,WORDS[w]);return s};
const $=i=>document.getElementById(i);
if(location.protocol==='http:'&&!/^(localhost|127\.)/.test(location.hostname))location.replace('https:'+location.href.slice(5));
// الإطار الذهبي حول الأزرار للي يخدم بالكلافيي برك، ماشي باللمس
const root=document.documentElement;
addEventListener('pointerdown',()=>root.classList.add('tap'),true);addEventListener('keydown',()=>root.classList.remove('tap'),true);
// آيفون قديم (قبل iOS 15.4) ما يعرفش النوافذ
for(const d of document.querySelectorAll('dialog'))if(!d.showModal){d.classList.add('dlg');d.showModal=()=>d.setAttribute('open','');d.close=()=>d.removeAttribute('open')}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const da=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
// الحساب عند السيرفور (worker.js). المفضلة تخدم حتى بلا حساب، وكي يدخل الزبون تتبعو
let acc=null,fav=read('fav',[]),cart=read('cart',[]),orders=read('orders',[]),later=0;
const api=async(p,d)=>{try{const r=await fetch('/api/'+p,d?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(d),keepalive:true}:{});return await r.json()}catch{return{err:'off'}}};
const keepLists=()=>{put('fav',fav);if(acc){clearTimeout(later);later=setTimeout(()=>api('save',{fav}),300)}};
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t+(acc?fr?` Je suis ${acc.name}, ${acc.tel}.`:` أنا ${acc.name}، رقمي ${acc.tel}.`:''));
// الأقسام. حاجة جديدة في الموقع: زيد t:'watch' ولا 'tablet' ولا 'pc' ولا 'acc' في السطر تاعها فوق، وk يكون نفس الاسم اللي هنا
const LOGO={"apple":"M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701","samsung":"M19.8166 10.2808l.0459 2.6934h-.023l-.7793-2.6934h-1.2837v3.3925h.8481l-.0458-2.785h.023l.8366 2.785h1.2264v-3.3925zm-16.149 0l-.6418 3.427h.9284l.4699-3.1175h.0229l.4585 3.1174h.9169l-.6304-3.4269zm5.1805 0l-.424 2.6132h-.023l-.424-2.6132H6.5788l-.0688 3.427h.8596l.023-3.0832h.0114l.573 3.0831h.8711l.5731-3.083h.023l.0228 3.083h.8596l-.0802-3.4269zm-7.2664 2.4527c.0343.0802.0229.1949.0114.2522-.0229.1146-.1031.2292-.3324.2292-.2177 0-.3438-.126-.3438-.3095v-.3323H0v.2636c0 .7679.6074.9971 1.2493.9971.6189 0 1.1346-.2178 1.2149-.7794.0458-.298.0114-.4928 0-.5616-.1605-.722-1.467-.9283-1.5588-1.3295-.0114-.0688-.0114-.1375 0-.1834.023-.1146.1032-.2292.3095-.2292.2063 0 .321.126.321.3095v.2063h.8595v-.2407c0-.745-.6762-.8596-1.1576-.8596-.6074 0-1.1117.2063-1.2034.7564-.023.149-.0344.2866.0114.4585.1376.7106 1.364.9169 1.5358 1.3524m11.152 0c.0343.0803.0228.1834.0114.2522-.023.1146-.1032.2292-.3324.2292-.2178 0-.3438-.126-.3438-.3095v-.3323h-.917v.2636c0 .7564.596.9857 1.2379.9857.6189 0 1.1232-.2063 1.2034-.7794.0459-.298.0115-.4814 0-.5616-.1375-.7106-1.4327-.9284-1.5243-1.318-.0115-.0688-.0115-.1376 0-.1835.0229-.1146.1031-.2292.3094-.2292.1948 0 .321.126.321.3095v.2063h.848v-.2407c0-.745-.6647-.8596-1.146-.8596-.6075 0-1.1004.1948-1.192.7564-.023.149-.023.2866.0114.4585.1376.7106 1.341.9054 1.513 1.3524m2.8882.4585c.2407 0 .3094-.1605.3323-.2522.0115-.0343.0115-.0917.0115-.126v-2.533h.871v2.4642c0 .0688 0 .1948-.0114.2292-.0573.6419-.5616.8482-1.192.8482-.6303 0-1.1346-.2063-1.192-.8482 0-.0344-.0114-.1604-.0114-.2292v-2.4642h.871v2.533c0 .0458 0 .0916.0115.126 0 .0917.0688.2522.3095.2522m7.1518-.0344c.2522 0 .3324-.1605.3553-.2522.0115-.0343.0115-.0917.0115-.126v-.4929h-.3553v-.5043H24v.917c0 .0687 0 .1145-.0115.2292-.0573.6303-.596.8481-1.2034.8481-.6075 0-1.1461-.2178-1.2034-.8481-.0115-.1147-.0115-.1605-.0115-.2293v-1.444c0-.0574.0115-.172.0115-.2293.0802-.6419.596-.8482 1.2034-.8482s1.1347.2063 1.2034.8482c.0115.1031.0115.2292.0115.2292v.1146h-.8596v-.1948s0-.0803-.0115-.1261c-.0114-.0802-.0802-.2521-.3438-.2521-.2521 0-.321.1604-.3438.2521-.0115.0458-.0115.1032-.0115.1605v1.5702c0 .0458 0 .0916.0115.126 0 .0917.0917.2522.3323.2522","xiaomi":"M12 0C8.016 0 4.756.255 2.493 2.516.23 4.776 0 8.033 0 12.012c0 3.98.23 7.235 2.494 9.497C4.757 23.77 8.017 24 12 24c3.983 0 7.243-.23 9.506-2.491C23.77 19.247 24 15.99 24 12.012c0-3.984-.233-7.243-2.502-9.504C19.234.252 15.978 0 12 0zM4.906 7.405h5.624c1.47 0 3.007.068 3.764.827.746.746.827 2.233.83 3.676v4.54a.15.15 0 0 1-.152.147h-1.947a.15.15 0 0 1-.152-.148V11.83c-.002-.806-.048-1.634-.464-2.051-.358-.36-1.026-.441-1.72-.458H7.158a.15.15 0 0 0-.151.147v6.98a.15.15 0 0 1-.152.148H4.906a.15.15 0 0 1-.15-.148V7.554a.15.15 0 0 1 .15-.149zm12.131 0h1.949a.15.15 0 0 1 .15.15v8.892a.15.15 0 0 1-.15.148h-1.949a.15.15 0 0 1-.151-.148V7.554a.15.15 0 0 1 .151-.149zM8.92 10.948h2.046c.083 0 .15.066.15.147v5.352a.15.15 0 0 1-.15.148H8.92a.15.15 0 0 1-.152-.148v-5.352a.15.15 0 0 1 .152-.147Z","oppo":"M2.85 12.786h-.001C1.639 12.774.858 12.2.858 11.321s.781-1.452 1.99-1.465c1.21.013 1.992.588 1.992 1.465s-.782 1.453-1.99 1.465zm.034-3.638h-.073C1.156 9.175 0 10.068 0 11.32s1.156 2.147 2.811 2.174h.073c1.655-.027 2.811-.921 2.811-2.174S4.54 9.175 2.885 9.148zm18.27 3.638c-1.21-.012-1.992-.587-1.992-1.465s.782-1.452 1.991-1.465c1.21.013 1.991.588 1.991 1.465s-.781 1.453-1.99 1.465zm.035-3.638h-.073c-1.655.027-2.811.92-2.811 2.173s1.156 2.147 2.81 2.174h.074C22.844 13.468 24 12.574 24 11.32s-1.156-2.146-2.811-2.173zm-6.126 3.638c-1.21-.012-1.99-.587-1.99-1.465s.78-1.452 1.99-1.465c1.21.013 1.991.588 1.991 1.465s-.781 1.453-1.99 1.465zm.036-3.638h-.073c-.789.013-1.464.222-1.955.574v-.37h-.857v5.5h.857v-1.931c.49.351 1.166.56 1.954.574h.074c1.655-.027 2.81-.921 2.81-2.174s-1.155-2.146-2.81-2.173zm-6.144 3.638c-1.21-.012-1.99-.587-1.99-1.465s.78-1.452 1.99-1.465c1.21.013 1.991.588 1.991 1.465s-.781 1.453-1.99 1.465zm.037-3.638H8.92c-.789.013-1.464.222-1.955.574v-.37h-.856v5.5h.856v-1.931c.491.351 1.166.56 1.955.574a3.728 3.728 0 0 0 .073 0c1.655-.027 2.811-.921 2.811-2.174s-1.156-2.146-2.81-2.173z","vivo":"M19.604 14.101c-1.159 0-1.262-.95-1.262-1.24 0-.29.103-1.242 1.262-1.242h2.062c1.16 0 1.263.951 1.263 1.242 0 .29-.104 1.24-1.263 1.24m-2.062-3.527c-2.142 0-2.333 1.752-2.333 2.287 0 .535.19 2.286 2.333 2.286h2.062c2.143 0 2.334-1.751 2.334-2.286 0-.535-.19-2.287-2.334-2.287m-5.477.107c-.286 0-.345.05-.456.213-.11.164-2.022 3.082-2.022 3.082-.06.09-.126.126-.206.126-.08 0-.145-.036-.206-.126 0 0-1.912-2.918-2.022-3.082-.11-.164-.17-.213-.456-.213h-.668c-.154 0-.224.12-.127.267l2.283 3.467c.354.521.614.732 1.196.732s.842-.21 1.196-.732l2.284-3.467c.096-.146.026-.267-.128-.267m-8.876.284c0-.203.08-.284.283-.284h.505c.203 0 .283.08.283.283v3.9c0 .202-.08.283-.283.283h-.505c-.203 0-.283-.08-.283-.283zm-1.769-.285c-.287 0-.346.05-.456.213-.11.164-2.022 3.082-2.022 3.082-.061.09-.126.126-.206.126-.08 0-.145-.036-.206-.126 0 0-1.912-2.918-2.023-3.082-.11-.164-.169-.213-.455-.213H.175c-.171 0-.224.12-.127.267l2.283 3.467c.355.521.615.732 1.197.732.582 0 .842-.21 1.196-.732l2.283-3.467c.097-.146.044-.267-.127-.267m1.055-.893c-.165-.164-.165-.295 0-.46l.351-.351c.165-.165.296-.165.46 0l.352.351c.165.165.165.296 0 .46l-.352.352c-.164.165-.295.165-.46 0z","huawei":"M3.67 6.14S1.82 7.91 1.72 9.78v.35c.08 1.51 1.22 2.4 1.22 2.4 1.83 1.79 6.26 4.04 7.3 4.55 0 0 .06.03.1-.01l.02-.04v-.04C7.52 10.8 3.67 6.14 3.67 6.14zM9.65 18.6c-.02-.08-.1-.08-.1-.08l-7.38.26c.8 1.43 2.15 2.53 3.56 2.2.96-.25 3.16-1.78 3.88-2.3.06-.05.04-.09.04-.09zm.08-.78C6.49 15.63.21 12.28.21 12.28c-.15.46-.2.9-.21 1.3v.07c0 1.07.4 1.82.4 1.82.8 1.69 2.34 2.2 2.34 2.2.7.3 1.4.31 1.4.31.12.02 4.4 0 5.54 0 .05 0 .08-.05.08-.05v-.06c0-.03-.03-.05-.03-.05zM9.06 3.19a3.42 3.42 0 00-2.57 3.15v.41c.03.6.16 1.05.16 1.05.66 2.9 3.86 7.65 4.55 8.65.05.05.1.03.1.03a.1.1 0 00.06-.1c1.06-10.6-1.11-13.42-1.11-13.42-.32.02-1.19.23-1.19.23zm8.299 2.27s-.49-1.8-2.44-2.28c0 0-.57-.14-1.17-.22 0 0-2.18 2.81-1.12 13.43.01.07.06.08.06.08.07.03.1-.03.1-.03.72-1.03 3.9-5.76 4.55-8.64 0 0 .36-1.4.02-2.34zm-2.92 13.07s-.07 0-.09.05c0 0-.01.07.03.1.7.51 2.85 2 3.88 2.3 0 0 .16.05.43.06h.14c.69-.02 1.9-.37 3-2.26l-7.4-.25zm7.83-8.41c.14-2.06-1.94-3.97-1.94-3.98 0 0-3.85 4.66-6.67 10.8 0 0-.03.08.02.13l.04.01h.06c1.06-.53 5.46-2.77 7.28-4.54 0 0 1.15-.93 1.21-2.42zm1.52 2.14s-6.28 3.37-9.52 5.55c0 0-.05.04-.03.11 0 0 .03.06.07.06 1.16 0 5.56 0 5.67-.02 0 0 .57-.02 1.27-.29 0 0 1.56-.5 2.37-2.27 0 0 .73-1.45.17-3.14z","honor":"M2.601 9.753v1.823H.807V9.753H0v4.498h.807v-1.874h1.794v1.874h.807V9.753h-.807Zm18.671.801h.898c.369 0 .667.297.667.662a.665.665 0 0 1-.667.663h-.898v-1.325Zm-.806-.801v4.498h.806v-2.002l1.68 2.002H24l-1.376-1.64a1.462 1.462 0 0 0-.444-2.858h-1.716.002Zm-7.63-.014v2.807l-1.959-2.807h-.644v4.498h.807v-2.82l1.968 2.82h.633V9.739h-.805Zm-7.532 2.26c0-.832.68-1.506 1.517-1.506A1.51 1.51 0 0 1 8.337 12c0 .832-.679 1.506-1.516 1.506-.403 0-.789-.159-1.073-.441A1.504 1.504 0 0 1 5.304 12v-.001ZM4.497 12c0 .933.566 1.774 1.434 2.132.869.357 1.868.16 2.533-.5.664-.66.863-1.653.503-2.515a2.324 2.324 0 0 0-2.146-1.425 2.316 2.316 0 0 0-2.323 2.307L4.497 12Zm11.04-.001a1.513 1.513 0 0 1 1.518-1.506c.838 0 1.516.675 1.516 1.507a1.513 1.513 0 0 1-1.518 1.506c-.402 0-.788-.159-1.072-.441a1.5 1.5 0 0 1-.444-1.066ZM14.73 12c0 .933.566 1.774 1.434 2.132.868.357 1.868.16 2.532-.5.665-.66.864-1.653.504-2.515a2.325 2.325 0 0 0-2.147-1.425 2.316 2.316 0 0 0-2.323 2.307V12Z","oneplus":"M0 3.74V24h20.26V12.428h-2.256v9.317H2.254V5.995h9.318V3.742zM18.004 0v3.74h-3.758v2.256h3.758v3.758h2.255V5.996H24V3.74h-3.758V0zm-6.45 18.756V8.862H9.562c0 .682-.228 1.189-.577 1.504-.367.297-.91.437-1.556.437h-.245v1.625h2.133v6.31h2.237z","google":"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z","lenovo":"M21.044 12.288c0 .5-.343.867-.815.867-.464 0-.827-.38-.827-.867 0-.51.343-.868.815-.868.464 0 .827.381.827.868zm-14.305-.92a.787.787 0 0 0-.651.307.991.991 0 0 0-.172.738l1.479-.614a.708.708 0 0 0-.656-.43zm6.963.052c-.472 0-.816.358-.816.868 0 .486.364.867.828.867.472 0 .815-.368.815-.867 0-.487-.363-.868-.827-.868zM24 7.997v8.006H0V7.997h24zM5.01 13.05H3.088V9.825H2.23v4.003h2.78v-.777zm1.137-.094l2.163-.897a1.667 1.667 0 0 0-.37-.86c-.284-.33-.704-.505-1.216-.505-.931 0-1.633.686-1.633 1.593 0 .93.704 1.593 1.726 1.593.572 0 1.158-.272 1.432-.589l-.535-.411c-.357.264-.56.326-.885.326-.292 0-.52-.09-.682-.25zm5.57-1.039c0-.709-.507-1.223-1.252-1.223a1.28 1.28 0 0 0-1.005.494v-.442h-.846v3.081h.846v-1.753c0-.316.245-.651.698-.651.35 0 .712.243.712.651v1.753h.847v-1.91zm3.647.37c0-.904-.725-1.593-1.65-1.593-.933 0-1.663.7-1.663 1.593 0 .903.726 1.592 1.651 1.592.932 0 1.662-.7 1.662-1.592zm2.066 1.54l1.268-3.081h-.967l-.765 2.099-.765-2.1h-.966l1.268 3.081h.927zm4.449-1.54c0-.904-.725-1.593-1.65-1.593-.932 0-1.662.7-1.662 1.593 0 .903.725 1.592 1.65 1.592.932 0 1.662-.7 1.662-1.592z","hp":"M12.0069 24h-.3572l2.459-6.7453h3.3796c.5907 0 1.2364-.4533 1.4424-1.0166l2.6652-7.3085c.4396-1.1952-.2473-2.1706-1.525-2.1706h-4.6983l-3.929 10.798-2.2255 6.127C3.929 22.434 0 17.6806 0 12.007 0 6.498 3.7092 1.8546 8.7647.4396L6.4705 6.759 2.6514 17.2547h2.5415L8.4488 8.339h1.9095l-3.2558 8.9158H9.644l3.0223-8.3251c.4396-1.1952-.2473-2.1706-1.525-2.1706h-2.143l2.459-6.7453C11.636 0 11.8145 0 11.9931 0 18.6285 0 24 5.3715 24 12.007c.0137 6.6216-5.3578 11.993-11.9931 11.993zM19.2742 8.325h-1.9096l-2.6789 7.336h1.9096l2.6789-7.336z","dell":"M17.963 14.6V9.324h1.222v4.204h2.14v1.07h-3.362zm-9.784-3.288l2.98-2.292c.281.228.56.458.841.687l-2.827 2.14.611.535 2.827-2.216c.281.228.56.458.841.688a295.83 295.83 0 0 1-2.827 2.216l.61.536 2.83-2.295-.001-1.986h1.223v4.204h2.216v1.07h-3.362v-1.987c-.995.763-1.987 1.529-2.981 2.292l-2.981-2.292c-.144.729-.653 1.36-1.312 1.694-.285.147-.597.24-.915.276-.183.022-.367.017-.551.017H3.516V9.325H5.69a2.544 2.544 0 0 1 1.563.557c.454.36.778.872.927 1.43m-3.516-.917v3.21l.953-.001a1.377 1.377 0 0 0 1.036-.523 1.74 1.74 0 0 0 .182-1.889 1.494 1.494 0 0 0-.976-.766c-.166-.04-.338-.03-.507-.032h-.688zM11.82 0h.337a11.94 11.94 0 0 1 5.405 1.373 12.101 12.101 0 0 1 4.126 3.557A11.93 11.93 0 0 1 24 11.82v.36a11.963 11.963 0 0 1-3.236 8.033A11.967 11.967 0 0 1 12.182 24h-.361a11.993 11.993 0 0 1-4.145-.806 12.04 12.04 0 0 1-4.274-2.836A12.057 12.057 0 0 1 .576 15.67 12.006 12.006 0 0 1 0 12.181v-.361a11.924 11.924 0 0 1 1.992-6.396 12.211 12.211 0 0 1 4.71-4.172A11.875 11.875 0 0 1 11.82 0m-.153 1.23a10.724 10.724 0 0 0-6.43 2.375 10.78 10.78 0 0 0-3.319 4.573 10.858 10.858 0 0 0 .193 8.12 10.788 10.788 0 0 0 3.546 4.421 10.698 10.698 0 0 0 4.786 1.946c1.456.209 2.955.124 4.376-.26a10.756 10.756 0 0 0 5.075-3.062 10.742 10.742 0 0 0 2.686-5.28 10.915 10.915 0 0 0-.122-4.682 10.77 10.77 0 0 0-7.098-7.626 10.78 10.78 0 0 0-3.693-.525z","asus":"M23.904 10.788V9.522h-4.656c-.972 0-1.41.6-1.482 1.182v.018-1.2h-1.368v1.266h1.362zm-6.144.456l-1.368-.078v1.458c0 .456-.228.594-1.02.594H14.28c-.654 0-.93-.186-.93-.594v-1.596l-1.386-.102v1.812h-.03c-.078-.528-.276-1.14-1.596-1.23L6 11.22c0 .666.474 1.062 1.218 1.14l3.024.306c.24.018.414.09.414.288 0 .216-.18.24-.456.24H5.946V11.22l-1.386-.09v3.348h5.646c1.26 0 1.662-.654 1.722-1.2h.03c.156.864.912 1.2 2.19 1.2h1.41c1.494 0 2.202-.456 2.202-1.524zm4.398.258l-4.338-.258c0 .666.438 1.11 1.182 1.17l3.09.24c.24.018.384.078.384.276 0 .186-.168.258-.516.258h-4.212v1.29h4.302c1.356 0 1.95-.474 1.95-1.554 0-.972-.534-1.338-1.842-1.422zm-10.194-1.98h1.386v1.266h-1.386zM3.798 11.07l-1.506-.15L0 14.478h1.686zm7.914-1.548h-4.23c-.984 0-1.416.612-1.518 1.2v-1.2H3.618c-.33 0-.486.102-.642.33l-.648.936h9.384Z","acer":"M23.943 9.364c-.085-.113-.17-.198-.595-.226-.113 0-.453-.029-1.048-.029-1.56 0-2.636.482-3.175 1.417.142-.935-.765-1.417-2.749-1.417-2.324 0-3.798.935-4.393 2.834-.226.709-.226 1.276-.056 1.73h-.567c-.425.027-.992.056-1.36.056-.85 0-1.39-.142-1.588-.425-.17-.255-.17-.737.057-1.446.368-1.162 1.247-1.672 2.664-1.672.737 0 1.445.085 1.445.085.085 0 .142-.113.142-.198l-.028-.085-.057-.397c-.028-.255-.227-.397-.567-.453-.311-.029-.567-.029-.907-.029h-.028c-1.842 0-3.146.624-3.854 1.814.255-1.219-.596-1.814-2.551-1.814-1.105 0-1.9.029-2.353.085-.368.057-.595.199-.68.454l-.17.51c-.028.085.029.142.142.142.085 0 .425-.057.992-.086a24.816 24.816 0 0 1 1.672-.085c1.077 0 1.559.284 1.389.822-.029.114-.114.199-.255.227-1.02.17-1.842.284-2.438.369-1.7.226-2.692.736-2.947 1.587-.369 1.162.538 1.728 2.72 1.728 1.078 0 2.013-.056 2.75-.198.425-.085.652-.17.737-.453l.396-1.304c-.028 1.304.85 1.955 2.721 1.955.794 0 1.559-.028 1.927-.085.369-.056.567-.141.652-.425l.085-.396c.397.623 1.276.935 2.608.935 1.417 0 2.239-.029 2.465-.114a.523.523 0 0 0 .369-.311l.028-.085.17-.539c.029-.085-.028-.142-.142-.142l-.906.057c-.596.029-1.077.057-1.418.057-.651 0-1.076-.057-1.332-.142-.368-.142-.538-.397-.51-.822l2.863-.368c1.275-.17 2.154-.567 2.579-1.19l-.992 3.315c-.028.057 0 .114.028.142.029.028.085.057.199.057h1.19c.198 0 .283-.114.312-.199l1.048-3.656c.142-.481.567-.708 1.36-.708.71 0 1.22 0 1.56.028h.028c.057 0 .17-.028.255-.17l.17-.51c0-.085 0-.17-.057-.227zM4.841 13.73c-.368.057-.907.085-1.587.085-1.219 0-1.729-.255-1.587-.737.113-.34.425-.567.935-.624l2.75-.368zm12.669-2.95c-.114.369-.652.624-1.616.766l-2.295.311.056-.198c.199-.624.454-1.02.794-1.247.34-.227.907-.34 1.7-.34 1.05.028 1.503.255 1.36.708Z"};
const SECS=[
 {s:'phone',t:'تيليفونات',one:'تيليفون',i:'<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M11 18.500h2"/>',l:{iPhone:'apple',Samsung:'samsung',Xiaomi:'xiaomi',Oppo:'oppo',Realme:'',Vivo:'vivo',Huawei:'huawei',Honor:'honor',OnePlus:'oneplus','Google Pixel':'google',Poco:'',Itel:''}},
 {s:'watch',t:'ساعات',one:'ساعة',i:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M8.500 6 9 2.500h6l.5 3.500M8.500 18l.5 3.500h6l.5-3.500M12 9.500V12l1.500 1"/>',l:{'Apple Watch':'apple',Samsung:'samsung',Xiaomi:'xiaomi',Huawei:'huawei',Honor:'honor'}},
 {s:'tablet',t:'طابلات',one:'طابلات',i:'<rect x="4" y="2.500" width="16" height="19" rx="2.500"/><path d="M11 18.500h2"/>',l:{iPad:'apple',Samsung:'samsung',Xiaomi:'xiaomi',Huawei:'huawei',Honor:'honor',Lenovo:'lenovo'}},
 {s:'pc',t:'بيسي بورتابل',one:'بيسي',i:'<rect x="4.500" y="4.500" width="15" height="11" rx="1.500"/><path d="M2.500 19h19"/>',l:{MacBook:'apple',HP:'hp',Dell:'dell',Lenovo:'lenovo',Asus:'asus',Acer:'acer'}},
 {s:'acc',t:'اكسسوارات',one:'',i:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.500" height="6.500" rx="1.500"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="1.500"/>',l:{
  'شارجورات':'<path d="M9 2.500v5M15 2.500v5M6 7.500h12V11a6 6 0 0 1-12 0ZM12 17v4.500"/>','كابلات':'<path d="M8 3v4M6 7h4v4a4 4 0 0 0 4 4h0a4 4 0 0 1 4 4v2"/>','سماعات':'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.500" height="6.500" rx="1.500"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="1.500"/>',
  'بوشات':'<rect x="5.500" y="2.500" width="13" height="19" rx="3"/><rect x="8" y="5" width="5" height="5" rx="1.500"/>','حماية الشاشة':'<path d="M12 2.500 5 5v6c0 4.500 3 8.500 7 10.500 4-2 7-6 7-10.500V5Z"/><path d="m9 11.500 2 2 4-4"/>','باور بانك':'<rect x="5" y="4.500" width="14" height="17" rx="2.500"/><path d="M10 2h4M13 8.500 10.500 13h3L11 17.500"/>'}},
];
const type=p=>p.t||'phone';
const secOf=s=>SECS.find(x=>x.s===s);
const mark=(s,k)=>{const v=secOf(s).l[k];return !v?`<i class="lt">${esc(k[0])}</i>`:LOGO[v]?`<svg class="lo" viewBox="0 0 24 24"><path d="${LOGO[v]}"/></svg>`:`<svg viewBox="0 0 24 24">${v}</svg>`};
const stock=(s,k)=>phones.reduce((a,p)=>a+(type(p)===s&&(!k||p.k===k)?p.c||1:0),0);
let sec='',kind='',cap=0;
const caps=[0,50000,70000,90000,110000,200000];
const mil=n=>fr?`Max ${n/10000} millions`:'حتى '+n/10000+(n<110000?' ملاين':' مليون');
const other=()=>sec?sec!=='phone':phones.some(p=>p.t);
const say=n=>other()?fr?n+' produit'+(n>1?'s':''):n===1?'منتوج واحد':n===2?'زوج منتوجات':n+(n&&n<11?' منتوجات':' منتوج'):fr?n+' téléphone'+(n>1?'s':''):n===1?'تيليفون واحد':n===2?'زوج تيليفونات':n+(n&&n<11?' تيليفونات':' تيليفون');
const hit=(p,k,c)=>(!sec||type(p)===sec)&&(!k||p.k===k)&&(!c||(p.p&&p.p<=c))&&$('q').value.trim().toLowerCase().split(/\s+/).every(w=>(p.n+' '+p.s).toLowerCase().includes(w));
const many=(k,c)=>phones.reduce((s,p)=>s+(hit(p,k,c)?p.c||1:0),0);
const bat=p=>(fr?'Batterie ':'باتري ')+esc(tr(p.b));
const price=p=>`<p class="price${p.p?'':' ask'}">${p.p?`<bdi dir="ltr">${da(p.p)}</bdi> <small>${t('دج')}</small>`:t('اسأل على السومة')}</p>`;
// c: شحال كاين من حبة. بلا c معناها وحدة
const here=p=>{const c=p.c||1;return `<p class="ok"><span><svg viewBox="0 0 24 24"><path d="m4 12.500 5 5L20 6.500"/></svg>${t('متوفر')}</span><b>${fr?c+(c>1?' pièces':' pièce'):c===1?'حبة وحدة':c===2?'زوج حبات':c<11?c+' حبات':c+' حبة'}</b></p>`};
const ltr=s=>esc(s).replace(/\[(.+?)\]/g,'<bdi dir="ltr">$1</bdi>');
const key=p=>[p.n,p.s,p.l,p.b].join('|');
const heart=k=>`<button type="button" class="hr" data-h="${esc(k)}" aria-pressed="${fav.includes(k)}" aria-label="${t('المفضلة')}: ${esc(k.split('|')[0])}"><svg viewBox="0 0 24 24"><path d="M12 20.500C5 16 3 12.500 3 9a4.700 4.700 0 0 1 9-2 4.700 4.700 0 0 1 9 2c0 3.500-2 7-9 11.500Z"/></svg></button>`;
const show=()=>{
 const n=many(kind,cap),X='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 const o=secOf(sec),none=o&&!stock(sec,kind),name=o&&(kind?[o.one&&t(o.one),t(kind)].filter(Boolean).join(' '):t(o.t));
 document.body.classList.toggle('asking',!!none);
 $('cnt').textContent=none?t(o.t):say(n)+(fr?' en magasin':' في المحل');$('fopen').hidden=none;
 const chip=(o,s)=>`<button type="button" data-off="${o}" aria-label="${fr?'Retirer':'نحّي'} ${s}">${s}${X}</button>`;
 $('on').innerHTML=none?'':(o&&sec!=='phone'?chip('s',name):kind?chip('k',kind):'')+(cap?chip('c',mil(cap)):'');
 $('fk').innerHTML=['',...new Set(phones.filter(p=>!sec||type(p)===sec).map(p=>p.k))].map(k=>{const m=many(k,cap);return `<button type="button" data-k="${k}" aria-pressed="${k===kind}"${m||k===kind?'':' disabled'}>${t(k||'الكل')}<small>${m?say(m):t('ما كاينش')}</small></button>`}).join('');
 $('fc').innerHTML=caps.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cap}"${many(kind,c)||c===cap?'':' disabled'}>${c?mil(c):t('الكل')}<small>${c?`<bdi dir="ltr">${da(c)}</bdi> ${t('دج')}`:t('بلا حد')}</small></button>`).join('');
 $('fgo').textContent=n?(fr?'Voir ':'شوف ')+say(n):t('ما كاين والو');$('fclr').hidden=!kind&&!cap;
 if(none){$('list').innerHTML=`<div class="none soon">${kind?mark(sec,kind):`<svg viewBox="0 0 24 24">${o.i}</svg>`}<h2>${name}</h2><p>${t('ما كاينش في الموقع درك. اسألنا عليه في واتساب.')}</p><a class="btn" target="_blank" rel="noopener" href="${esc(wa(fr?`Bonjour, je cherche : ${name}. Est-ce disponible ?`:`السلام، نحوس على ${name}. كاين؟`))}">${t('اسأل في واتساب')}</a><button type="button" class="old" data-all>${t('شوف كل التيليفونات')}</button></div>`;return}
 $('list').innerHTML=phones.map((p,i)=>hit(p,kind,cap)?`<article>
<img src="img/${p.i}.jpg" alt="" width="300" height="300"><h3><bdi dir="ltr">${esc(p.n)}</bdi></h3>
<p class="spec">${[p.s&&`<bdi dir="ltr">${esc(p.s)}</bdi>`,p.b&&bat(p),p.l&&esc(tr(p.l)),p.x&&esc(tr(p.x))].filter(Boolean).join(' · ')}</p>
${here(p)}
${price(p)}
<button type="button" class="btn" data-i="${i}" aria-haspopup="dialog" aria-label="${t('شوف التفاصيل')}: ${esc(p.n)}">${t('شوف التفاصيل')}</button>${heart(key(p))}</article>`:'').join('')
 ||`<div class="none"><p><b>${t('ما كاينش درك.')}</b> ${t('اطلبو ونعيطولك كي يدخل.')}</p><a class="btn" href="#ask">${t('اطلب الموديل')}</a></div>`;
};
// التيليفون غير المستعمل: الزبون يختار الرام والمساحة واللون، غير من السطور اللي كاينين في القائمة فوق.
// v: النسخ الرسمية (رام/مساحة). اللي ما عندهاش سطر تبان "غير متوفر" وما تتختارش، وكي تزيد سطرها تولي تتختار وحدها
const cut=p=>{const a=(typeof p==='string'?p:p.s).replace(/[^\d/]/g,'').split('/');return a[1]?[a[0],a[1],p.l||'']:['',a[0],p.l||'']};
const gb=g=>g>=1024?g/1024+' TB':g+' GB';
const kin=p=>p.x==='غير مستعمل'?phones.filter(o=>o.n===p.n&&o.x===p.x):[];
let cur=null;
const fill=()=>{
 const p=cur,me=cut(p),ks=kin(p).map(cut),vs=(p.v||'').split(' ').filter(Boolean).map(cut);
 const chips=(name,k,txt)=>{const has=new Set(ks.map(v=>v[k])),l=[...new Set([...ks,...vs].map(v=>v[k]))].filter(Boolean).sort((a,b)=>a-b||0);return l.length?`<div class="opt" role="group" aria-label="${t(name)}"><b>${t(name)}</b><div>${l.map(x=>`<button type="button" data-o="${k}" data-x="${esc(x)}" aria-pressed="${me[k]===x}"${has.has(x)?'':' disabled'}><bdi>${txt(x)}</bdi>${has.has(x)?'':`<small>${t('غير متوفر')}</small>`}</button>`).join('')}</div></div>`:''};
 const pickers=chips('الرام',0,x=>gb(+x))+chips('التخزين',1,x=>gb(+x))+chips('اللون',2,x=>esc(tr(x)));
 const all=[!ks.length&&[/\//.test(p.s)?'الرام / التخزين':'التخزين',p.s&&`[${p.s}]`],['الباتري',tr(p.b)],!ks.length&&['اللون',tr(p.l)],['الحالة',tr(p.x)],['الضمان',t('6 أشهر')]].filter(r=>r&&r[1]);
 $('boxin').innerHTML=`<img src="img/${p.i}.jpg" alt="${esc(p.n)}" width="300" height="300"><div><h2 id="boxn"><bdi dir="ltr">${esc(p.n)}</bdi></h2><div aria-live="polite">${price(p)}${here(p)}</div>
${pickers}<dl>${all.map(([a,b])=>`<div><dt>${t(a)}</dt><dd>${ltr(b)}</dd></div>`).join('')}</dl></div>
<div class="foot"><a class="btn" target="_blank" rel="noopener" href="${esc(wa(fr?`Bonjour, je voudrais des informations sur : ${[p.n,p.s,tr(p.l),p.b&&'batterie '+tr(p.b)].filter(Boolean).join(' ')}${p.p?` à ${da(p.p)} DA. Est-il toujours disponible ?`:'. Est-il toujours disponible, et à quel prix ?'}`:`السلام، حاب نسقسي على ${[p.n,p.s,p.l,p.b&&'باتري '+p.b].filter(Boolean).join(' ')}${p.p?` بـ ${da(p.p)} دج`:'، شحال السومة'}. مازال كاين؟`))}">${t('اطلب في واتساب')}</a><button type="button" class="btn alt" id="add">${t(cart.includes(key(p))?'شوف السلة':'زيد للسلة')}</button><a class="old" href="#swap" data-w="${phones.indexOf(p)}">${t('عندك تيليفون قديم؟ بدّلو')}</a></div>`;
};
const like=e=>{const h=e.target.closest('[data-h]');if(!h)return false;const k=h.dataset.h;fav=fav.includes(k)?fav.filter(x=>x!==k):[k,...fav].slice(0,60);keepLists();h.setAttribute('aria-pressed',fav.includes(k));mine();return true};
const open=p=>{cur=p;fill();$('box').showModal();$('box').scrollTop=0};
$('list').onclick=e=>{if(like(e))return;const b=e.target.closest('[data-i]');if(b)open(phones[b.dataset.i]);else if(e.target.closest('[data-all]')){sec=kind='';cap=0;show();$('shop').scrollIntoView()}};
$('box').onclick=e=>{const w=e.target.closest('[data-w]'),o=e.target.closest('[data-o]');
 if(o){const k=+o.dataset.o,x=o.dataset.x,me=cut(cur),near=q=>cut(q).filter((v,i)=>i!==k&&v===me[i]).length;
  // ياخذ الاختيار الجديد ويخلي الباقي كيما كان إذا كاين في المحل
  cur=kin(cur).filter(q=>cut(q)[k]===x).sort((a,b)=>near(b)-near(a))[0];
  fill();$('box').querySelector(`[data-o="${k}"][data-x="${CSS.escape(x)}"]`).focus({preventScroll:true});return}
 if(w){want=+w.dataset.w;swap()}
 if(e.target.closest('#add')){const k=key(cur);if(cart.includes(k)){$('box').close();return to('cart')}cart=[...cart,k].slice(-20);put('cart',cart);bag();$('add').textContent=t('شوف السلة');return}
 if(e.target.closest('.foot a.btn'))place([cur]);
 if(w||e.target===$('box')||e.target.closest('#shut'))$('box').close()};
const states=['نظيف','خدوش'];
let want=-1,state=0,brand='';
const sub=p=>[p.s&&`<bdi dir="ltr">${esc(p.s)}</bdi>`,p.b&&bat(p),p.l&&esc(tr(p.l))].filter(Boolean).join(' · ');
const swap=()=>{
 const m=$('mine').value.trim(),b=+$('batt').value.replace(/\D/g,''),p=phones[want],go='<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>';
 $('cond').innerHTML=states.map((s,i)=>`<button type="button" data-s="${i}" aria-pressed="${i===state}">${t(s)}</button>`).join('');
 $('want').innerHTML=p?`<img src="img/${p.i}.jpg" alt="" width="52" height="52"><span><b><bdi dir="ltr">${esc(p.n)}</bdi></b><small>${p.p?`<bdi dir="ltr">${da(p.p)}</bdi> ${t('دج')}`:''}${p.p&&p.l?' · ':''}${p.l?esc(tr(p.l)):''}</small></span>${go}`
  :`<svg viewBox="0 0 24 24"><rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M11 18.500h2"/></svg><span>${t('اختار من تيليفونات المحل')}</span>${go}`;
 $('swsend').href=wa(fr
  ?`Bonjour, je voudrais échanger mon ${m||'téléphone'} (${state?'avec rayures':'propre'}, jamais réparé)${b&&b<=100?`, batterie ${b}%`:''}${p?`, contre ${[p.n,p.s,tr(p.l)].filter(Boolean).join(' ')}${p.p?` à ${da(p.p)} DA`:''}. Combien dois-je ajouter ?`:'. Vous le reprenez à combien ?'}`
  :`السلام، حاب نبدّل ${m||'تيليفوني'}، ${state?'فيه خدوش':'نظيف'}، ماشي معاود${b&&b<=100?`، الباتري ${b}%`:''}. ${p?`ونحب ندّي ${[p.n,p.s,p.l].filter(Boolean).join(' ')}${p.p?` بـ ${da(p.p)} دج`:''}. شحال نزيد؟`:'شحال يسوى؟'}`);
};
const rows=()=>{
 $('pk').innerHTML=['',...new Set(phones.map(p=>p.k))].map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===brand}">${k||t('الكل')}</button>`).join('');
 $('pl').innerHTML=phones.map((p,i)=>!brand||p.k===brand?`<button type="button" class="row" data-r="${i}" aria-pressed="${i===want}"><img src="img/${p.i}.jpg" alt="" width="52" height="52"><span><b><bdi dir="ltr">${esc(p.n)}</bdi></b><small>${sub(p)}</small></span><i>${p.p?`<bdi dir="ltr">${da(p.p)}</bdi> <small>${t('دج')}</small>`:t('اسأل')}</i></button>`:'').join('');
};
$('cond').onclick=e=>{const b=e.target.closest('button');if(!b)return;state=+b.dataset.s;swap();$('cond').children[state].focus({preventScroll:true})};
$('want').onclick=()=>{brand='';rows();$('pick').showModal();$('pick').scrollTop=0};
$('pick').onclick=e=>{
 const k=e.target.closest('#pk button'),r=e.target.closest('.row');
 if(k){brand=k.dataset.k;rows();$('pick').scrollTop=0;$('pk').querySelector('[aria-pressed=true]').focus({preventScroll:true});return}
 if(r)want=+r.dataset.r;else if(e.target.closest('#pnone'))want=-1;else if(e.target!==$('pick')&&!e.target.closest('[data-x]'))return;
 swap();$('pick').close();
};
// السلة والطلبات. الطلب يتبعث في واتساب، ويتقيد هنا (وفي الحساب إذا كاين) كي يفتح الزبون واتساب
const line=(k,end='',p0)=>{const i=phones.findIndex(p=>key(p)===k),p=phones[i],[n,s,l,b]=k.split('|'),da0=p0??p?.p;return `<div>${p?`<button type="button" class="row" data-r="${i}"><img src="img/${p.i}.jpg" alt="" width="52" height="52">`:'<div class="row">'}<span><b><bdi dir="ltr">${esc(n)}</bdi></b><small>${sub({s,l,b})}${p||p0!=null?'':' · '+t('ما بقاش في المحل')}</small></span><i>${da0?`<bdi dir="ltr">${da(da0)}</bdi> <small>${t('دج')}</small>`:p||p0!=null?t('اسأل'):''}</i>${p?'</button>':'</div>'}${end}</div>`};
const sum=a=>a.length>1&&a.every(Boolean)?`<p class="sum"><span>${t('المجموع')}</span><b><bdi dir="ltr">${da(a.reduce((x,y)=>x+y,0))}</bdi> <small>${t('دج')}</small></b></p>`:'';
const order=items=>{
 const a=items.map(({k,p})=>{const[n,s,l,b]=k.split('|');return fr?[n,s,tr(l),b&&'batterie '+tr(b)].filter(Boolean).join(' ')+(p?` : ${da(p)} DA`:' : prix ?'):[n,s,l,b&&'باتري '+b].filter(Boolean).join(' ')+(p?`: ${da(p)} دج`:': شحال؟')}),all=items.every(x=>x.p)&&a.length>1?da(items.reduce((x,y)=>x+y.p,0)):'';
 return wa((fr?'Bonjour, je voudrais commander :\n':'السلام، نحب نطلب:\n')+a.map((x,i)=>a.length>1?`${i+1}. ${x}`:x).join('\n')+(all?fr?`\nTotal : ${all} DA`:`\nالمجموع: ${all} دج`:'')+(fr?'\nEst-ce toujours disponible ?':a.length>1?'\nمازالهم كاينين؟':'\nمازال كاين؟'));
};
const lift=o=>api('order',{id:o.id,t:o.t,items:o.items}).then(r=>{if(r.ok){o.up=1;put('orders',orders)}});
const place=ps=>{
 const items=ps.map(p=>({k:key(p),p:p.p||0})),same=o=>o&&!o.sold&&Date.now()-o.t<864e5&&JSON.stringify(o.items)===JSON.stringify(items);
 if(same(orders[0]))return;
 const o={id:[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join(''),t:Date.now(),items,sold:0};
 orders=[o,...orders].slice(0,50);put('orders',orders);if(acc)lift(o);bag();mine();
};
const find=k=>phones.find(p=>key(p)===k);
const day=x=>`<bdi dir="ltr">${new Date(x).toLocaleDateString('fr-DZ')}</bdi>`;
const past=()=>orders.length?orders.map(o=>`<div class="od"><p class="oh"><b class="${o.sold?'yes':''}">${t(o.sold?'شريتو':'في انتظار التأكيد')}</b><span>${day(o.t)}</span></p><div class="li">${o.items.map(x=>line(x.k,'',x.p)).join('')}${sum(o.items.map(x=>x.p))}</div>${o.sold?'':`<p class="oa"><a class="old" target="_blank" rel="noopener" href="${esc(order(o.items))}">${t('عاود ابعثو في واتساب')}</a><button type="button" class="old" data-drop="${o.id}">${t('نحّيه')}</button></p>`}</div>`).join(''):`<div class="li"><p>${t('الطلبات اللي تبعثهم في واتساب يبانو هنا، واللي شريتو ثاني.')}</p></div>`;
const X='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>';
const bag=()=>{
 const b=$('bag').querySelector('b'),ps=cart.map(find).filter(Boolean);
 b.textContent=cart.length;b.hidden=!cart.length;$('bag').ariaLabel=t('السلة')+(cart.length?` (${cart.length})`:'');
 $('cartin').innerHTML=`<div class="slim"><h2>${t('السلة')}</h2>${cart.length?`<div class="li">${cart.map(k=>line(k,`<button type="button" class="rm" data-rm="${esc(k)}" aria-label="${t('نحّي')} ${esc(k.split('|')[0])}">${X}</button>`)).join('')}${sum(ps.map(p=>p.p))}</div>${ps.length?`<a class="btn" id="csend" target="_blank" rel="noopener" href="${esc(order(ps.map(p=>({k:key(p),p:p.p||0}))))}">${t('اطلب في واتساب')}</a><p class="small">${t('ما تخلّص والو هنا. الطلب يتأكد معاك في واتساب.')}</p>`:''}`
  :`<div class="li"><p>${t('السلة فارغة. ادخل لأي تيليفون ودوس «زيد للسلة».')}</p></div><a class="btn" href="#shop">${t('شوف التيليفونات')}</a>`}
 ${orders.length?`<h3>${t('طلباتك')}</h3>${past()}${acc?'':`<p class="small"><a href="#me">${t('افتح حساب باش تلقى طلباتك في أي جهاز.')}</a></p>`}`:''}</div>`;
};
const to=v=>{history.pushState(null,'','#'+v);go()};
const rowTap=e=>{const r=e.target.closest('.row[data-r]'),d=e.target.closest('[data-drop]');
 if(r){open(phones[r.dataset.r]);return true}
 if(d){const id=d.dataset.drop;orders=orders.filter(o=>o.id!==id);put('orders',orders);if(acc)api('drop',{id});bag();mine();return true}};
$('cartin').onclick=e=>{
 if(rowTap(e))return;const r=e.target.closest('[data-rm]');
 if(r){cart=cart.filter(k=>k!==r.dataset.rm);put('cart',cart);bag();return}
 // نستناو واتساب يتفتح قبل ما نفرغو السلة
 if(e.target.closest('#csend')){const ps=cart.map(find).filter(Boolean);setTimeout(()=>{cart=[];put('cart',cart);place(ps);bag();scrollTo(0,0)},600)}
};
// mode: up يفتح حساب، in يدخل، lost نسى كلمة السر، name يبدل الاسم
let mode=read('had')?'in':'up',sure=false,own=null,given={},doom='';
const flag=n=>document.cookie.split('; ').includes(n+'=1');
const WHY={old:'كلمة السر القديمة غالطة.',exists:'هاد الرقم عندو حساب. ادخل بكلمة السر.',wrong:'الرقم ولا كلمة السر غالطين.',locked:'محاولات بزاف. عاود بعد ربع ساعة.',slow:'محاولات بزاف. عاود بعد ربع ساعة.',code:'الكود غالط ولا فات وقتو.',off:'ما قدرناش نوصلو للحساب. عاود بعد شوية.'};
const ICON={mn:'<path d="M4.500 20.500a7.500 7.500 0 0 1 15 0"/><circle cx="12" cy="8" r="4.500"/>',mt:'<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M11 18.500h2"/>',mk:'<path d="M4 8h16M4 16h16M10 3 8 21M16 3l-2 18"/>',mp:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7a4 4 0 0 1 8 0v3.500"/>'};
const icon=id=>`<svg viewBox="0 0 24 24">${ICON[id]}</svg>`;
const field=(id,label,attrs,v='')=>`<div class="lab"><label for="${id}">${t(label)}</label><div class="fi">${icon(id)}<input id="${id}" ${attrs} value="${esc(v)}"></div></div>`;
const secret=(label,auto,id='mp')=>`<div class="lab"><label for="${id}">${t(label)}</label><div class="fi">${icon('mp')}<input id="${id}" name="${id==='mp'?'password':'old'}" type="password" autocomplete="${auto}" maxlength="100" dir="ltr" placeholder="••••••••"><button type="button" data-eye aria-pressed="false">${t('ورّي')}</button></div>${auto==='new-password'?`<small>${t('8 حروف ولا أرقام على الأقل.')}</small>`:''}</div>`;
const side=(h,p)=>`<img class="mk" src="img/logo.jpg" alt="" width="64" height="64"><h2>${t(h)}</h2><p>${t(p)}</p>`;
const tabs=()=>`<div class="tabs" role="group" aria-label="${t('حسابي')}"><button type="button" data-m="in" aria-pressed="${mode==='in'}">${t('ادخل')}</button><button type="button" data-m="up" aria-pressed="${mode==='up'}">${t('حساب جديد')}</button></div>`;
const swapTo=(m,s)=>`<button type="button" class="old" data-m="${m}">${t(s)}</button>`;
const mine=()=>{
 $('acc').firstElementChild.innerHTML=icon('mn');$('acc').classList.toggle('on',!!acc);
 const old=$('mf')&&$('mf').dataset.m===mode?['mn','mt','mk','mo','mp'].map(i=>[i,$(i)&&$(i).value]):[];
 const tel=field('mt','رقم التيليفون','name="tel" type="tel" inputmode="tel" autocomplete="'+(mode==='up'?'tel':'username')+'" maxlength="20" dir="ltr" placeholder="06 12 34 56 78"');
 const form=(inner,b,foot)=>`<form id="mf" method="post" data-m="${mode}" novalidate>${inner}<p class="bad" id="mb" role="alert"></p><button class="btn"><span>${t(b)}</span><svg viewBox="0 0 24 24"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>${foot}</form>`;
 const note=s=>`<p class="note">${icon('mp')}<span>${t(s)}</span></p>`;
 const inside=acc&&!['name','pass'].includes(mode),bought0=orders.filter(o=>o.sold).reduce((n,o)=>n+o.items.length,0);
 const act=(m,s,d,c='')=>`<button type="button" class="act ${c}" data-m="${m}"><svg viewBox="0 0 24 24">${d}</svg><span>${t(s)}</span><svg class="go1" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button>`;
 const stat=(n,s,d,to)=>`<button type="button" data-go="${to}"><svg viewBox="0 0 24 24">${d}</svg><b>${n}</b><span>${t(s)}</span></button>`;
 const HEART='<path d="M12 20.500C5 16 3 12.500 3 9a4.700 4.700 0 0 1 9-2 4.700 4.700 0 0 1 9 2c0 3.500-2 7-9 11.500Z"/>',LIST='<path d="M6 3h12v18l-3-2-3 2-3-2-3 2ZM9.500 8h5M9.500 12h5"/>',DONE='<circle cx="12" cy="12" r="9"/><path d="m8 12.500 2.800 2.800L16 9.500"/>';
 const top=inside?`<div class="member"><div class="mtop"><img src="img/logo.jpg" alt="" width="52" height="52"><p><b><bdi dir="ltr">Akram Phone</bdi></b><small>${t('خنشلة')}</small></p></div><h2><bdi>${esc(acc.name)}</bdi></h2><p class="mbot"><bdi dir="ltr">${esc(acc.tel.replace(/(\d\d)(?=\d)/g,'$1 '))}</bdi>${acc.since?`<small>${t('معانا من')} ${new Date(acc.since).toLocaleDateString(fr?'fr-FR':'ar-DZ',{month:'long',year:'numeric'})}</small>`:''}</p></div>
 <div class="stats">${stat(orders.length,'طلبات',LIST,'mo1')}${stat(bought0,'شريتهم',DONE,'mo1')}${stat(fav.length,'المفضلة',HEART,'mf1')}</div>`
  :`<div class="card">${mode==='name'&&acc?side('بدّل الاسم','الاسم اللي يتكتب في رسائل واتساب.')+form(field('mn','الاسم','autocomplete="name" maxlength="40"',acc.name),'احفظ',swapTo('back','رجوع'))
  :mode==='pass'&&acc?side('بدّل كلمة السر','الأجهزة الأخرى اللي داخلة بحسابك تخرج وحدها.')+form(secret('كلمة السر القديمة','current-password','mo')+secret('كلمة السر الجديدة','new-password'),'احفظ',swapTo('back','رجوع'))
  :mode==='in'?side('ادخل لحسابك','باش تشوف طلباتك واللي عجبوك.')+tabs()+form(tel+secret('كلمة السر','current-password'),'ادخل',swapTo('lost','نسيت كلمة السر'))
  :mode==='lost'?side('نسيت كلمة السر','ابعثلنا في واتساب من نفس الرقم، ونعطوك كود تبدّل بيه كلمة السر.')+`<a class="btn alt" id="askcode" target="_blank" rel="noopener" href="${esc(wa(fr?"Bonjour, j'ai oublié le mot de passe de mon compte sur le site. Pouvez-vous m'envoyer un code ?":'السلام، نسيت كلمة السر تاع حسابي في الموقع. ابعثولي كود.'))}">${t('اطلب الكود في واتساب')}</a>`+form(tel+field('mk','الكود','autocomplete="one-time-code" autocapitalize="characters" maxlength="12" dir="ltr"')+secret('كلمة السر الجديدة','new-password'),'بدّل كلمة السر',swapTo('in','رجوع'))
  :side('افتح حسابك','تتبع طلباتك، وتلقى اللي عجبوك في أي جهاز.')+tabs()+form(field('mn','الاسم','name="name" autocomplete="name" maxlength="40"')+tel+secret('كلمة السر','new-password'),'افتح الحساب',note('نخزنو اسمك ورقمك وطلباتك واللي عجبوك، باش نجاوبوك برك. كلمة السر ما نقدروش نقراوها. وتقدر تمسح حسابك وقت ما تحب.'))}</div>`;
 const bought=x=>own.orders.filter(o=>o.sold&&o.tel===x).flatMap(o=>o.items.map(i=>esc(i.k.split('|')[0]))).join('، ');
 const cog=inside?`<div class="acts"><h3>${t('الإعدادات')}</h3><div class="li">${act('name','بدّل الاسم',ICON.mn)}${act('pass','بدّل كلمة السر',ICON.mp)}${act('out','اخرج من الحساب','<path d="M14 4H5v16h9M10 12h11m-4-4 4 4-4 4"/>')}${act('del',sure?'متأكد؟ امسح كلش':'امسح الحساب','<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>','red')}</div></div>`:'';
 const del=(id,tel,s)=>`<button type="button" class="old red" data-del="${tel}${id}" data-id="${id}" data-tel="${tel}">${t(doom===tel+id?'متأكد؟ امسح':s)}</button>`;
 const boss=own?`<div class="mine boss"><div><h3>${t('الطلبات')} <small>${own.orders.length}</small></h3>${own.orders.length?own.orders.map(o=>`<div class="od"><p class="oh"><b><bdi>${esc(o.name)}</bdi></b><a target="_blank" rel="noopener" href="https://wa.me/213${o.tel.slice(1)}"><bdi dir="ltr">${o.tel}</bdi></a><span>${day(o.made)}</span></p><div class="li">${o.items.map(x=>line(x.k,'',x.p)+(find(x.k)&&(find(x.k).p||0)!==x.p?`<p class="diff">${t('السومة في الموقع درك:')} <bdi dir="ltr">${da(find(x.k).p||0)}</bdi></p>`:'')).join('')}${sum(o.items.map(x=>x.p))}</div><p class="oa"><button type="button" class="btn ${o.sold?'':'alt'}" data-sold="${o.id}" data-tel="${o.tel}" aria-pressed="${!!o.sold}">${t(o.sold?'تباع ✓':'علّم «تباع»')}</button>${o.sold?'':del(o.id,o.tel,'امسح الطلب')}</p></div>`).join(''):`<div class="li"><p>${t('مازال ما كاين حتى طلب.')}</p></div>`}<p>${t('الطلب يبان هنا كي يفتح الزبون واتساب. ما يعنيش بلي بعثو ولا شرا، حتى تعلّم «تباع».')}</p></div>
<div><h3>${t('زبائن الموقع')} <small>${own.count}</small></h3><div class="li">${own.all.length?own.all.map(u=>`<div class="cl"><p><b><bdi>${esc(u.name)}</bdi></b><br><a target="_blank" rel="noopener" href="https://wa.me/213${u.tel.slice(1)}"><bdi dir="ltr">${u.tel}</bdi></a> · ${day(u.made)}${bought(u.tel)?`<br>${t('شرا:')} <bdi dir="ltr">${bought(u.tel)}</bdi>`:''}</p><div class="ca">${given[u.tel]?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/213${u.tel.slice(1)}?text=${encodeURIComponent(`السلام ${u.name}، هذا الكود باش تبدّل كلمة السر في موقع أكرم فون: ${given[u.tel]}\nيخدم 24 ساعة. ما تعطيه لحتى واحد.`)}"><bdi dir="ltr">${given[u.tel]}</bdi>&nbsp;· ${t('ابعثو')}</a>`:`<button type="button" class="old" data-code="${u.tel}">${t('كود')}</button>`}${bought(u.tel)?'':del('',u.tel,'امسح الزبون')}</div></div>`).join(''):`<p>${t('مازال ما فتح حتى زبون حساب.')}</p>`}</div>
<p>${t('إذا زبون نسى كلمة السر: تأكد بلي الرسالة جات من نفس الرقم، دوس على «كود» وابعثهولو.')}</p>
<p>${t('امسح غير الخاويين، وما يرجعوش. الزبون اللي شرا والطلب اللي تباع ما يتمسحوش.')}</p>${swapTo('ownerout','اخرج من صفحة صاحب المحل')}</div></div>`:'';
 const hearts=fav.length?fav.map(k=>line(k,heart(k))).join(''):`<p>${t('دوس على القلب فوق أي تيليفون باش تحفظو هنا.')}</p>`;
 const lists=`${acc||orders.length?`<div id="mo1"><h3>${t('طلباتك')}</h3>${past()}</div>`:''}<div id="mf1"><h3>${t('المفضلة')}</h3><div class="li">${hearts}</div></div>`;
 $('mein').classList.toggle('wide',!!inside);
 $('mein').innerHTML=boss+(inside?`<div class="prof"><div class="pa">${top}</div><div class="pb">${lists}</div>${cog}</div>`:`${top}${acc?'':`<div class="mine">${lists}</div>`}`);
 for(const[i,v]of old)if($(i)&&v!=null)$(i).value=v;
};
// رسالة صغيرة تبان وتروح
const tell=s=>{const e=$('say');e.textContent=t(s);e.classList.add('on');clearTimeout(tell.x);tell.x=setTimeout(()=>e.classList.remove('on'),2600)};
const redo=()=>{show();link();swap();bag();mine()};
const enter=r=>{
 const a=[...new Set([...fav,...r.fav])].slice(0,60),mine=orders.filter(o=>!o.up&&!r.orders.some(x=>x.id===o.id));
 acc={name:r.name,tel:r.tel,since:r.since};put('had',1);mode='';sure=false;
 orders=[...mine,...r.orders.map(o=>({...o,up:1}))].sort((x,y)=>y.t-x.t);put('orders',orders);mine.forEach(lift);
 fav=a;if(a.length!==r.fav.length)keepLists();else put('fav',fav);
 redo();
};
const leave=()=>{clearTimeout(later);acc=null;fav=[];cart=[];orders=[];put('fav',fav);put('cart',cart);put('orders',orders);mode='in';sure=false;redo()};
const boss=async()=>{const r=await api('clients');own=r.ok?r:null;mine()};
// كلمة السر ما تخرجش من الجهاز: نبعثو مفتاح مشتق منها
const lock=async(tel,pass)=>{const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pass.normalize('NFKC')),'PBKDF2',false,['deriveBits']);return[...new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('akram-phone|'+tel),iterations:600000},k,256))].map(x=>x.toString(16).padStart(2,'0')).join('')};
$('me').onclick=async e=>{
 if(like(e)||rowTap(e))return;
 const q=s=>e.target.closest(s),sold=q('[data-sold]'),m=q('button[data-m]')?.dataset.m,eye=q('[data-eye]'),c=q('[data-code]');
 if(q('[data-go]'))return $(q('[data-go]').dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if(sold){sold.disabled=true;await api('mark',{tel:sold.dataset.tel,id:sold.dataset.sold,sold:sold.getAttribute('aria-pressed')==='true'?0:1});return boss()}
 if(eye){const f=eye.parentNode.querySelector('input'),on=f.type==='password';f.type=on?'text':'password';eye.setAttribute('aria-pressed',on);eye.textContent=t(on?'خبّي':'ورّي');return}
 const d=q('[data-del]');
 // الضغطة الأولى تسقسي، والثانية تمسح
 if(d){
  const k=d.dataset.del,one=d.dataset.id;
  if(doom!==k){doom=k;mine();return $('me').querySelector(`[data-del="${k}"]`).focus({preventScroll:true})}
  doom='';d.disabled=true;const x=await api(one?'clear':'expel',{tel:d.dataset.tel,id:one});
  tell(x.ok?one?'تمسح الطلب.':'تمسح الزبون.':WHY[x.err]||WHY.off);return boss();
 }
 if(doom){doom='';mine()}
 if(c){c.disabled=true;const x=await api('code',{tel:c.dataset.code});if(x.ok)given[c.dataset.code]=x.code;return x.err==='out'?boss():mine()}
 if(!m)return;
 if(m==='ownerout'){await api('ownerout',{});own=null;given={};return mine()}
 if(m==='out'){await api('logout',{});return leave()}
 if(m==='del'&&sure){const x=await api('remove',{});if(x.ok||x.err==='out'){leave();mode='up';mine()}return}
 sure=m==='del';if(m!=='del')mode=m==='back'?'':m;
 mine();if(!sure)scrollTo(0,0);$('me').querySelector(sure?'[data-m=del]':'#mf input,[data-m=name]').focus({preventScroll:true});
};
$('me').onsubmit=async e=>{
 e.preventDefault();
 const v=i=>$(i)?$(i).value:null,b=$('mf').querySelector('.btn');if(b.disabled)return;
 const name=v('mn')?.trim().replace(/\s+/g,' '),was=v('mo'),pass=v('mp'),code=v('mk')?.replace(/\s/g,'').toUpperCase(),tel=v('mt')?.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'').replace(/^(\+|00)?213(?=[567]\d{8}$)/,'0');
 const bad=name===''?['mn','اكتب اسمك.']:tel!=null&&!/^0[567]\d{8}$/.test(tel)?['mt','الرقم ماشي صحيح. مثال: 0612345678']:code===''?['mk','اكتب الكود.']:was===''?['mo','اكتب كلمة السر القديمة.']:pass===''?['mp','اكتب كلمة السر.']:pass!=null&&mode!=='in'&&pass.length<8?['mp','كلمة السر قصيرة. لازم 8 حروف ولا أرقام على الأقل.']:pass!=null&&mode!=='in'&&pass.replace(/\D/g,'').endsWith((tel||acc.tel).slice(1))?['mp','ما تستعملش رقم تيليفونك ككلمة سر.']:pass!=null&&mode!=='in'&&easy(pass)?['mp','هاد الكلمة ساهلة بزاف ويقدرو يعرفوها. اختار وحدة أخرى.']:null;
 const fail=(i,s)=>{for(const f of $('mf').querySelectorAll('input'))f.setAttribute('aria-invalid',f.id===i);$('mb').textContent=t(s);if(i)$(i).focus()};
 if(bad)return fail(...bad);
 fail('','');b.disabled=true;b.firstChild.textContent=t('ثانية برك…');
 const now=mode,r=await(async()=>now==='name'?await api('save',{name}):now==='pass'?await api('pass',{old:await lock(acc.tel,was),pass:await lock(acc.tel,pass)}):await api({up:'signup',in:'login',lost:'reset'}[now],{tel,name,code,pass:await lock(tel,pass)}))().catch(()=>({err:'off'}));
 if(r.ok){if(now==='name'){acc.name=name;mode='';redo()}else if(now==='pass'){mode='';mine();tell('تبدلت كلمة السر.')}else enter(r);scrollTo(0,0);$('me').querySelector('[data-m=name]').focus({preventScroll:true});return}
 if(r.err==='out')return leave();
 if(r.err==='exists'){mode='in';mine();$('mt').value=tel;$('mb').textContent=t(WHY.exists);return $('mp').focus()}
 b.disabled=false;b.firstChild.textContent=t({up:'افتح الحساب',in:'ادخل',lost:'بدّل كلمة السر',name:'احفظ',pass:'احفظ'}[now]);
 fail(r.err==='code'?'mk':r.err==='old'?'mo':r.err==='wrong'?'mp':'',WHY[r.err]||WHY.off);
};
// كلمة سر ساهلة: مكررة، ولا أرقام متتابعة، ولا معروفة
const easy=p=>/^(.{1,4})\1+.?$/.test(p)||'01234567890123456789 98765432109876543210'.includes(p)||/^(password|azerty(uiop)?|qwerty(uiop)?|iloveyou|motdepasse|khenchela|algerie|samsung|akramphone)\d{0,4}$/i.test(p);
const link=()=>{
 const m=$('model').value.trim(),b=$('budget').value.replace(/\D/g,'');
 $('send').href=wa(fr?`Bonjour, je cherche ${m||'un téléphone'}${b?`, budget ${da(b)} DA`:''}. Appelez-moi quand il arrive.`:`السلام، نحوس على ${m||'تيليفون'}${b?`، والميزانية ${da(b)} دج`:''}. كي يدخل عيطلي.`);
};
$('fopen').onclick=()=>{$('flt').showModal();$('flt').scrollTop=0};
$('flt').onclick=e=>{
 const b=e.target.closest('.tiles button');
 if(b){const g=b.parentNode.id,v=b.dataset.k??b.dataset.c;if(g==='fk')kind=v;else cap=+v;show();$(g).querySelector('[aria-pressed=true]').focus({preventScroll:true});return}
 if(e.target.closest('#fclr')){sec=kind='';cap=0;show();$('fgo').focus({preventScroll:true});return}
 if(e.target===$('flt')||e.target.closest('[data-x],#fgo')){$('flt').close();if(e.target.closest('#fgo'))$('shop').scrollIntoView()}
};
$('see').onclick=()=>$('shop').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('on').onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=b.dataset.off;if(o==='c')cap=0;else{kind='';if(o==='s')sec=''}show();$('fopen').focus({preventScroll:true})};
$('q').oninput=()=>{if(sec&&!stock(sec,kind))sec=kind='';show()};
const seek=()=>{const q=$('q');if(!q.value.trim())return q.focus();q.blur();$('shop').scrollIntoView()};
$('find').onclick=seek;$('q').onkeydown=e=>{if(e.key==='Enter')seek()};
$('f').oninput=link;
$('sw').oninput=swap;
$('sw').onsubmit=e=>{e.preventDefault();$('swsend').click()};
$('f').onsubmit=e=>{e.preventDefault();$('send').click()};
// زر اللغة: يترجم كل نص ثابت في الصفحة ويعاود يرسم الباقي
const AR=/[\u0600-\u06ff]/,fixed=[];
for(let w=document.createTreeWalker(document.querySelector('header').parentNode,4),n;n=w.nextNode();)if(AR.test(n.data)&&n.parentNode.tagName!=='SCRIPT')fixed.push([n,'data',n.data]);
for(const e of document.querySelectorAll('[placeholder],[aria-label],[alt]'))for(const a of ['placeholder','ariaLabel','alt'])if(AR.test(e[a]||''))fixed.push([e,a,e[a]]);
const title=document.title;
let wide='';
const cats=()=>{
 $('cats').innerHTML=SECS.map(o=>{const n=stock(o.s),on=o.s===wide;return `<div class="mg"><button type="button" class="mr" data-s="${o.s}" data-e="${o.s}" aria-expanded="${on}"><svg viewBox="0 0 24 24">${o.i}</svg><span>${t(o.t)}</span><i class="me"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></i></button></div>`
 +(on?`<div class="ms">${n?`<button type="button" class="mr" data-s="${o.s}" data-k=""><svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/></svg><span>${t('الكل')}</span><small>${n}</small></button>`:''}${Object.keys(o.l).sort((x,y)=>stock(o.s,y)-stock(o.s,x)).map(k=>`<button type="button" class="mr" data-s="${o.s}" data-k="${k}">${mark(o.s,k)}<span>${t(k)}</span>${stock(o.s,k)?`<small>${stock(o.s,k)}</small>`:''}</button>`).join('')}</div>`:'')}).join('');
};
const tab=v=>{for(const b of document.querySelectorAll('.mt button')){const y=b.dataset.tab===v;b.setAttribute('aria-pressed',y);$(b.dataset.tab).hidden=!y}};
$('mopen').onclick=()=>{wide='';cats();tab('cats');$('menu').showModal();$('menu').focus();$('menu').scrollTop=0};
$('menu').onclick=e=>{
 const q=s=>e.target.closest(s),b=q('[data-tab]'),r=q('button.mr'),a=q('a.mr');
 if(b)return tab(b.dataset.tab);
 const e1=r&&r.dataset.e;
 if(e1){wide=wide===e1?'':e1;cats();$('cats').querySelector(`[data-e="${e1}"]`).focus({preventScroll:true});return}
 if(r){sec=r.dataset.s;kind=r.dataset.k;cap=0;$('q').value='';show();$('menu').close();if(at!=='shop'){history.pushState(null,'','#shop');go()}$('shop').scrollIntoView();return}
 if(a){$('menu').close();if(a.hash&&a.hash==='#'+at){e.preventDefault();scrollTo(0,0)}return}
 if(q('[data-x]')||e.target===$('menu')&&outside(e))$('menu').close();
};
const outside=e=>{const r=$('menu').getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right};
const talk=()=>{
 const h=document.documentElement;h.lang=fr?'fr':'ar-DZ';h.dir=fr?'ltr':'rtl';document.title=t(title);
 for(const [n,k,s] of fixed)n[k]=t(s);
 const lg=$('lg').children;lg[0].textContent=fr?'العربية':'Français';lg[1].textContent=fr?'ع':'FR';$('lg').ariaLabel=lg[0].textContent;$('lg').lang=fr?'ar':'fr';
 const bs=[...new Set(phones.map(p=>p.k))].map(k=>`<bdi>${k}</bdi>`),last=bs.pop();
 $('tick').innerHTML=`<span>${fr?'Cherchez ':'حوس على '}${bs.join(fr?', ':'، ')}${fr?' ou ':' ولا '}${last}</span>`.repeat(6);
 show();link();swap();bag();mine();
};
try{fr=localStorage.getItem('lang')==='fr'}catch{}
$('lg').onclick=()=>{fr=!fr;try{localStorage.setItem('lang',fr?'fr':'ar')}catch{}talk()};
talk();
const views=['shop','swap','ask','where','cart','me'];
let at='',keep=0;
const go=()=>{
 // رابط صاحب المحل: المفتاح يتنحى من العنوان ديراكت
 if(location.hash.startsWith('#owner=')){const k=location.hash.slice(7);history.replaceState(null,'','#me');api('owner',{key:k}).then(r=>r.ok?boss():alert(t('المفتاح غالط.')))}
 const v=views.includes(location.hash.slice(1))?location.hash.slice(1):'shop';
 if(v===at)return;
 if(at==='shop')keep=pos;
 at=v;
 for(const e of document.querySelectorAll('[data-v]'))e.hidden=e.dataset.v!==v;
 for(const a of document.querySelectorAll('nav a,#bag'))a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 scrollTo(0,v==='shop'?keep:0);
};
let pos=0;
addEventListener('scroll',()=>{if(at==='shop'&&location.hash.slice(1)in{'':1,shop:1})pos=scrollY},{passive:true});
document.querySelector('nav').onclick=e=>{const a=e.target.closest('a');if(a&&a.hash==='#'+at){e.preventDefault();scrollTo(0,0)}};
history.scrollRestoration='manual';
addEventListener('hashchange',go);addEventListener('popstate',go);go();
if(flag('in'))api('me').then(r=>{if(r.ok)enter(r)});
if(flag('own'))boss();
}
