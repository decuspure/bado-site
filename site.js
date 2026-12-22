/* bado · Bathroom Design — sürüm 3 (2026-12-11; v2 düzeni + v1 görünüşü): ortak üst çubuk, menü, alt bilgi, hareket ve sayfa içerikleri.
   Her sayfa <body data-page="…"> ile açılır. Yedekler: _v1 (ilk), _v2 (Pinewood). Metinler konfigüratörün 2026-12-11 kurallarına göre. */

const LOGO = '<svg viewBox="158 353 1733 659" role="img" aria-label="bado"><g fill="none" stroke="currentColor" stroke-width="48"><circle cx="365" cy="805" r="171" pathLength="1"/><circle cx="805" cy="805" r="171" pathLength="1"/><circle cx="1244" cy="805" r="171" pathLength="1"/><circle cx="1684" cy="805" r="171" pathLength="1"/></g><g fill="currentColor"><rect x="170" y="365" width="48" height="440"/><rect x="951" y="805" width="48" height="195"/><rect x="1390" y="365" width="48" height="440"/></g></svg>';
const CONFIG_URL = 'https://decuspure.github.io/pure-test/';
const MENU = [['index', 'Ana sayfa', 'home'], ['koleksiyon', 'Koleksiyon'], ['takimlar', 'Takımlar'], ['malzemeler', 'Malzemeler'], ['tasarla', 'Tasarla'], ['bado', 'bado'], ['iletisim', 'İletişim']];
const CONTACT = {name: 'Genel Merkez', adr: ['Levent Mah. Ebulula Mardin Cad.', 'No:13 / 15 Etiler / İstanbul'], tel: '0212 325 20 00', telHref: '+902123252000', mail: 'info@decus.com.tr'};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const im = (n, alt, extra = '') => `<img src="img/${n}.jpg" alt="${esc(alt)}" loading="lazy" ${extra}>`;
const page = document.body.dataset.page;

/* ---------- koleksiyon ---------- */
const K2 = 'gola · push-open', GF = 'ahşap · alüminyum · çerçevesiz cam';
const ITEMS = [
  {g: 'tezgah', k: 'c1-30', n: 'C1-30', img: 'm_c1_30', sub: 'Tek çekmece', t: 'Duvara asılı, tek çekmeceli modül. Çanak lavabo ya da tezgahla tek parça porselen eviyeyle kullanılır.', s: [['Genişlik', '30 – 120 cm'], ['Yükseklik', '30 cm'], ['Derinlik', '50 cm'], ['Kulp', K2]]},
  {g: 'tezgah', k: 'c1-40', n: 'C1-40', img: 'm_c1_40', sub: 'Tek, yüksek çekmece', t: 'Tek ve daha derin çekmece. Lavabo altında U kesimli çekmece sifona yer bırakır.', s: [['Genişlik', '30 – 120 cm'], ['Yükseklik', '40 cm'], ['Derinlik', '50 cm'], ['Kulp', K2]]},
  {g: 'tezgah', k: 'c2-60', n: 'C2-60', img: 'm_c2_60', sub: 'İki çekmece', t: 'Duvara asılı, iki çekmeceli modül; günlük her şey için daha fazla yer.', s: [['Genişlik', '30 – 120 cm'], ['Yükseklik', '60 cm'], ['Derinlik', '50 cm'], ['Kulp', K2]]},
  {g: 'tezgah', k: 'c3', n: 'C3-75 / 85', img: 'm_c3_75', sub: 'Üç çekmece, bazalı', t: 'Yere basan modül. Dizilimde varsa tezgah yüksekliğini o belirler; yan kapamalar yere kadar iner.', s: [['Genişlik', '30 – 120 cm'], ['Yükseklik', '75 / 85 cm, baza dahil'], ['Derinlik', '50 cm'], ['Kulp', K2]]},
  {g: 'boy', k: 'b1-k2', n: 'B1', img: 'm_b1_k2', sub: 'Boy dolap, iki kapak', t: 'Üst üste iki kapaklı boy dolap. Golalıda kapaklar aradaki profilden açılır; push-open\'da yüzey tamamen düz kalır.', s: [['Genişlik', '30 – 50 cm'], ['Yükseklik', '120 – 180 cm'], ['Derinlik', '20 – 60 cm'], ['Kulp', K2]]},
  {g: 'boy', k: 'b1-k1', n: 'B1', img: 'm_b1_k1', sub: 'Boy dolap, tek kapak', t: 'Tek kapaklı boy dolap. Golalıda profil açılış tarafındaki yanda durur. İçine bir ile üç arası iç çekmece eklenebilir.', s: [['Genişlik', '30 – 50 cm'], ['Yükseklik', '120 – 180 cm'], ['Derinlik', '20 – 60 cm'], ['Kulp', K2]]},
  {g: 'boy', k: 'b1-k1g', n: 'B1', img: 'm_b1_k1g', sub: 'Boy dolap, cam kapak', t: 'Tek camlı kapaklı boy dolap; 8 mm temperli cam raflar içindekileri gösterir.', s: [['Genişlik', '30 – 50 cm'], ['Yükseklik', '120 – 180 cm'], ['Derinlik', '35 cm'], ['Kulp', K2], ['Çerçeve', GF]]},
  {g: 'boy', k: 'b1-k2g', n: 'B1', img: 'm_b1_k2g', sub: 'Boy dolap, iki cam kapak', t: 'Üst üste iki camlı kapak ve cam raflar. Golalıda kapaklar aradaki profilden açılır.', s: [['Genişlik', '30 – 50 cm'], ['Yükseklik', '120 – 180 cm'], ['Derinlik', '35 cm'], ['Kulp', K2], ['Çerçeve', GF]]},
  {g: 'boy', k: 'b1b', n: 'B1 Bazalı', img: 'm_b1b', sub: 'Bazalı boy dolap, cam kapak', t: 'Yere basan boy dolap: 8 cm baza ve ayarlı ayaklar üstünde tek camlı kapak, cam raflar.', s: [['Genişlik', '30 – 50 cm'], ['Yükseklik', '180 – 200 cm, baza dahil'], ['Derinlik', '35 cm'], ['Kulp', K2], ['Çerçeve', GF]]},
  {g: 'boy', k: 'b2', n: 'B2', img: 'm_b2_kc', sub: 'Boy dolap, çift kapak', t: 'Yan yana iki kapaklı geniş boy dolap. Golada iki gövde arasında dikey profil, push-open\'da düz yüzey, elcikte kapağa oyulmuş tutamak; push-open ve elcikte iç çekmece eklenebilir.', s: [['Genişlik', '60 – 100 cm'], ['Yükseklik', '80 – 180 cm'], ['Derinlik', '20 – 60 cm'], ['Kulp', 'gola · push-open · elcik']]},
  {g: 'boy', k: 'b2-kcg', n: 'B2', img: 'm_b2_kcg', sub: 'Boy dolap, iki cam kapak', t: 'Yan yana iki camlı kapak ve cam raflar. Golada iki gövde arasında dikey profil, push-open\'da tek gövde.', s: [['Genişlik', '60 – 100 cm'], ['Yükseklik', '120 – 180 cm'], ['Derinlik', '35 cm'], ['Kulp', K2], ['Çerçeve', GF]]},
  {g: 'boy', k: 'b2b', n: 'B2 Bazalı', img: 'm_b2b', sub: 'Bazalı boy dolap, çift kapak', t: 'Yere basan geniş boy dolap: 8 cm baza ve ayarlı ayaklar. Golada iki gövde, push-open ve elcikte tek gövde ve iç çekmece seçeneği.', s: [['Genişlik', '60 – 100 cm'], ['Yükseklik', '180 – 200 cm, baza dahil'], ['Derinlik', '35 cm'], ['Kulp', 'gola · push-open · elcik']]},
  {g: 'boy', k: 'b2-kbg', n: 'B2 Bazalı', img: 'm_b2_kbg', sub: 'Bazalı boy dolap, iki cam kapak', t: 'Bazalı geniş boy dolabın camlısı: iki camlı kapak, cam raflar, 8 cm baza.', s: [['Genişlik', '60 – 100 cm'], ['Yükseklik', '180 – 200 cm, baza dahil'], ['Derinlik', '35 cm'], ['Kulp', K2], ['Çerçeve', GF]]},
  {g: 'boy', k: 'kiler', n: 'B1 Kiler', img: 'm_b1k150', sub: 'Vauth-Sagel TAL Gate', t: 'Kapak açılınca sepetler kapakla birlikte öne çıkar; arkadaki eşyaya da kolayca ulaşılır.', s: [['Genişlik', '45 cm'], ['Yükseklik', '150 cm (4 sepet) · 175 cm (5 sepet)'], ['Derinlik', '56,5 cm'], ['Kulp', 'gola']]},
  {g: 'boy', k: 'camasir', n: 'B1 Çamaşır', img: 'm_b1w', sub: 'Vauth-Sagel ENVI', t: 'Altta çekmece gibi çekilen raylı çamaşır sepeti, üstte raflı dolap.', s: [['Genişlik', '30 · 40 · 45 · 60 cm'], ['Yükseklik', '125 – 180 cm'], ['Derinlik', '56,5 cm'], ['Kulp', 'gola']]},
  {g: 'ust', k: 'u1', n: 'U1', img: 'm_u1', sub: 'Üst dolap, tek kapak', t: 'Duvara asılı üst dolap; aynanın yanına, boy dolabın ya da tezgahın üstüne istenen yüksekliğe asılır.', s: [['Genişlik', '30 – 60 cm'], ['Yükseklik', '40 – 90 cm'], ['Derinlik', '25 cm'], ['Kulp', K2]]},
  {g: 'ust', k: 'u1c', n: 'U1C', img: 'm_u1g', sub: 'Camlı tek kapak', t: 'Camlı kapak; raflar ve içindekiler görünür. Ahşap ya da alüminyum çerçeve, ya da çerçevesiz füme cam.', s: [['Genişlik', '30 – 60 cm'], ['Yükseklik', '40 – 90 cm'], ['Derinlik', '25 cm'], ['Çerçeve', 'ahşap · alüminyum · çerçevesiz cam']]},
  {g: 'ust', k: 'u2', n: 'U2', img: 'm_u2', sub: 'Üst dolap, iki kapak', t: 'İki kapaklı geniş üst dolap; tezgahın üstünde aynanın yerine ya da yanında.', s: [['Genişlik', '60 – 120 cm'], ['Yükseklik', '40 – 90 cm'], ['Derinlik', '25 cm'], ['Kulp', K2]]},
  {g: 'ust', k: 'u2c', n: 'U2C', img: 'm_u2g', sub: 'Camlı iki kapak', t: 'İki camlı kapaklı geniş üst dolap; ahşap ya da alüminyum çerçeveli, ya da çerçevesiz cam.', s: [['Genişlik', '60 – 120 cm'], ['Yükseklik', '40 – 90 cm'], ['Derinlik', '25 cm'], ['Çerçeve', 'ahşap · alüminyum · çerçevesiz cam']]},
  {g: 'lavabo', k: 'artis', n: 'Artis 43', img: 'cnr_std', sub: 'Villeroy & Boch · çanak', t: 'İnce kenarlı, alta daralan yuvarlak çanak. Çanağın kenarı yerden 90 cm\'de durur; tezgah buna göre iner.', s: [['Ölçü', 'Ø 43 × 13 cm'], ['Renk', 'White Alpin']]},
  {g: 'lavabo', k: 'antao40', n: 'Antao 40', img: 'cnr_4A7240', sub: 'Villeroy & Boch · çanak', t: 'Yumuşak, asimetrik bir biçim; dar modüller için.', s: [['Ölçü', '40 × 39,5 × 14,5 cm'], ['Renk', '5 renk']], c: 1},
  {g: 'lavabo', k: 'antao51', n: 'Antao 51', img: 'cnr_4A7351', sub: 'Villeroy & Boch · çanak', t: 'Serinin orta boyu; 60 cm ve üstü modüllerde rahat oturur.', s: [['Ölçü', '51 × 40 × 14,6 cm'], ['Renk', '5 renk']], c: 1},
  {g: 'lavabo', k: 'antao65', n: 'Antao 65', img: 'cnr_4A7465', sub: 'Villeroy & Boch · çanak', t: 'Geniş, yayvan çanak; 70 cm ve üstü modüllerde.', s: [['Ölçü', '65 × 40 × 14,6 cm'], ['Renk', '5 renk']], c: 1},
  {g: 'lavabo', k: 'eviye', n: 'Porselen eviye', img: 'evr_gizli', sub: 'Tezgahla tek parça', t: 'Hazne tezgahın porseleninden yapılır; desen tezgahtan hazneye kesintisiz iner. Gizli, eğimli ya da zarf gider.', s: [['Genişlik', '40 cm\'den, 5 cm adım'], ['Derinlik', '30 cm'], ['Hazne', '12 cm']]},
  {g: 'ayna', k: 'yuvarlak', n: 'Yuvarlak ayna', img: 'ayr_yuvarlak', sub: 'LED 3000 K', t: 'Dengeli, yumuşak bir odak. Çift lavabolu düzende iki ayna yan yana asılabilir.', s: [['Çap', '30–200 cm'], ['Işık', '3000 K · 1000 lm']]},
  {g: 'ayna', k: 'dikdortgen', n: 'Dikdörtgen ayna', img: 'ayr_dikdortgen', sub: 'LED 3000 K', t: 'Tezgahın yatay çizgisini sürdüren sakin bir yüzey; geniş dolaplarda tezgah boyunca uzatılabilir.', s: [['Genişlik', '30–240 cm'], ['Yükseklik', '30–200 cm'], ['Işık', '3000 K · 1000 lm']]},
  {g: 'ayna', k: 'organik', n: 'Organik ayna', img: 'ayr_organik', sub: 'LED 3000 K', t: 'Çakıl taşı biçiminde yumuşak bir hat; düz çizgili dolapla dengeli bir karşıtlık kurar.', s: [['Genişlik', '30–240 cm'], ['Yükseklik', '30–200 cm'], ['Işık', '3000 K · 1000 lm']]}
];
/* ---------- takımlar (katalogdaki 5 takım; katalog-data.js sets) ----------
   m: görseldeki modüller — i: ITEMS anahtarı, x / y: görselde nokta (% , 1800 × 1300 render), s: bu takımdaki ölçüler */
const dims = (w, h, d) => [['Genişlik', w + ' cm'], ['Yükseklik', h + ' cm'], ['Derinlik', d + ' cm']];
const LED = ['Işık', 'LED 3000 K · 1000 lm'];
const SETS = [
  {k: 'set1', c: [11.2, 1.5], n: 'Fluted', sub: 'Şerit çıtalı meşe · entegre eviye · boy dolap', t: 'Yarım yuvarlak çıtalar kapağın tamamını aralıksız kaplar; damar çıta boyunca akar. Titanium tezgahın içine oyulmuş eviye, eğimli tabanıyla suyu arkadaki gider kapağına taşır. Yanda, tezgahtan 10 cm ayrık duran golalı boy dolap.',
    fin: [['Kapak', 'DCS-MK-V · şerit çıta'], ['Gövde', 'DCS-MK-V'], ['Kulp', 'Gola · ahşap'], ['Tezgah', 'Titanium · 6 mm'], ['Toplam en', '143,6 cm']], m: [
    {i: 'dikdortgen', x: 37.8, y: 27, s: [['Ölçü', '60 × 80 cm'], LED]},
    {i: 'eviye', x: 38.6, y: 50.2, s: [['Hazne', '50 × 30 cm'], ['Derinlik', '12 cm'], ['Gider', 'Eğimli'], ['Tezgah', 'Titanium · 6 mm']]},
    {i: 'c1-30', x: 40.8, y: 58.5, s: [...dims(60, 30, 50), ['Kulp', 'Gola · ahşap'], ['Kapak', 'DCS-MK-V · şerit çıta']]},
    {i: 'c1-30', x: 54.4, y: 58.5, s: [...dims(40, 30, 50), ['Kulp', 'Gola · ahşap'], ['Kapak', 'DCS-MK-V · şerit çıta']]},
    {i: 'b1-k2', x: 64.2, y: 38.5, s: [...dims(30, 120, 35), ['Kulp', 'Gola · ahşap (ortada C)'], ['Kapak', 'DCS-MK-V · şerit çıta']]}]},
  {k: 'set2', c: [11.8, 7.8], n: 'Beige', sub: 'DCS02 lake kapak · lam gövde · Antao 51 çanak', t: 'Tek çekmeceli 80 cm askı modül ve üzerinde asimetrik Antao çanağı. Çanağın kenarı yerden 90 cm\'de durur; tezgah buna göre iner. Siyah alüminyum gola profili lake yüzeyde tek çizgi bırakır.',
    fin: [['Kapak', 'DCS02 lake · ipek mat'], ['Gövde', 'DCS-G-ÇB dokulu lam'], ['Kulp', 'Gola · alüminyum, siyah'], ['Tezgah', 'Viola · 6 mm'], ['Toplam en', '83,6 cm']], m: [
    {i: 'yuvarlak', x: 46.9, y: 27.3, s: [['Ölçü', 'Ø 70 cm'], LED]},
    {i: 'antao51', x: 46.4, y: 55, s: [['Ölçü', '51 × 40 × 14,6 cm'], ['Renk', 'White Alpin'], ['Kod', '4A7351R1']]},
    {i: 'c1-40', x: 51.7, y: 73, s: [...dims(80, 40, 50), ['Kulp', 'Gola · alüminyum, siyah'], ['Kapak', 'DCS02 lake']]}]},
  {k: 'set3', c: [11.9, 11.3], n: 'Walnut', sub: 'Ceviz kaplama · iki çekmece · gizli giderli eviye', t: 'Bir metrelik iki çekmeceli modül, iki yanında 19 mm kapama. Kulpsuz yüzey Blum TIP-ON ile dokununca açılır. Forge tezgahta gizli gider: porselen kapak hazneyi tümüyle örter.',
    fin: [['Kapak', 'DCS-CK ceviz'], ['Gövde', 'DCS-CK ceviz'], ['Kulp', 'Push-open'], ['Tezgah', 'Forge · 6 mm'], ['Toplam en', '103,8 cm']], m: [
    {i: 'dikdortgen', x: 46.7, y: 27.7, s: [['Ölçü', '90 × 70 cm'], LED]},
    {i: 'eviye', x: 46.4, y: 52.5, s: [['Hazne', '60 × 30 cm'], ['Derinlik', '12 cm'], ['Gider', 'Gizli'], ['Tezgah', 'Forge · 6 mm']]},
    {i: 'c2-60', x: 51.7, y: 68, s: [...dims(100, 60, 50), ['Kulp', 'Push-open'], ['Kapak', 'DCS-CK ceviz']]}]},
  {k: 'set4', c: [11.8, 9.6], n: 'Twin', sub: 'DCSN16 lake · bazalı üç çekmece · iki çanak', t: 'Yere basan iki üç çekmeceli modül tek tezgahı paylaşır. Baza kapak renginde, 4 cm geride; kapamalar yere kadar iner. Kulpsuz çekmeceler, ipek mat lake yüzeyde bir dokunuşla açılır.',
    fin: [['Kapak', 'DCSN16 lake · ipek mat'], ['Gövde', 'DCSN16 lake'], ['Kulp', 'Push-open'], ['Tezgah', 'Picasso · 6 mm'], ['Toplam en', '123,6 cm']], m: [
    {i: 'yuvarlak', x: 40.1, y: 21.9, s: [['Ölçü', 'Ø 50 cm'], ['Adet', '2'], LED]},
    {i: 'yuvarlak', x: 54.7, y: 21.9, s: [['Ölçü', 'Ø 50 cm'], ['Adet', '2'], LED]},
    {i: 'artis', x: 39.2, y: 51.5, s: [['Ölçü', 'Ø 43 × 13 cm'], ['Renk', 'White Alpin'], ['Adet', '2']]},
    {i: 'artis', x: 55.8, y: 50.4, s: [['Ölçü', 'Ø 43 × 13 cm'], ['Renk', 'White Alpin'], ['Adet', '2']]},
    {i: 'c3', x: 43.3, y: 68.5, n: 'C3-75', s: [...dims(60, 75, 50), ['Baza', '10 cm, kapak renginde'], ['Kulp', 'Push-open']]},
    {i: 'c3', x: 59.7, y: 68.5, n: 'C3-75', s: [...dims(60, 75, 50), ['Baza', '10 cm, kapak renginde'], ['Kulp', 'Push-open']]}]},
  {k: 'set5', c: [10.6, 6.9], n: 'Smoke', sub: 'DCS-MK105 meşe, oval çıta · Antao 65 · push-open', t: 'Oval çıta çerçeveli kapaklar DCS-MK105 meşede derinlik kazanır. Bir metrelik tezgahın ortasında Almond renginde Antao 65. Yanda tek kapaklı boy dolap; içinde istenirse iç çekmeceler.',
    fin: [['Kapak', 'DCS-MK105 · oval çıta'], ['Gövde', 'DCS-MK105'], ['Kulp', 'Push-open'], ['Tezgah', 'Macchia · 6 mm'], ['Toplam en', '157,6 cm']], m: [
    {i: 'organik', x: 41.4, y: 25, s: [['Ölçü', '80 × 79 cm'], LED]},
    {i: 'antao65', x: 38.9, y: 56, s: [['Ölçü', '65 × 40 × 14,6 cm'], ['Renk', 'Almond'], ['Kod', '4A7465AM']]},
    {i: 'c1-30', x: 43.9, y: 68, s: [...dims(100, 30, 50), ['Kulp', 'Push-open'], ['Kapak', 'DCS-MK105 · oval çıta']]},
    {i: 'b1-k1', x: 65.8, y: 35, s: [...dims(40, 150, 35), ['Kulp', 'Push-open'], ['Kapak', 'DCS-MK105 · oval çıta']]}]}
];
const GROUPS = [['tezgah', 'Tezgah altı'], ['boy', 'Boy dolap'], ['ust', 'Üst modül'], ['lavabo', 'Lavabo'], ['ayna', 'Ayna']];
const ANTAO = [['White Alpin', '#f2f2ef'], ['Stone White', '#e2dfd8'], ['Almond', '#c2b19c'], ['Morning Green', '#9da690'], ['Pure Black', '#28282b']];

/* ---------- malzemeler ---------- */
const MATS = [
  {k: 'ahsap', n: 'Doğal ahşap kaplama', img: 'mt_ahsap', sub: 'Her kapak bir ağacın izini taşır.', t: 'Doğal ahşapta iki kapak birbirinin aynısı olmaz; damar, renk ve hare her yaprakta biraz değişir. Su yönü yatay ya da dikey seçilir, kenar bandı aynı ahşaptandır. Cila ahşabı kapatmadan korur.', s: [['Kullanım', 'Kapak ve gövde'], ['Kalınlık', '19 mm']], sw: [['DCS-MK-S Mat', 'kap_subazli', 'Açık, doğal meşe'], ['DCS-MK-V', 'kap_vernikli', 'Vernikli meşe'], ['DCS-MK105', 'kap_mk105', 'Füme meşe'], ['DCS-MK165', 'kap_mk165', 'Koyu meşe'], ['DCS-CK', 'kap_ceviz', 'Ceviz']], ms: ['ahsap_subazli', 'ahsap_vernikli', 'ahsap_mk105', 'ahsap_mk165', 'ahsap_ceviz'], d: 2},
  {k: 'lake', n: 'Lake', img: 'mt_lake', sub: 'İpek mat, dokunmaya davet eden.', t: 'Lake kapaklar iki yüzden astar ve boya katlarıyla işlenir; kenarlar yüzle aynı boyayla kapanır. İpek mat yüzey ışığı yansıtmaz, parmak izini belli etmez.', s: [['Kullanım', 'Kapak ve gövde'], ['Yüzey', 'İpek mat']], sw: [['DCS02', '#c3bbb0'], ['DCSTN184', '#a59a8e'], ['DCSN27', '#504c48'], ['DCSN16', '#414243'], ['DCSN38', '#503034']], ms: ['lake_dcs02', 'lake_dcstn184', 'lake_dcsn27', 'lake_dcsn16', 'lake_dcsn38'], d: 0},
  {k: 'govde', n: 'Gövde · MDF lam', img: 'mt_lam', sub: 'Sakin, dayanıklı, her gün için.', t: 'Gövdede kullanılan dokulu MDF lam darbeye, neme ve temizliğe dayanır. Dolap açıldığında iç yüzler, raflar ve çekmece tabanları kapakla uyumlu, sade bir zemin olur.', s: [['Kullanım', 'Yalnız gövde'], ['Kalınlık', '18 mm']], sw: [['DCS-G-B', '#f4f4f2'], ['DCS-G-ÇB', '#9e988f'], ['DCS-G-T', '#8f8e8b'], ['DCS-G-S', '#151515']], ms: ['lam_b', 'lam_cb', 'lam_t', 'lam_s'], d: 1},
  {k: 'tezgah', n: 'Porselen tezgah', img: 'mt_tezgah', sub: 'Taşın görünüşü, gündelik hayatın dayanıklılığı.', t: 'Porselen ısıya, lekeye ve çizilmeye dayanır, su emmez, bakımı kolaydır. Desen plaka boyunca kesintisiz akar; kalın tezgahta desen kenardan aşağı devam eder.', s: [['Kalınlık', '6 · 30 · 80 · 120 mm'], ['Yüzey', 'Mat']], sw: [['Viola', 'top_viola'], ['Picasso', 'top_picasso'], ['Titanium', 'top_titanium'], ['Crosscut', 'top_crosscut'], ['Forge', 'top_forge'], ['Macchia', 'top_macchia']], ms: ['tezgah_viola', 'tezgah_picasso', 'tezgah_titanium', 'tezgah_crosscut', 'tezgah_forge', 'tezgah_macchia'], d: 0},
  {k: 'aluminyum', n: 'Alüminyum', img: 'al_J', sub: 'Kulpsuz çizginin taşıyıcısı.', t: 'Gola profili çekme alüminyumdandır: hafif, paslanmaz, nemden ve buhardan etkilenmez. Siyah mat yüzeyi kapakların üstünde ince, gölgeli bir çizgi bırakır. Üst dolaplarda alüminyum çerçeveli ya da çerçevesiz füme cam kapak.', s: [['Profiller', 'J · C · üst modül kanalı'], ['Renk', 'Mat siyah']], cards: [['J profil', 'al_J', 'Tezgah altında'], ['C profil', 'al_C', 'Kapak arasında'], ['Alüminyum çerçeve', 'al_kapak', 'Füme cam kapak'], ['Çerçevesiz cam', 'al_cam', 'Rodajlı füme cam']]},
  {k: 'kapak', n: 'Kapak tipleri', img: 'kt_serit', sub: 'Işığı yakalayan detay.', t: 'Düz kapak yüzeyi sakin bırakır, çıtalar ona ritim katar. Oval ya da köşe çıta kenarda ince bir çerçeve çizer; şerit çıta ışığı ve gölgeyi yüzey boyunca tekrarlar.', s: [['Malzeme', 'Çıtalar kapakla aynı malzemeden']], sw: [['Düz', 'kt_duz'], ['Oval çıta çerçeve', 'kt_oval'], ['Köşe çıta çerçeve', 'kt_kose'], ['Şerit çıta', 'kt_serit']], imgs: ['kt_duz', 'kt_oval', 'kt_kose', 'kt_serit'], d: 3},
  {k: 'organizer', n: 'Organizerler', img: 'ogr_cekmece', sub: 'Çekmecenin içinde düzen.', t: 'Çekmece genişliğine göre iki ile altı bölmeli düzenler. Bölmeler geçmeli birleşir, ölçüye kesilir; kapakla aynı malzemede ve renkte üretilir.', s: [['Düzen', '2 – 6 bölme'], ['Malzeme', 'Kapakla aynı']], cards: [['Açık çekmece', 'ogr_cekmece'], ['Yakından', 'ogr_yakin']]}
];

/* ---------- ortak parçalar ---------- */
const ICON = {
  cfg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><path d="M4 7.4 12 12l8-4.6M12 12v9.2"/></svg>',
  thm: '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z"/></svg>'
};
const cur = k => (k === page || (k === 'index' && page === 'home')) ? ' aria-current="page"' : '';
function chrome() {
  const links = MENU.filter(m => m[0] !== 'index').map(([k, n]) => `<a href="${k}.html"${cur(k)}>${n}</a>`).join('');
  const all = MENU.map(([k, n]) => `<a href="${k}.html"${cur(k)}>${n}</a>`).join('');
  return `<div class="ldr" aria-hidden="true">${LOGO}<i></i></div><div class="cur" aria-hidden="true">${LOGO}</div>
  <header id="hd"><div class="hdi"><a class="lg" href="index.html" aria-label="bado ana sayfa">${LOGO}</a><span class="vr" aria-hidden="true"></span>
    <nav class="dn" aria-label="Ana menü">${links}</nav><span class="vr v2" aria-hidden="true"></span>
    <div class="hic"><a class="ib cfg" href="${CONFIG_URL}" target="_blank" rel="noopener" aria-label="Konfigüratör (yeni sekmede açılır)" title="Konfigüratör">${ICON.cfg}</a><button class="ib thm" type="button" aria-pressed="false" aria-label="Koyu tema" title="Açık / koyu tema">${ICON.thm}</button><button class="ib hb" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="pm"><i></i></button></div></div></header>
  <div class="pmx" id="pm" aria-hidden="true"><div class="pnl" role="dialog" aria-modal="true" aria-label="Menü"><nav class="pgm" aria-label="Menü">${all}</nav>
    <div class="pend"><a class="lnk" href="${CONFIG_URL}" target="_blank" rel="noopener">Konfigüratör ↗</a></div></div></div>`;
}
function footer() {
  return `<footer class="inv"><div class="wrap"><div class="fcols">
    <div style="flex:1 1 300px"><a class="lg" href="index.html" aria-label="bado ana sayfa">${LOGO}</a><span class="ftag">Bathroom Design</span><p style="margin:14px 0 0;max-width:300px;line-height:1.6">Tek tasarım. Sonsuz kombinasyon. Tam size özel.</p></div>
    <div><span class="eb">Keşfedin</span>${MENU.slice(1, 6).map(([k, n]) => `<a class="ul" href="${k}.html">${n}</a>`).join('')}</div>
    <div><span class="eb">${CONTACT.name}</span><span>${CONTACT.adr.join('<br>')}</span></div>
    <div><span class="eb">İletişim</span><a class="ul" href="tel:${CONTACT.telHref}">${CONTACT.tel}</a><a class="ul" href="mailto:${CONTACT.mail}">${CONTACT.mail}</a></div>
  </div><div class="fbot"><span>© 2026 bado · Decus</span><span>Bathroom Design · banyo sistemleri</span></div></div></footer>`;
}
const grp = i => GROUPS.find(g => g[0] === i.g)[1];
const specs = s => `<dl>${s.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
// numune; render adı (ms) varsa tıklanabilir düğme: üstteki numune görseli o renge döner
// render'ı bitmiş numuneler (img/ms_*.jpg); yalnız bunlar tıklanabilir — yeni render bitince buraya ekle
const MS_DONE = new Set(['ahsap_subazli', 'ahsap_vernikli', 'ahsap_mk105', 'ahsap_mk165', 'ahsap_ceviz', 'lake_dcs02', 'lake_dcstn184', 'lake_dcsn27', 'lake_dcsn16', 'lake_dcsn38', 'lam_b', 'lam_cb', 'lam_t', 'lam_s', 'tezgah_viola', 'tezgah_picasso', 'tezgah_titanium', 'tezgah_crosscut', 'tezgah_forge', 'tezgah_macchia']);
// tıklanınca gelecek görsel: renk numunesinde ms_<ad>, kapak tiplerinde doğrudan görsel adı (imgs)
const msImg = (m, i) => m.imgs ? m.imgs[i] : (m.ms && MS_DONE.has(m.ms[i]) ? 'ms_' + m.ms[i] : '');
const msOk = (m, i) => !!msImg(m, i);
const swatch = ([n, v, note], ms, on, ct) => {
  const ch = `<span class="ch${ct ? ' ct' : ''}" style="${v[0] === '#' ? `background:${v}` : `background-image:url(img/${v}.jpg)`}"></span>`, cap = `${esc(n)}${note ? `<span>${esc(note)}</span>` : ''}`;
  return ms ? `<button type="button" class="sw" data-ms="${ms}" data-n="${esc(n)}" aria-pressed="${on}">${ch}<span class="fc">${cap}</span></button>` : `<figure class="sw">${ch}<figcaption>${cap}</figcaption></figure>`;
};
const sz = i => i.s[0] ? `<span class="sz">${esc(i.s[0][0])} ${esc(i.s[0][1])}</span>` : '';
const cardIn = i => `<span class="ph">${im("dl/" + i.img, i.n + ', ' + i.sub)}</span><span class="m"><b>${esc(i.n)}</b><span>${esc(grp(i))}</span></span><h3>${esc(i.sub)}</h3>${sz(i)}`;
const card = i => `<button class="pc" type="button" data-k="${i.k}" data-g="${i.g}">${cardIn(i)}</button>`;
/* giriş: slides = [[görsel, alt, konum], …] */
function hero(slides, eb, title, sub, acts = '', sm = true) {
  return `<section class="hero${sm ? ' sm' : ''}" id="top">${slides.map(([s, a, p], j) => `<img class="hs${j ? '' : ' on'}" src="img/${s}.jpg" alt="${esc(a)}" style="object-position:${p || '50% 50%'}"${j ? ' loading="lazy"' : ''}>`).join('')}
    <div class="htx"><p class="eb">${eb}</p><h1 class="h1">${title}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}<span class="bar" aria-hidden="true"></span>${acts ? `<div class="acts">${acts}</div>` : ''}</div></section>`;
}

/* ---------- sayfalar ---------- */
function home() {
  const slides = [['set1', 'Şerit çıtalı meşe kapaklar, porselen tezgaha oyulmuş eviye ve yanda boy dolap', '50% 55%'], ['set3', 'Ceviz kaplama iki çekmeceli modül, LED\'li dikdörtgen ayna'], ['set2', 'Lake kapaklı askı modül üzerinde asimetrik çanak lavabo', '50% 60%'], ['set5', 'Oval çıta çerçeveli füme meşe kapaklar ve organik ayna'], ['set4', 'İki çanaklı, bazalı koyu lake modüller', '50% 55%']];
  const pick = ITEMS.filter(i => ['c2-60', 'b2', 'u2c', 'c3', 'b1-k1', 'u1', 'antao51', 'organik'].includes(i.k));
  return hero(slides, 'bado · Bathroom Design', 'Banyonuz,<br>ölçünüzde.', 'Tek tasarım · Sonsuz kombinasyon · Tam size özel', `<a class="btn" href="koleksiyon.html">Koleksiyonu keşfet</a><a class="lnk" href="tasarla.html">Kendin tasarla →</a>`, false) + `
  <section class="wrap sec ctr"><div>
    <p class="eb">Yaklaşımımız</p><h2 class="h2">Modüler. Kişisel. Zamansız.</h2><p class="sub">Günün ilk ve son durağı için</p>
    <p class="lead" style="margin-top:32px">bado banyoyu sizin ölçünüze göre kurar: çekmeceli modüller, boy ve üst dolaplar yan yana dizilir; doğal ahşap ya da lake kapak, porselen tezgah ve LED'li ayna bir araya gelir.</p>
    <ul class="feat feat3" style="text-align:left;margin-top:64px">
      <li><i>01</i><div><b>Ölçünüze göre</b><span>Tezgah altı modüller 30 – 120 cm arasında 5 cm adımla; boy ve üst dolaplar istenen yüksekliğe.</span></div></li>
      <li><i>02</i><div><b>Gerçek malzeme</b><span>Doğal ahşap kaplama, ipek mat lake, gövdede dokulu lam, tezgahta porselen.</span></div></li>
      <li><i>03</i><div><b>Sıcak ışık</b><span>LED'li aynalarda 3000 K sıcak beyaz, 1000 lm; yuvarlak, dikdörtgen ya da organik.</span></div></li></ul>
    <div class="col3"><figure class="a">${im('proje_2', 'Koyu mermer porselen tezgah, lake kapaklı dolap, çanak lavabo ve LED\'li yuvarlak ayna')}<figcaption>Uygulama · porselen tezgah, çanak lavabo</figcaption></figure>
      <figure class="b">${im('set3', 'Ceviz kaplama modül ve LED\'li dikdörtgen ayna')}<figcaption>Ceviz kaplama · dikdörtgen ayna</figcaption></figure>
      <figure class="c">${im('kap_ceviz', 'Ceviz kaplama dokusu yakından')}<figcaption>DCS-CK · ceviz</figcaption></figure></div></div></section>
  <section class="wrap sec after-col"><div class="shd"><div><p class="eb">Koleksiyon</p><h2 class="h2">Her parça yerinde.</h2></div><div class="mnav"><button type="button" id="mpv" aria-label="Önceki">←</button><button type="button" id="mnx" aria-label="Sonraki">→</button><a class="lnk" href="koleksiyon.html">Tüm modüller →</a></div></div>
    <div class="msl" id="msl">${pick.map(i => `<a class="mc pc" href="koleksiyon.html#${i.k}">${cardIn(i)}</a>`).join('')}</div></section>
  <section class="wrap sec" style="padding-top:20px"><div class="duo rev"><div class="im st">${im('mt_ahsap', 'Doğal ahşap kaplama numunesi')}</div>
    <div class="tx"><p class="eb">Malzeme &amp; detay</p><h2 class="h2">Dokunarak seçilir.</h2><p class="sub">Ahşap · lake · porselen</p><p class="lead" style="margin:28px 0 40px">Antalya'daki atölyemizde doğal ahşap, ipek mat lake ve porselen; Blum ve Vauth-Sagel donanımıyla, ölçüye göre ve siparişle tek tek üretilir.</p>
    <div class="rows"><a href="malzemeler.html#ahsap"><span>Ahşap, lake ve gövde</span><span aria-hidden="true">→</span></a><a href="malzemeler.html#tezgah"><span>Porselen tezgah</span><span aria-hidden="true">→</span></a><a href="malzemeler.html#aluminyum"><span>Alüminyum ve cam</span><span aria-hidden="true">→</span></a><a href="malzemeler.html#kapak"><span>Kapak tipleri</span><span aria-hidden="true">→</span></a></div></div></div></section>
  <section class="inv"><div class="wrap sec ctr"><p class="eb">Tasarla</p><h2 class="h2">Banyonuzu kendiniz kurun.</h2><p class="sub">Tarayıcıda, 3B, anında</p>
    <p class="lead" style="margin-top:28px">Modülleri dizin, kapağı ve tezgahı seçin, ölçüleri 3B'de görün; parça listesi anında hazır.</p><div class="acts"><a class="btn" href="tasarla.html">Nasıl çalışır</a><a class="lnk" href="${CONFIG_URL}" target="_blank" rel="noopener">Konfigüratör ↗</a></div></div></section>`;
}

function koleksiyon() {
  return hero([['set2', 'Lake kapaklı askı modül üzerinde çanak lavabo', '50% 60%']], 'Koleksiyon', 'Her parça,<br>bir sistemin parçası.', 'Tezgah altı · boy · üst · lavabo · ayna') + `
  <section class="wrap sec ctr" style="padding-bottom:64px"><p class="lead">Tezgah altı, boy ve üst modüller yan yana dizilir; genişlik 5 cm adımla seçilir. Üstüne çanak ya da tezgahla tek parça porselen eviye, LED'li ayna.</p></section>
  <section class="wrap" style="padding-bottom:150px"><div class="gf" role="group" aria-label="Süz"><button type="button" aria-pressed="true" data-f="">Tümü</button>${GROUPS.map(([k, n]) => `<button type="button" aria-pressed="false" data-f="${k}">${n}</button>`).join('')}</div>
    <div class="grid" id="grid">${ITEMS.map(card).join('')}</div></section>
  <section class="inv"><div class="wrap sec"><div class="duo"><div class="im">${im('canak_hero', 'Tezgah üstü çanak lavabo ve duvar bataryası', 'style="aspect-ratio:auto"')}</div><div class="tx"><p class="eb">Lavabo</p><h2 class="h2">Çanak kenarı yerden 90 cm.</h2><p class="sub">Villeroy &amp; Boch · tezgah üstü</p><p class="lead" style="margin-top:28px">Çanaklar tezgahın üstüne oturur; tezgah yüksekliği çanağa göre ayarlanır, kenar her zaman rahat kullanım yüksekliğinde kalır.</p></div></div></div></section>
  <dialog class="dlg" id="dlg" aria-label="Ayrıntı"></dialog>`;
}

function takimlar() {
  return hero([['set1', 'Şerit çıtalı meşe kapaklar, porselen tezgaha oyulmuş eviye ve yanda boy dolap', '50% 55%']], 'Takımlar', 'Örnek<br>tasarımlar.', 'Fluted · Beige · Walnut · Twin · Smoke') + `
  <div id="tk"></div><dialog class="dlg" id="dlg" aria-label="Ayrıntı"></dialog>`;
}
const tkList = () => `<section class="wrap sec ctr" style="padding-bottom:64px"><p class="lead">Her takım aynı modüllerden kurulur. Bir takımı açın, içindeki modüllere tıklayıp bu tasarımdaki ölçülerini görün; beğendiğinizi konfigüratörde açıp kendi ölçünüze uyarlayın.</p></section>
  <section class="wrap" style="padding-bottom:150px"><div class="tks">${SETS.map((s, j) => `<a class="tkc" href="#${s.k}"><span class="ph"><span class="tkz" style="${tkCrop(s)}">${im(s.k, s.n + ' takımı')}</span></span><span class="m"><b>${String(j + 1).padStart(2, '0')} · ${esc(s.n)}</b><span>${s.m.length} parça</span></span><h3>${esc(s.sub)}</h3></a>`).join('')}</div></section>`;
/* takım görseli kırpma: render 1800 × 1300'ün TK_W × TK_H yüzdelik kısmı, sol üst köşe s.c (mobilya ortada, kenar boşluğu az) */
const TK_W = 75.8, TK_H = 80.8;
const tkCrop = s => `width:${(1e4 / TK_W).toFixed(2)}%;left:${(-s.c[0] / TK_W * 100).toFixed(2)}%;top:${(-s.c[1] / TK_H * 100).toFixed(2)}%`;
const tkName = (s, x) => x.n || ITEMS.find(i => i.k === x.i).n;
const tkView = s => `<section class="wrap tkv"><a class="lnk tkb" href="#">← Tüm takımlar</a>
  <div class="tkh"><div><p class="eb">Takım ${String(SETS.indexOf(s) + 1).padStart(2, '0')}</p><h2 class="h1">${esc(s.n)}</h2><p class="sub">${esc(s.sub)}</p></div>
    <div class="acts"><a class="btn" href="${CONFIG_URL}?takim=${s.k}" target="_blank" rel="noopener">Konfigüratörde aç ↗</a></div></div>
  <div class="tki"><div class="tkz" style="${tkCrop(s)}"><img src="img/${s.k}.jpg" alt="${esc(s.n + ' takımı: ' + s.sub)}">${s.m.map((x, j) => `<button type="button" class="hot" data-m="${j}" style="left:${x.x}%;top:${x.y}%" aria-label="${esc(tkName(s, x))}"><span>${j + 1}</span></button>`).join('')}</div></div>
  <p class="tkn">Görseldeki noktalara ya da aşağıdaki parçalara tıklayın.</p>
  <div class="tkm">${s.m.map((x, j) => `<button type="button" class="tkp" data-m="${j}"><i>${j + 1}</i><span><b>${esc(tkName(s, x))}</b>${esc(x.s[0][1])}${x.s[1] && x.s[0][0] === 'Genişlik' ? ' · ' + esc(x.s[1][1]) : ''}</span></button>`).join('')}</div>
  <div class="duo tkd"><div class="tx"><p class="lead">${esc(s.t)}</p></div><div class="tx"><div class="spec">${s.fin.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div></div></div></section>`;

function malzemeler() {
  return hero([['set5', 'Oval çıta çerçeveli füme meşe kapaklar ve organik ayna']], 'Malzemeler', 'Önce gözle,<br>sonra elle.', 'Kapak · gövde · tezgah · detay') + `
  <section class="wrap sec ctr" style="padding-bottom:40px"><p class="lead">bado'da her malzeme olduğu gibi görünür. Kapakta doğal ahşap ya da ipek mat lake, gövdede dokulu lam, tezgahta porselen.</p>
    <nav class="toc" aria-label="Malzemeler">${MATS.map(m => `<a href="#${m.k}">${esc(m.n)}</a>`).join('')}</nav></section>
  ${MATS.map((m, j) => `<section${j ? ' class="rule"' : ''} id="${m.k}"><div class="wrap mat"><div class="duo${j % 2 ? ' rev' : ''}"><div class="im st">${msOk(m, m.d) ? im(msImg(m, m.d), m.n + ', ' + m.sw[m.d][0], `data-mt="${m.k}"`) : im(m.img, m.n)}</div>
    <div class="tx"><p class="eb">${String(j + 1).padStart(2, '0')} · ${esc(m.n)}</p><h2 class="h2">${esc(m.n)}</h2><p class="sub">${esc(m.sub)}</p><p class="lead" style="margin-top:28px">${esc(m.t)}</p>
    <div class="spec">${m.s.map(([a, b]) => `<div><b>${esc(a)}</b>${esc(b)}</div>`).join('')}</div></div></div>
    ${m.sw ? `<div class="sws"${msOk(m, m.d) ? ` role="group" aria-label="${esc(m.n)}${m.imgs ? "" : " renkleri"}" data-for="${m.k}"` : ''}>${m.sw.map((w, i) => swatch(w, msOk(m, m.d) && msImg(m, i), i === m.d, m.imgs)).join('')}</div>` : ''}
    ${m.cards ? `<div class="cards4">${m.cards.map(([n, c, d]) => `<figure><div class="ph st">${im(c, n)}</div><figcaption><b>${esc(n)}</b>${d ? esc(d) : ''}</figcaption></figure>`).join('')}</div>` : ''}</div></section>`).join('')}`;
}

function tasarla() {
  const st = [['01', 'Modülleri dizin', 'Tezgah altı, boy ve üst modülleri yan yana koyun; genişliği 5 cm adımla, boy dolapta yüksekliği ve derinliği seçin.'], ['02', 'Yüzeyi seçin', 'Kapak ve gövde malzemesi, kapak tipi, kulp, tezgah deseni ve kalınlığı, lavabo ve ayna. Her değişiklik 3B sahnede anında görünür.'], ['03', 'Bize gönderin', 'Ölçüler ve parça listesi hazırdır. Tasarımınızı kaydedip bize gönderin; ölçüyü yerinde birlikte teyit edelim.']];
  return hero([['set1', 'Konfigüratörde kurulmuş şerit çıtalı meşe banyo', '50% 55%']], 'Tasarla', 'Banyonuzu<br>kendiniz kurun.', 'Kurulum yok · üyelik yok', `<a class="btn" href="${CONFIG_URL}" target="_blank" rel="noopener">Konfigüratörü aç ↗</a>`) + `
  <section class="wrap sec"><div><p class="eb">Nasıl çalışır</p><h2 class="h2">Üç adımda.</h2><p class="lead" style="margin-top:24px">bado konfigüratörü tarayıcıda çalışır. Modülleri dizin, malzemeyi seçin, sonucu 3B'de döndürerek inceleyin.</p>
    <div class="steps">${st.map(([n, h, p]) => `<div><b>${n}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
  <section class="inv"><div class="wrap sec"><div class="duo"><div class="im">${im('set4', 'İki çanaklı, bazalı koyu lake modüller')}</div><div class="tx"><h2 class="h2">Birlikte tasarlayalım.</h2><p class="lead" style="margin:28px 0 8px">Malzemelere dokunun, modülleri yerinde görün; ölçünüzü getirin, banyonuzu bir kahve eşliğinde birlikte kuralım.</p><div class="acts"><a class="btn" href="iletisim.html">İletişim</a></div></div></div></div></section>`;
}

function bado() {
  const steps = [['Plaka kesimi', 'Plakalar ölçüye göre, su yönü korunarak kesilir.'], ['Bantlama', 'Kenarlar aynı malzemenin bandıyla kapanır.'], ['Toplama alanı', 'Parçalar siparişe göre bir araya getirilir; her modülün parçaları ve donanımı eksiksiz toplanır.'], ['Boya hattı', 'Lake kapaklar iki yüzden astar ve boya katlarıyla.'], ['Montaj ve paketleme', 'Donanım takılır, her modül ayrı paketlenir.']];
  return hero([['proje_2', 'Uygulanmış bado banyosu: porselen tezgah, çanak lavabo, LED\'li yuvarlak ayna', '50% 62%']], 'bado', 'Atölyeden<br>evinize.', 'Decus\'un banyo markası') + `
  <section class="wrap sec"><div class="duo"><div class="tx"><p class="eb">Hikâyemiz</p><h2 class="h2">Aynı atölye, aynı özen.</h2>
    <p class="lead" style="margin:28px 0 20px">bado, Decus'un banyo markası. 1987'den bu yana yaşam alanlarına eşlik eden Decus'un deneyimi, bado ile kendi banyo üretimine dönüşüyor.</p>
    <p class="lead" style="margin-bottom:20px">Antalya'daki tesisimizde 2018'den beri mutfak dolapları üretiyoruz. Aynı atölyede şimdi banyo modüllerini üretiyoruz: ölçüye göre, siparişle, tek tek.</p>
    <p class="lead">Doğal ahşap, lake ve porselen tezgahı Blum ve Vauth-Sagel donanımıyla birleştirerek yıllarca ilk günkü gibi çalışan, sade banyolar yapıyoruz.</p></div>
    <div class="im st">${im('ogr_yakin', 'Kapakla aynı malzemeden çekmece organizeri, yakından')}</div></div></section>
  <section class="rule"><div class="wrap sec"><p class="eb">Üretim</p><h2 class="h2" style="margin-bottom:48px">Beş adımda.</h2>
    <div class="rows">${steps.map(([h, p], j) => `<div class="r"><span class="n">${String(j + 1).padStart(2, '0')}</span><span style="flex:1">${h}<small>${p}</small></span></div>`).join('')}</div></div></section>
  <section class="inv"><div class="wrap sec ctr"><p class="eb">Modüler · Kişisel · Zamansız</p><h2 class="h2">Daha iyi bir gün burada başlar.</h2><div class="acts"><a class="btn" href="koleksiyon.html">Koleksiyon</a></div></div></section>`;
}

function iletisim() {
  return hero([['ayna_hero', 'LED\'li dikdörtgen ayna, duvar bataryası ve ceviz modül']], 'İletişim', 'Sizi ağırlamak<br>isteriz.', 'Genel Merkez · İstanbul') + `
  <section class="wrap sec"><div class="duo" style="align-items:flex-start"><div class="tx"><p class="eb">Bize ulaşın</p><h2 class="h2">Mesajınız.</h2>
    <form class="cf" id="cf" novalidate>
      <label><span>Ad soyad</span><input name="ad" autocomplete="name" required></label>
      <label><span>E-posta</span><input name="eposta" type="email" autocomplete="email" required></label>
      <label><span>Telefon <i>isteğe bağlı</i></span><input name="tel" type="tel" autocomplete="tel"></label>
      <label><span>Konu</span><select name="konu"><option>Bilgi almak istiyorum</option><option>Teklif istiyorum</option><option>Showroom ziyareti</option><option>Diğer</option></select></label>
      <label class="w"><span>Mesaj</span><textarea name="mesaj" rows="5" required></textarea></label>
      <div class="w acts"><button class="btn" type="submit">Gönder</button><p class="cfn" role="status" aria-live="polite">E-posta programınız mesaj hazır olarak açılır.</p></div>
    </form></div>
    <div class="tx"><div class="rows">
    <div class="r"><span class="n">Adres</span><span style="flex:1;text-align:right">${CONTACT.name}<small>${CONTACT.adr.join(', ')}</small></span></div>
    <a href="tel:${CONTACT.telHref}"><span class="n">Telefon</span><span>${CONTACT.tel}</span></a>
    <a href="mailto:${CONTACT.mail}"><span class="n">E-posta</span><span style="text-transform:none">${CONTACT.mail}</span></a>
    <a href="${CONFIG_URL}" target="_blank" rel="noopener"><span class="n">Tasarla</span><span>Konfigüratör ↗</span></a></div></div></div></section>`;
}

/* ---------- kur ---------- */
const PAGES = {home, koleksiyon, takimlar, malzemeler, tasarla, bado, iletisim};
document.body.insertAdjacentHTML('afterbegin', chrome() + `<main>${(PAGES[page] || home)()}</main>` + footer());
const H = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* tema + dar ekran menüsü */
(() => {
  const th = document.querySelector('.thm'), sync = () => { const d = H.classList.contains('dk'); th.setAttribute('aria-pressed', d); };
  sync(); th.onclick = () => { H.classList.toggle('dk'); try { localStorage.setItem('bado-theme', H.classList.contains('dk') ? 'dark' : 'light'); } catch (_) {} sync(); };
  const m = document.getElementById('pm'), b = document.querySelector('.hb');
  const op = () => { m.classList.add('on'); b.classList.add('x'); m.setAttribute('aria-hidden', 'false'); b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-label', 'Menüyü kapat'); document.body.style.overflow = 'hidden'; };
  const cl = () => { m.classList.remove('on'); b.classList.remove('x'); m.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Menüyü aç'); document.body.style.overflow = ''; };
  b.onclick = () => m.classList.contains('on') ? cl() : op();
  addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('on')) { cl(); b.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 900 && m.classList.contains('on')) cl(); });
})();

/* giriş görselleri: halka göstergeler, halka 6 sn'de dolar */
(() => {
  const h = document.getElementById('top'); if (!h) return; const ims = [...h.querySelectorAll('.hs')]; if (ims.length < 2) return;
  const d = document.createElement('div'); d.className = 'hdots'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Giriş görselleri');
  let c = 0, t = null;
  const go = i => { c = (i + ims.length) % ims.length; ims.forEach((e, k) => e.classList.toggle('on', k === c));
    [...d.children].forEach((x, k) => { x.setAttribute('aria-current', k === c); }); };
  const rs = () => { clearInterval(t); if (!RM) t = setInterval(() => go(c + 1), 6000); };
  ims.forEach((_, i) => { const x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', (i + 1) + '. görsel'); x.onclick = () => { go(i); rs(); }; d.appendChild(x); });
  h.appendChild(d); let x0 = null;
  [['hprev', -1, 'Önceki görsel', '<path d="M15 5l-7 7 7 7"/>'], ['hnext', 1, 'Sonraki görsel', '<path d="M9 5l7 7-7 7"/>']].forEach(([cl, s, l, p]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'harr ' + cl; b.setAttribute('aria-label', l); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; b.onclick = () => { go(c + s); rs(); }; h.appendChild(b); });
  h.addEventListener('pointerdown', e => { if (!e.target.closest('a,button')) x0 = e.clientX; });
  h.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(c + (dx < 0 ? 1 : -1)); rs(); } });
  go(0); rs();
})();

/* yatay kaydırma okları */
(() => {
  const s = document.getElementById('msl'), p = document.getElementById('mpv'), n = document.getElementById('mnx'); if (!s) return;
  const st = () => s.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(s).columnGap || 0);
  p.onclick = () => s.scrollBy({left: -st(), behavior: RM ? 'auto' : 'smooth'}); n.onclick = () => s.scrollBy({left: st(), behavior: RM ? 'auto' : 'smooth'});
  const u = () => { p.disabled = s.scrollLeft < 4; n.disabled = s.scrollLeft + s.clientWidth >= s.scrollWidth - 4; };
  s.addEventListener('scroll', u, {passive: true}); addEventListener('resize', u); u();
})();

/* koleksiyon: süzgeç + ayrıntı penceresi */
(() => {
  const grid = document.getElementById('grid'), dlg = document.getElementById('dlg'); if (!grid) return;
  const bs = [...document.querySelectorAll('.gf button')];
  const filt = f => { bs.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); grid.querySelectorAll('.pc').forEach(c => c.hidden = !!f && c.dataset.g !== f); };
  bs.forEach(b => b.onclick = () => filt(b.dataset.f));
  const close = () => { dlg.classList.add('closing'); setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); }, 370); };
  const open = k => { const i = ITEMS.find(x => x.k === k); if (!i) return;
    dlg.innerHTML = `<button class="xbtn" type="button" aria-label="Kapat">×</button><div class="dl"><div class="ph st">${im("dl/" + i.img, i.n)}</div><div class="tx"><p class="eb">${esc(grp(i))}</p><h2 class="h2">${esc(i.n)}</h2><p class="sub" style="margin-bottom:24px">${esc(i.sub)}</p><p class="lead">${esc(i.t)}</p>${specs(i.s)}
      ${i.c ? `<div class="dots">${ANTAO.map(([n, h]) => `<span><i style="background:${h}"></i>${esc(n)}</span>`).join('')}</div>` : ''}
      <div class="acts" style="margin-top:36px"><a class="btn" href="${CONFIG_URL}" target="_blank" rel="noopener">Konfigüratörde dene ↗</a></div></div></div>`;
    dlg.querySelector('.xbtn').onclick = close; dlg.showModal(); };
  grid.addEventListener('click', e => { const c = e.target.closest('.pc'); if (c) open(c.dataset.k); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  const h = location.hash.slice(1); if (h && ITEMS.some(x => x.k === h)) { filt(ITEMS.find(x => x.k === h).g); setTimeout(() => open(h), 700); }
})();

/* takımlar: #setN ile takım açılır; görseldeki nokta ya da parça listesi modül penceresini açar (bu takımdaki ölçülerle) */
(() => {
  const box = document.getElementById('tk'), dlg = document.getElementById('dlg'); if (!box || page !== 'takimlar') return;
  let set = null;
  const close = () => { dlg.classList.add('closing'); setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); }, 370); };
  const open = j => { const x = set.m[j], i = ITEMS.find(y => y.k === x.i);
    dlg.innerHTML = `<button class="xbtn" type="button" aria-label="Kapat">×</button><div class="dl"><div class="ph st">${im("dl/" + i.img, tkName(set, x))}</div><div class="tx"><p class="eb">${esc(set.n)} · ${esc(grp(i))}</p><h2 class="h2">${esc(tkName(set, x))}</h2><p class="sub" style="margin-bottom:24px">${esc(i.sub)}</p><p class="lead">${esc(i.t)}</p>${specs(x.s)}
      <div class="acts" style="margin-top:36px"><a class="btn" href="${CONFIG_URL}?takim=${set.k}" target="_blank" rel="noopener">Takımı konfigüratörde aç ↗</a><a class="lnk" href="koleksiyon.html#${i.k}">Bütün ölçüler →</a></div></div></div>`;
    dlg.querySelector('.xbtn').onclick = close; dlg.showModal(); };
  const show = () => {
    set = SETS.find(s => s.k === location.hash.slice(1)) || null;
    box.innerHTML = set ? tkView(set) : tkList();
    if (set) { const top = box.getBoundingClientRect().top + scrollY - 88; if (scrollY > top || !RM) scrollTo({top, behavior: RM ? 'auto' : 'smooth'}); }
  };
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-m]'); if (b) { open(+b.dataset.m); return; }
    if (e.target.closest('.tkb')) { e.preventDefault(); history.pushState(null, '', location.pathname); show(); }
  });
  box.addEventListener('pointerover', e => { const b = e.target.closest('.tkp'); box.querySelectorAll('.hot').forEach(h => h.classList.toggle('lit', !!b && h.dataset.m === b.dataset.m)); });
  box.addEventListener('pointerout', e => { if (e.target.closest('.tkp')) box.querySelectorAll('.hot.lit').forEach(h => h.classList.remove('lit')); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  addEventListener('hashchange', show); show();
})();

/* iletişim formu: sunucu yok, ziyaretçinin e-posta programı mesaj hazır açılır (mailto) */
document.addEventListener('submit', e => {
  const f = e.target; if (f.id !== 'cf') return; e.preventDefault();
  const n = f.querySelector('.cfn'), bad = [...f.querySelectorAll('[required]')].find(x => !x.value.trim() || !x.checkValidity());
  if (bad) { n.textContent = bad.type === 'email' && bad.value.trim() ? 'Lütfen geçerli bir e-posta adresi yazın.' : 'Lütfen ' + bad.closest('label').querySelector('span').firstChild.textContent.trim().toLowerCase() + ' alanını doldurun.'; n.classList.add('err'); bad.focus(); return; }
  const v = k => f.elements[k].value.trim();
  const body = `${v('mesaj')}\n\n—\n${v('ad')}\n${v('eposta')}${v('tel') ? '\n' + v('tel') : ''}`;
  location.href = `mailto:${CONTACT.mail}?subject=${encodeURIComponent('bado · ' + v('konu'))}&body=${encodeURIComponent(body)}`;
  n.classList.remove('err'); n.textContent = 'E-posta programınız açıldı; mesajı oradan gönderin. Açılmadıysa ' + CONTACT.mail + ' adresine yazabilirsiniz.';
});

/* malzemeler: renk numunesine tıklayınca üstteki numune görseli o renge döner (yüklenince yumuşak geçiş) */
document.addEventListener('click', e => {
  const b = e.target.closest('.sw[data-ms]'); if (!b) return;
  const g = b.closest('.sws'), img = document.querySelector(`img[data-mt="${g.dataset.for}"]`); if (!img) return;
  g.querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === b));
  const src = `img/${b.dataset.ms}.jpg`; if (img.getAttribute('src') === src) return;
  const pre = new Image();
  pre.onload = () => {
    if (b.getAttribute('aria-pressed') !== 'true') return;   // bu arada başka renk seçildi
    img.style.opacity = 0;
    setTimeout(() => { img.src = src; img.alt = img.alt.replace(/, [^,]*$/, ', ' + b.dataset.n); img.style.opacity = ''; }, RM ? 0 : 220);
  };
  pre.src = src;
});

/* yükleme perdesi, sayfa geçişi, kaydırınca belirme */
(() => {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href); if (u.origin !== location.origin || !/\.html$|\/$/.test(u.pathname) || u.pathname === location.pathname) return;
    e.preventDefault(); if (RM) { location.href = u.href; return; }
    try { sessionStorage.setItem('bado-pt', '1'); } catch (_) {} H.classList.add('pt-out'); setTimeout(() => { location.href = u.href; }, 400);
  });
  addEventListener('pageshow', e => { if (e.persisted) H.classList.remove('pt-out', 'pt-in', 'pt-reveal', 'ld', 'ld-out'); });
  try { sessionStorage.removeItem('bado-pt'); } catch (_) {}
  if (H.classList.contains('ld')) setTimeout(() => { H.classList.add('ld-out'); setTimeout(() => H.classList.remove('ld', 'ld-out'), 650); }, 950);
  else if (H.classList.contains('pt-in')) setTimeout(() => { H.classList.add('pt-reveal'); H.classList.remove('pt-in'); setTimeout(() => H.classList.remove('pt-reveal'), 550); }, 40);
  if (RM || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), {rootMargin: '0px 0px -8% 0px', threshold: .08});
  document.querySelectorAll('main section:not(.hero) :is(.h1,.h2,.sub,.lead,.eb,.im,.rows,.pc,.sws,.cards4,.steps>div,.toc,.spec,.acts,.feat li,.col3 figure)').forEach(el => { if (el.closest('dialog') || el.parentElement.closest('.rv')) return; el.classList.add('rv'); io.observe(el); });
})();
