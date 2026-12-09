const careers=[
["Dasturchi","Texnologiya","💻","Veb-saytlar, ilovalar va dasturiy tizimlar yaratadi.","Mantiqiy fikrlash","JavaScript, Python, HTML/CSS, muammo yechish","Kompyuter, kod muharriri, internet","Dasturlash asoslarini o‘rganish; kichik loyihalar yaratish; portfolio tuzish."],
["Grafik dizayner","Dizayn va ijod","🎨","Brendlar, reklama va raqamli mahsulotlar uchun vizual dizayn tayyorlaydi.","Ijodkorlik","Ranglar nazariyasi, kompozitsiya, tipografika","Grafik planshet, dizayn dasturlari","Dizayn asoslari; mashqlar; portfolio."],
["Shifokor","Tibbiyot","🩺","Bemorlarni tekshiradi, tashxis qo‘yish va davolash jarayonida qatnashadi.","Mas’uliyat va mehribonlik","Biologiya, kimyo, muloqot, diqqat","Tibbiy asboblar, stetoskop, kompyuter","Tibbiyot ta’limi; nazariy bilim; klinik amaliyot."],
["O‘qituvchi","Ta’lim","📚","O‘quvchilarga bilim beradi va ularning rivojlanishiga yordam beradi.","Sabr-toqat","Muloqot, tushuntirish, rejalashtirish","Darslik, doska, kompyuter","Fan bo‘yicha chuqur bilim; pedagogik tayyorgarlik; amaliyot."],
["Muhandis","Muhandislik","⚙️","Texnik qurilmalar, tizimlar va inshootlarni loyihalaydi.","Tahliliy fikrlash","Matematika, fizika, chizma, muammo yechish","CAD dasturlari, o‘lchov asboblari","Matematika va fizika; muhandislik ta’limi; loyihalar."],
["Arxitektor","Muhandislik","🏛️","Binolar va makonlarni qulay, xavfsiz hamda chiroyli loyihalaydi.","Fazoviy tasavvur","Chizmachilik, geometriya, dizayn","Chizma anjomlari, 3D dasturlar","Chizmachilik; arxitektura ta’limi; loyiha portfoliysi."],
["Psixolog","Ijtimoiy soha","🧠","Insonlarning fikrlashi, hissiyotlari va xulqini tushunishga yordam beradi.","Tinglay bilish","Empatiya, tahlil, muloqot, etika","So‘rovnomalar, testlar, qaydlar","Psixologiya ta’limi; nazariya; nazorat ostidagi amaliyot."],
["Jurnalist","Media va aloqa","📰","Yangilik va voqealarni tekshiradi, yoritadi va auditoriyaga yetkazadi.","Qiziquvchanlik","Yozish, savol berish, faktlarni tekshirish","Kamera, diktofon, kompyuter","Yozish mahorati; media savodxonlik; maqolalar tayyorlash."],
["Fotograf","Media va aloqa","📷","Odamlar, tabiat, mahsulotlar va voqealarni suratga oladi.","Kuzatuvchanlik","Kompozitsiya, yorug‘lik, tahrirlash","Fotoapparat, obyektiv, tahrirlash dasturi","Suratga olish asoslari; mashq; portfolio."],
["Videograf","Media va aloqa","🎥","Video lavhalarni suratga oladi va montaj qiladi.","Ijodkorlik","Kadr, ovoz, hikoya qilish, montaj","Kamera, mikrofon, montaj dasturi","Video asoslari; qisqa roliklar; portfolio."],
["Huquqshunos","Ijtimoiy soha","⚖️","Huquqiy masalalarni o‘rganadi va qonunlar asosida maslahat beradi.","Adolatparvarlik","Tahlil, nutq, hujjat bilan ishlash","Huquqiy bazalar, kompyuter","Huquq ta’limi; qonunchilikni o‘rganish; amaliyot."],
["Hisobchi","Biznes va moliya","🧾","Tashkilotning moliyaviy hujjatlari va hisob-kitoblarini yuritadi.","Aniqlik","Matematika, diqqat, moliyaviy savodxonlik","Elektron jadvallar, hisob dasturi","Buxgalteriya asoslari; Excel; amaliy mashqlar."],
["Tadbirkor","Biznes va moliya","🚀","G‘oyani mahsulot yoki xizmatga aylantirib, biznesni rivojlantiradi.","Tashabbuskorlik","Rejalashtirish, muloqot, moliya, jamoa boshqaruvi","Kompyuter, reja va tahlil vositalari","Muammoni topish; biznes reja; kichik tajriba."],
["Marketing mutaxassisi","Biznes va moliya","📈","Mahsulotni auditoriyaga tanitish strategiyasini ishlab chiqadi.","Odamlarni tushunish","Tadqiqot, matn yozish, tahlil, ijod","Analitika va reklama platformalari","Marketing asoslari; kichik kampaniya; natijani tahlil qilish."],
["SMM mutaxassisi","Media va aloqa","📱","Brendning ijtimoiy tarmoqlardagi sahifalarini yuritadi.","Trendlarni kuzatish","Kontent reja, matn, dizayn, tahlil","Telefon, kamera, kontent rejalagich","Kontent yaratish; sahifa yuritish; natijalarni o‘lchash."],
["Tarjimon","Ta’lim","🌐","Matn yoki nutqni bir tildan boshqa tilga mazmunini saqlagan holda o‘giradi.","Tilga qiziqish","Til bilish, yozish, diqqat","Lug‘at, CAT vositalari, kompyuter","Til darajasini oshirish; tarjima mashqlari; tahrir."],
["Oshpaz","Xizmat ko‘rsatish","👨‍🍳","Taomlar tayyorlaydi, retsept va oshxona tartibiga amal qiladi.","Did va tartib","Pazandachilik, gigiyena, vaqtni boshqarish","Oshxona jihozlari, pichoq, pech","Taom tayyorlash asoslari; gigiyena; amaliy tajriba."],
["Stomatolog","Tibbiyot","🦷","Tish va og‘iz bo‘shlig‘i salomatligini tekshiradi va davolaydi.","Aniqlik","Biologiya, qo‘l mahorati, muloqot","Stomatologik asboblar, diagnostika jihozlari","Stomatologiya ta’limi; klinik amaliyot; malaka oshirish."],
["Veterinar","Tibbiyot","🐾","Hayvonlar salomatligini tekshiradi va davolashga yordam beradi.","Hayvonlarga mehr","Biologiya, kuzatuv, mas’uliyat","Veterinariya asboblari, diagnostika vositalari","Veterinariya ta’limi; amaliyot; hayvon parvarishi bilimlari."],
["Farmatsevt","Tibbiyot","💊","Dori vositalari haqida ma’lumot beradi va ularning to‘g‘ri qo‘llanishini tushuntiradi.","Ehtiyotkorlik","Kimyo, biologiya, aniqlik","Dorixona dasturi, ma’lumotnomalar","Farmatsiya ta’limi; dori xavfsizligi; amaliyot."],
["Hamshira","Tibbiyot","🩹","Bemor parvarishi va tibbiy muolajalarda shifokorga ko‘maklashadi.","G‘amxo‘rlik","Muloqot, diqqat, tibbiy bilim","Tibbiy jihozlar, himoya vositalari","Hamshiralik ta’limi; klinik ko‘nikmalar; amaliyot."],
["Uchuvchi","Transport","✈️","Samolyotni belgilangan qoidalar asosida boshqaradi.","Intizom","Texnik bilim, aloqa, tez qaror","Parvoz simulyatori, navigatsiya tizimi","Maxsus tayyorgarlik; litsenziya talablari; muntazam mashg‘ulot."],
["Avtomexanik","Transport","🔧","Avtomobillarni tekshiradi, nosozliklarni aniqlaydi va ta’mirlaydi.","Texnik qiziqish","Mexanika, diagnostika, qo‘l mahorati","Asboblar to‘plami, diagnostika qurilmasi","Kasbiy ta’lim; ustoz bilan amaliyot; xavfsizlik."],
["Elektrik","Muhandislik","🔌","Elektr tizimlarini o‘rnatadi, tekshiradi va ta’mirlaydi.","Ehtiyotkorlik","Elektr asoslari, sxema o‘qish, xavfsizlik","Multimetr, izolyatsiyalangan asboblar","Maxsus ta’lim; xavfsizlik qoidalari; malakali ustoz bilan amaliyot."],
["Quruvchi","Muhandislik","🏗️","Bino va inshootlarni loyiha hamda xavfsizlik talablariga muvofiq barpo etadi.","Jamoada ishlash","O‘lchash, materiallar, chizma o‘qish","Qurilish asboblari, himoya vositalari","Kasbiy tayyorgarlik; xavfsizlik; amaliy tajriba."],
["Interyer dizayneri","Dizayn va ijod","🛋️","Uy va ish joylarining ichki makonini qulay va chiroyli tashkil etadi.","Estetik did","Rang, makon rejalash, 3D tasavvur","3D dasturlar, o‘lchov asboblari","Dizayn asoslari; 3D loyihalar; portfolio."],
["Moda dizayneri","Dizayn va ijod","👗","Kiyim va aksessuarlar uchun yangi dizaynlar yaratadi.","Yangilikka intilish","Eskiz, mato, rang, trend tahlili","Tikuv mashinasi, eskiz daftari","Moda asoslari; kolleksiya eskizi; amaliy loyiha."],
["Animator","Dizayn va ijod","🎞️","Harakatlanuvchi tasvirlar va animatsion sahnalar yaratadi.","Tasavvur","Harakat, hikoya, 2D/3D dizayn","Grafik planshet, animatsiya dasturi","Animatsiya asoslari; qisqa sahna; portfolio."],
["Musiqachi","Dizayn va ijod","🎹","Musiqa ijro etadi, bastalaydi yoki musiqiy loyihalarda qatnashadi.","Ijodiy ifoda","Ritm, eshitish, mashq, hamkorlik","Musiqa asbobi, audio dastur","Musiqa nazariyasi; muntazam mashq; chiqish tajribasi."],
["Sport murabbiyi","Xizmat ko‘rsatish","🏅","Sportchilarni mashq qildiradi va rivojlanishiga ko‘maklashadi.","Ruhlantira olish","Sport bilimi, rejalash, muloqot","Sport anjomlari, mashg‘ulot rejasi","Sport ta’limi; murabbiylik tajribasi; xavfsizlik."],
["Logistika mutaxassisi","Transport","🚚","Tovarlarni saqlash va yetkazib berish jarayonlarini rejalashtiradi.","Tashkiliy qobiliyat","Rejalash, hisob-kitob, aloqa","Logistika dasturlari, jadvallar","Logistika asoslari; tahlil; amaliyot."],
["Ekolog","Fan va tabiat","🌱","Atrof-muhit holatini o‘rganadi va uni asrash bo‘yicha yechimlar ishlab chiqadi.","Tabiatga qiziqish","Biologiya, tahlil, tadqiqot","Laboratoriya jihozlari, o‘lchov vositalari","Ekologiya ta’limi; dala tadqiqoti; loyiha."],
["Biolog","Fan va tabiat","🧬","Tirik organizmlar va biologik jarayonlarni tadqiq qiladi.","Tadqiqotchilik","Biologiya, kuzatuv, laboratoriya ko‘nikmalari","Mikroskop, laboratoriya jihozlari","Biologiya ta’limi; tajriba; ilmiy loyiha."],
["Kimyogar","Fan va tabiat","🧪","Moddalar tarkibi va xususiyatlarini o‘rganadi, tajribalar o‘tkazadi.","Aniq kuzatuv","Kimyo, matematika, xavfsizlik","Laboratoriya jihozlari, himoya vositalari","Kimyo ta’limi; laboratoriya xavfsizligi; tadqiqot."],
["Astronom","Fan va tabiat","🔭","Koinot jismlari va hodisalarini kuzatadi hamda tahlil qiladi.","Koinotga qiziqish","Fizika, matematika, dasturlash","Teleskop, kuzatuv ma’lumotlari","Fizika va matematika; astronomiya; ilmiy izlanish."],
["Geolog","Fan va tabiat","⛰️","Yer tuzilishi, tog‘ jinslari va tabiiy resurslarni o‘rganadi.","Sayohat va tadqiqotga qiziqish","Geografiya, kimyo, kuzatuv","Geologik bolg‘a, xarita, GPS","Geologiya ta’limi; dala amaliyoti; tahlil."],
["Ma’lumotlar tahlilchisi","Texnologiya","📊","Ma’lumotlardan xulosa chiqarib, qaror qabul qilishga yordam beradi.","Raqamlar bilan ishlash","Statistika, SQL, Excel, mantiq","Kompyuter, elektron jadvallar, BI dasturlari","Statistika; SQL; kichik tahliliy loyihalar."],
["Kiberxavfsizlik mutaxassisi","Texnologiya","🛡️","Raqamli tizimlar va ma’lumotlarni xavfsiz saqlashga yordam beradi.","Sinchkovlik","Tarmoq, operatsion tizimlar, xavfsizlik etikasi","Kompyuter, xavfsizlik dasturlari","IT asoslari; xavfsiz laboratoriya mashqlari; sertifikatlar."],
["Robototexnika muhandisi","Texnologiya","🤖","Robotlar va avtomatlashtirilgan qurilmalarni loyihalaydi.","Ixtirochilik","Dasturlash, elektronika, mexanika","Mikrokontroller, sensorlar, 3D printer","Elektronika; dasturlash; kichik robot loyihasi."],
["UX/UI dizayner","Dizayn va ijod","📱","Sayt va ilovalarning ko‘rinishi hamda foydalanish qulayligini loyihalaydi.","Foydalanuvchini tushunish","Prototiplash, vizual dizayn, tadqiqot","Figma, prototip vositalari","Dizayn asoslari; foydalanuvchi tadqiqoti; portfolio."],
["Mahsulot menejeri","Biznes va moliya","🧩","Mahsulot maqsadi, ustuvor vazifalari va jamoa ishini muvofiqlashtiradi.","Yetakchilik","Strategiya, tahlil, muloqot","Rejalashtirish va analitika vositalari","Mahsulot fikrlashi; loyiha tajribasi; jamoa bilan ishlash."],
["HR mutaxassisi","Biznes va moliya","🤝","Xodimlarni tanlash, moslashtirish va rivojlantirish jarayonlarini olib boradi.","Odamlar bilan ishlash","Muloqot, tashkilotchilik, maxfiylik","HR tizimi, hujjatlar","Kadrlar boshqaruvi; suhbat ko‘nikmasi; amaliyot."],
["Bank xodimi","Biznes va moliya","🏦","Mijozlarga bank xizmatlari va moliyaviy operatsiyalar bo‘yicha yordam beradi.","Ishonchlilik","Hisob-kitob, muloqot, aniqlik","Bank dasturlari, kompyuter","Moliya asoslari; mijozlar xizmati; amaliyot."],
["Turizm menejeri","Xizmat ko‘rsatish","🧳","Sayohat xizmatlarini rejalashtiradi va mijozlarga safar tashkil etishda yordam beradi.","Mehmondo‘stlik","Til, rejalash, muloqot","Bronlash tizimlari, xaritalar","Turizm asoslari; til o‘rganish; amaliy tajriba."],
["Mehmonxona administratori","Xizmat ko‘rsatish","🏨","Mehmonlarni kutib oladi va mehmonxona xizmatlari muvofiqligini ta’minlaydi.","Xushmuomalalik","Muloqot, til, tashkilotchilik","Bronlash dasturi, kompyuter","Servis ko‘nikmalari; tillar; amaliyot."],
["Sartarosh","Xizmat ko‘rsatish","💈","Soch turmaklaydi va mijoz xohishiga mos xizmat ko‘rsatadi.","Did va diqqat","Qo‘l mahorati, gigiyena, muloqot","Qaychi, taroq, fen","Kasbiy kurs; gigiyena; amaliy mashq."],
["Tikuvchi","Xizmat ko‘rsatish","🧵","Kiyimlarni o‘lchamga mos tikadi, ta’mirlaydi va bezaydi.","Sabr va aniqlik","O‘lchash, bichish, tikish","Tikuv mashinasi, andaza, mato","Tikuvchilik asoslari; andaza; amaliyot."],
["Elektronika ustasi","Muhandislik","🔩","Elektron qurilmalarni tekshiradi va nosozliklarini bartaraf etadi.","Texnik sinchkovlik","Elektronika, sxema o‘qish, diagnostika","Multimetr, lehimlash stansiyasi","Elektronika asoslari; xavfsizlik; ustoz bilan mashq."],
["Dron operatori","Texnologiya","🛸","Dron yordamida tasvirga olish yoki ruxsat etilgan kuzatuv ishlarini bajaradi.","Mas’uliyat","Boshqaruv, texnika, qonun-qoidalar","Dron, boshqaruv pulti, xarita","Qonuniy va xavfsiz tayyorgarlik; amaliy mashg‘ulot."],
["Kutubxonachi","Ta’lim","📖","Kitob va axborot resurslarini tartiblaydi, izlovchilarga yordam beradi.","Tartiblilik","Axborot izlash, muloqot, tasniflash","Katalog tizimi, kompyuter","Axborot-kutubxona ishi; kataloglash; amaliyot."],
["Davlat xizmatchisi","Ijtimoiy soha","🏛️","Jamoat xizmatlari va davlat tashkilotlari faoliyatida ishlaydi.","Jamoat manfaatiga mas’uliyat","Hujjat yuritish, muloqot, tahlil","Kompyuter, hujjat tizimlari","Tegishli ta’lim; qonunlarni bilish; tanlov va amaliyot."],
["Tadqiqotchi","Fan va tabiat","🔬","Savollarga ilmiy usulda javob izlaydi va yangi bilimlar yaratadi.","Qiziquvchanlik","Tadqiqot, statistika, yozish","Laboratoriya yoki tahlil vositalari","Ilmiy metod; mentor; kichik tadqiqot."],
["Kontent yaratuvchi","Media va aloqa","🎙️","Auditoriya uchun foydali yoki qiziqarli raqamli kontent tayyorlaydi.","O‘z fikrini ifodalash","Hikoya qilish, video, matn, tahlil","Telefon, kamera, montaj ilovasi","Mavzu tanlash; muntazam kontent; auditoriya fikrini o‘rganish."]
];
const categories=["Texnologiya","Dizayn va ijod","Tibbiyot","Ta’lim","Muhandislik","Ijtimoiy soha","Media va aloqa","Biznes va moliya","Xizmat ko‘rsatish","Transport","Fan va tabiat"];
const grid=document.getElementById('careerGrid'), search=document.getElementById('searchInput'), cat=document.getElementById('categoryFilter'), sort=document.getElementById('sortFilter');
let activeCategory='all', currentCareer=null;
categories.forEach(c=>{let o=document.createElement('option');o.value=c;o.textContent=c;cat.append(o)});
function renderChips(){let el=document.getElementById('categoryChips');el.innerHTML='';[['all','Barchasi'],...categories.map(c=>[c,c])].forEach(([v,t])=>{let b=document.createElement('button');b.className='chip'+(activeCategory===v?' active':'');b.textContent=t;b.onclick=()=>{activeCategory=v;cat.value=v==='all'?'all':v;renderChips();renderCards()};el.append(b)})}
function renderCards(){let q=search.value.toLocaleLowerCase('uz'),list=careers.filter(c=>(activeCategory==='all'||c[1]===activeCategory)&&(cat.value==='all'||c[1]===cat.value)&&(`${c[0]} ${c[1]} ${c[3]}`).toLocaleLowerCase('uz').includes(q));list.sort((a,b)=>sort.value==='az'?a[0].localeCompare(b[0],'uz'):b[0].localeCompare(a[0],'uz'));grid.innerHTML='';list.forEach(c=>{let card=document.createElement('article');card.className='career-card';card.innerHTML=`<div class="career-icon">${c[2]}</div><h3>${c[0]}</h3><p>${c[3]}</p><div class="card-bottom"><span>${c[1]}</span><span class="card-arrow">↗</span></div>`;card.onclick=()=>openCareer(c);grid.append(card)});document.getElementById('resultCount').textContent=list.length;document.getElementById('emptyState').hidden=list.length!==0}
search.addEventListener('input',renderCards);cat.addEventListener('change',()=>{activeCategory=cat.value;renderChips();renderCards()});sort.addEventListener('change',renderCards);
const backdrop=document.getElementById('modalBackdrop'),content=document.getElementById('modalContent');
function getPlans(name){try{return JSON.parse(localStorage.getItem('kasbtanla-plan-'+name)||'[]')}catch{return []}}
function savePlans(name,items){localStorage.setItem('kasbtanla-plan-'+name,JSON.stringify(items))}
// Maoshlar — O‘zbekiston bo‘yicha taxminiy oylik diapazonlar (so‘m).
// Bu raqamlar kafolatlangan ish haqi emas: tajriba, hudud, ish beruvchi va ish hajmiga qarab farq qiladi.
const salaryByCategory={
"Texnologiya":[6000000,25000000],"Dizayn va ijod":[4000000,15000000],"Tibbiyot":[4000000,18000000],
"Ta’lim":[3000000,10000000],"Muhandislik":[5000000,18000000],"Ijtimoiy soha":[3500000,12000000],
"Media va aloqa":[3500000,14000000],"Biznes va moliya":[4500000,18000000],"Xizmat ko‘rsatish":[2500000,9000000],
"Transport":[4000000,16000000],"Fan va tabiat":[3500000,14000000]
};
const salaryOverrides={
"Dasturchi":[7000000,30000000],"Kiberxavfsizlik mutaxassisi":[7000000,28000000],"Ma’lumotlar tahlilchisi":[6000000,22000000],
"Shifokor":[5000000,20000000],"Stomatolog":[6000000,25000000],"Uchuvchi":[10000000,35000000],
"Tadbirkor":[0,0],"Kontent yaratuvchi":[2000000,20000000],"Fotograf":[2500000,12000000],
"Grafik dizayner":[4000000,16000000],"UX/UI dizayner":[6000000,22000000],"Oshpaz":[3000000,12000000]
};
function money(n){return n.toLocaleString('uz-UZ')+' so‘m'}
function openCareer(c){
 currentCareer=c;const plans=getPlans(c[0]);
 const range=salaryOverrides[c[0]]||salaryByCategory[c[1]]||[3000000,10000000];
 const salary=range[0]===0?'Daromad loyiha, mijozlar va biznes natijasiga bog‘liq':`${money(range[0])} – ${money(range[1])} / oy`;
 const salaryText=range[0]===0?'Barqaror oylik kafolatlanmaydi.':`Taxminiy boshlang‘ichdan tajribali mutaxassisgacha bo‘lgan diapazon.`;
 const tasks={
 "Texnologiya":"Talablarni tushunish, yechim ishlab chiqish, sinash, xatolarni tuzatish va jamoa bilan hamkorlik qilish.",
 "Tibbiyot":"Murojaatni tinglash, holatni baholash, hujjat yuritish, bemorga tushuntirish berish va jamoa bilan ishlash.",
 "Ta’lim":"Darsni rejalash, mavzuni tushuntirish, topshiriqlar tayyorlash, bilimni baholash va o‘quvchini qo‘llab-quvvatlash.",
 "Dizayn va ijod":"G‘oyalarni izlash, eskiz yoki namuna tayyorlash, fikr-mulohazaga ko‘ra takomillashtirish va yakuniy ishni topshirish.",
 "Muhandislik":"Texnik talablarni o‘rganish, hisob-kitob, chizma yoki model tayyorlash, sinov va xavfsizlik tekshiruvi.",
 "Biznes va moliya":"Maqsad va ko‘rsatkichlarni belgilash, ma’lumotlarni tahlil qilish, mijozlar yoki hamkorlar bilan ishlash.",
 "Media va aloqa":"Mavzu izlash, material tayyorlash, tahrirlash, auditoriya bilan muloqot va natijalarni kuzatish.",
 "Xizmat ko‘rsatish":"Mijozni kutib olish, ehtiyojini aniqlash, sifatli xizmat ko‘rsatish va ish joyi tartibini saqlash.",
 "Transport":"Yo‘nalish va jarayonni rejalash, texnik holatni tekshirish, xavfsizlik qoidalariga amal qilish.",
 "Fan va tabiat":"Savol qo‘yish, kuzatish yoki tajriba o‘tkazish, natijalarni qayd etish va xulosalarni taqdim etish.",
 "Ijtimoiy soha":"Murojaatlarni o‘rganish, hujjat va qonunlarni tahlil qilish, maslahat berish yoki xizmatni muvofiqlashtirish."
 };
 const workplaces={
 "Texnologiya":"IT kompaniyalari, banklar, startaplar, davlat va xususiy tashkilotlar yoki masofaviy jamoalar.",
 "Tibbiyot":"Kasalxonalar, klinikalar, laboratoriyalar, dorixonalar va ilmiy markazlar.",
 "Ta’lim":"Maktablar, kollejlar, universitetlar, o‘quv markazlari va onlayn ta’lim loyihalari.",
 "Dizayn va ijod":"Dizayn studiyalari, reklama agentliklari, media kompaniyalari yoki mustaqil buyurtmalar.",
 "Muhandislik":"Qurilish, ishlab chiqarish, energetika, servis va loyiha tashkilotlari.",
 "Biznes va moliya":"Kompaniyalar, banklar, konsalting, savdo va o‘z biznesi.",
 "Media va aloqa":"Telekanallar, nashriyotlar, agentliklar, kompaniyalar va mustaqil media loyihalari.",
 "Xizmat ko‘rsatish":"Servis markazlari, mehmonxonalar, restoranlar, salonlar va mijozlarga xizmat ko‘rsatish korxonalari.",
 "Transport":"Aviakompaniyalar, logistika markazlari, transport va yetkazib berish tashkilotlari.",
 "Fan va tabiat":"Ilmiy markazlar, laboratoriyalar, universitetlar, ekologik tashkilotlar va dala tadqiqotlari.",
 "Ijtimoiy soha":"Davlat idoralari, nodavlat tashkilotlar, yuridik firmalar va jamoat xizmatlari."
 };
 const growth=`Boshlang‘ich bilimlarni egallang → kichik amaliy loyihalar yoki amaliyot qiling → tajribali mutaxassisdan fikr oling → portfolio va tajribani oshiring → tor yo‘nalishda mutaxassis bo‘ling.`;
 content.innerHTML=`<div class="detail-top"><div class="detail-icon">${c[2]}</div><div><h2 id="modalTitle">${c[0]}</h2><p>${c[1]} · Kasb bo‘yicha to‘liq qo‘llanma</p></div></div>
 <p class="detail-desc">${c[3]} Ushbu kasbda nazariy bilim bilan birga muntazam amaliyot, mas’uliyat va o‘z ustida ishlash muhim.</p>
 <div class="salary-panel"><div><span class="salary-label">💰 TAXMINIY OYLIK DAROMAD</span><strong>${salary}</strong><small>${salaryText} Maosh hudud, tajriba, malaka, ish joyi va bandlik turiga qarab o‘zgaradi.</small></div><span class="salary-badge">O‘zbekiston</span></div>
 <div class="detail-extra-grid">
 <div class="detail-block"><h4>📋 Kundalik vazifalar</h4><p>${tasks[c[1]]||tasks["Ijtimoiy soha"]}</p></div>
 <div class="detail-block"><h4>🏢 Qayerlarda ishlaydi?</h4><p>${workplaces[c[1]]||workplaces["Ijtimoiy soha"]}</p></div>
 </div>
 <div class="detail-columns">
 <div class="detail-block"><h4>✨ Muhim fazilat</h4><ul><li>${c[4]}</li></ul><h4 style="margin-top:15px">🧠 Kerakli ko‘nikmalar</h4><ul>${c[5].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="detail-block"><h4>🧰 Ish qurollari</h4><ul>${c[6].split(', ').map(x=>`<li>${x}</li>`).join('')}</ul><h4 style="margin-top:15px">🎓 Qanday boshlash mumkin?</h4><ul><li>${c[7]}</li></ul></div></div>
 <div class="detail-extra-grid">
 <div class="detail-block"><h4>📈 Kasbiy rivojlanish yo‘li</h4><p>${growth}</p></div>
 <div class="detail-block"><h4>⚖️ Ishning o‘ziga xos tomonlari</h4><p>Afzalligi: bilim va tajriba ortgani sari yangi imkoniyatlar ochiladi. E’tibor berish kerak: doimiy o‘rganish, muddatlarga rioya qilish va kasb etikasi muhim.</p></div>
 </div>
 <div class="plan-area"><h4>📌 Mening rivojlanish rejam</h4><p style="font-size:11px;color:#7a8b83">O‘zingizga vazifa qo‘shing va bajarganingizni belgilang. Reja ushbu brauzerda saqlanadi.</p><div class="plan-input"><input id="planInput" placeholder="Masalan: boshlang‘ich kurs topish"><button id="addPlan">Qo‘shish +</button></div><ul class="plan-list" id="planList"></ul></div>
 <div class="detail-actions"><button class="save-btn" id="copyCareer">Kasb ma’lumotini nusxalash</button></div>`;
 renderPlans();document.getElementById('addPlan').onclick=addPlan;document.getElementById('planInput').addEventListener('keydown',e=>{if(e.key==='Enter')addPlan()});
 document.getElementById('copyCareer').onclick=()=>{let text=`${c[0]}\\n${c[3]}\\nTaxminiy oylik: ${salary}\\nKo‘nikmalar: ${c[5]}\\nIsh qurollari: ${c[6]}\\nBoshlash: ${c[7]}`;navigator.clipboard?.writeText(text).then(()=>toast('Kasb ma’lumoti nusxalandi')).catch(()=>toast('Nusxalash bu brauzerda ishlamadi'))};
 backdrop.hidden=false;document.body.style.overflow='hidden';
}
function renderPlans(){let ul=document.getElementById('planList');if(!ul)return;let items=getPlans(currentCareer[0]);ul.innerHTML='';items.forEach((it,i)=>{let li=document.createElement('li');if(it.done)li.classList.add('done');li.innerHTML=`<input type="checkbox" ${it.done?'checked':''} aria-label="Vazifa bajarildi"><span></span><button aria-label="Vazifani o‘chirish" style="margin-left:auto;border:0;background:none;color:#a1afa8;cursor:pointer">×</button>`;li.querySelector('span').textContent=it.text;li.querySelector('input').onchange=e=>{items[i].done=e.target.checked;savePlans(currentCareer[0],items);renderPlans()};li.querySelector('button').onclick=()=>{items.splice(i,1);savePlans(currentCareer[0],items);renderPlans()};ul.append(li)})}
function addPlan(){let input=document.getElementById('planInput'),v=input.value.trim();if(!v)return;let items=getPlans(currentCareer[0]);items.push({text:v,done:false});savePlans(currentCareer[0],items);input.value='';renderPlans()}
function toast(msg){let t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2200)}
document.getElementById('modalClose').onclick=closeModal;backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});function closeModal(){backdrop.hidden=true;document.body.style.overflow=''}
renderChips();renderCards();
document.getElementById('menuToggle').onclick=()=>document.getElementById('nav').classList.toggle('open');document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));
// Kasbga yo‘naltiruvchi 3 bosqichli mini-test
const questions=[{q:'Sizga qaysi faoliyat ko‘proq yoqadi?',a:[['Texnika va kompyuter bilan ishlash','Texnologiya'],['Odamlarga yordam berish','Tibbiyot'],['Rasm, dizayn va ijod','Dizayn va ijod'],['Tabiat va tajribalarni o‘rganish','Fan va tabiat']]},{q:'Qaysi ish muhiti sizga ma’qul?',a:[['Jamoa bilan muloqot va hamkorlik','Ijtimoiy soha'],['Kompyuter va raqamli loyiha','Texnologiya'],['Amaliy, qo‘l bilan bajariladigan ish','Muhandislik'],['Yangi g‘oya va media yaratish','Media va aloqa']]},{q:'Qaysi ko‘nikmangizni rivojlantirishni istaysiz?',a:[['Tahlil va mantiq','Texnologiya'],['Muloqot va tushuntirish','Ta’lim'],['Tashkilotchilik va biznes','Biznes va moliya'],['Ijodkorlik va tasavvur','Dizayn va ijod']]}];let qi=0,chosen=[],selected=-1;const qText=document.getElementById('questionText'),answers=document.getElementById('answers'),next=document.getElementById('nextQuestion');
function showQuestion(){let q=questions[qi];document.getElementById('quizStep').textContent=`${qi+1} / ${questions.length}`;document.getElementById('quizBar').style.width=`${(qi+1)/questions.length*100}%`;qText.textContent=q.q;answers.innerHTML='';selected=-1;next.disabled=true;next.innerHTML=qi===2?'Natijani ko‘rish <span>→</span>':'Keyingi <span>→</span>';q.a.forEach(([label,cat],i)=>{let b=document.createElement('button');b.className='answer';b.textContent=label;b.onclick=()=>{selected=i;answers.querySelectorAll('.answer').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');next.disabled=false};answers.append(b)})}
next.onclick=()=>{if(selected<0)return;chosen.push(questions[qi].a[selected][1]);if(qi<2){qi++;showQuestion()}else showResult()};
function showResult(){let scores={};chosen.forEach(c=>scores[c]=(scores[c]||0)+1);let best=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];let rec=careers.filter(c=>c[1]===best).slice(0,4);qText.textContent='Sizga mos kelishi mumkin bo‘lgan yo‘nalishlar';answers.innerHTML='';next.hidden=true;document.getElementById('quizResult').hidden=false;document.getElementById('quizResult').innerHTML=`<h3>${best}</h3><p>Javoblaringiz asosida quyidagi kasblarni o‘rganib ko‘rishingiz mumkin:</p>${rec.map(c=>`<a href="#kasblar" data-career="${c[0]}">${c[2]} ${c[0]}</a>`).join('')}`;document.querySelectorAll('[data-career]').forEach(a=>a.onclick=()=>{let c=careers.find(x=>x[0]===a.dataset.career);closeModal();openCareer(c)});document.getElementById('restartQuiz').hidden=false}
document.getElementById('restartQuiz').onclick=()=>{qi=0;chosen=[];next.hidden=false;document.getElementById('quizResult').hidden=true;document.getElementById('restartQuiz').hidden=true;showQuestion()};showQuestion();

// Tun / kun rejimi. Tanlov brauzerda saqlanadi.
const themeToggle=document.getElementById('themeToggle');
function applyTheme(mode){document.body.classList.toggle('dark-mode',mode==='dark');if(themeToggle){themeToggle.innerHTML=mode==='dark'?'☀️ <span>Kun rejimi</span>':'🌙 <span>Tun rejimi</span>';themeToggle.setAttribute('aria-label',mode==='dark'?'Kun rejimiga o‘tish':'Tun rejimiga o‘tish')}localStorage.setItem('kasbtanla-theme',mode)}
applyTheme(localStorage.getItem('kasbtanla-theme')||'light');
themeToggle?.addEventListener('click',()=>applyTheme(document.body.classList.contains('dark-mode')?'light':'dark'));
