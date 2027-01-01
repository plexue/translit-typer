/* ---------- Weitere kyrillische Schriften (v55 bis v59); Mingrelisch und Swanisch: 32a-kartvelian.js ---------- */
Object.assign(SCHEMES, {
  /* Montenegrinisch: Serbisch plus ś → с́ und ź → з́ (c mit kombinierendem Akut U+0301) */
  cnr: { group:"", label:"Montenegrinisch", map: Object.assign({}, SCHEMES.bsc.map, {
    "ś":"с\u0301", "ź":"з\u0301" }) },
  /* Kirchenslawisch (Altkirchenslawisch), Frühkyrillisch in wissenschaftlicher Umschrift */
  cu: { group:"", label:"Altkirchenslawisch (Kirchenslawisch)", map: mk({
    g:"г",h:"х",x:"х",ch:"х",i:"и","ï":"і","i:":"і",y:"ы",u:"ѹ","ü":"ѵ",c:"ц",
    "č":"ч","š":"ш","ž":"ж",zh:"ж","št":"щ",sht:"щ",sh:"ш",dz:"ѕ",
    "ě":"ѣ","ę":"ѧ","ǫ":"ѫ","ję":"ѩ","jǫ":"ѭ",ja:"ꙗ",je:"ѥ",ju:"ю",
    "ŭ":"ъ","ĭ":"ь","'":"ь",'"':"ъ","ō":"ѡ",w:"ѡ","θ":"ѳ",th:"ѳ",ks:"ѯ",ps:"ѱ" }) },
  rue: { group:"", label:"Rusinisch (Karpatorusinisch)", map: Object.assign({}, SCHEMES.uk.map, {
    "y:":"ы","ŷ":"ы",yo:"ё",jo:"ё",eh:"э",'"':"ъ" }) },
  rsk: { group:"", label:"Rusinisch (Pannonisch)", map: Object.assign({}, SCHEMES.uk.map, { i:"и" }) },
  lez: { group:"", label:"Lesgisch", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",kj:"кь",xq:"хъ",xj:"хь",x:"х",
    "ü":"уь",ue:"уь",y:"ы",j:"й" }) },
  dar: { group:"", label:"Darginisch (Dargwa)", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",kj:"кь",xq:"хъ",xj:"хь",x:"х",y:"ы",j:"й" }) },
  lbe: { group:"", label:"Lakisch", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",kj:"кь",xq:"хъ",xj:"хь",x:"х",y:"ы",j:"й" }) },
  /* Agulisch, Rutulisch, Tabasaranisch: lesgische Sprachen mit Digraphen für Ejektive, Pharyngale und Uvulare */
  agx: { group:"", label:"Agulisch", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",kj:"кь",xq:"хъ",xj:"хь",x:"х",dj:"дж",
    "ü":"уь",ue:"уь",y:"ы",j:"й" }) },
  rut: { group:"", label:"Rutulisch", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",kj:"кь",xq:"хъ",xj:"хь",x:"х",dj:"дж",dz:"дз",
    "ü":"уь",ue:"уь",y:"ы",j:"й" }) },
  tab: { group:"", label:"Tabasaranisch", map: cyrj({
    c:"ц","|":"ӏ",gh:"гъ",h:"гь",q:"къ",xq:"хъ",xj:"хь",x:"х","ä":"аь",ae:"аь",y:"ы",j:"й" }) },
  /* Nogaisch: russisches Alphabet plus Гъ Къ Нъ Аь Оь Уь */
  nog: { group:"", label:"Nogaisch", map: cyrj({
    c:"ц",gh:"гъ",q:"къ",ng:"нъ","ñ":"нъ",ae:"аь","ä":"аь",oe:"оь","ö":"оь",ue:"уь","ü":"уь",
    x:"х",y:"ы",j:"й" }) },
  /* Krimtatarisch (Kyrillisch 1938 bis 1990er): russisches Alphabet plus Гъ Къ Нъ Дж */
  crh: { group:"", label:"Krimtatarisch (Kyrillisch)", map: cyrj({
    c:"ц",gh:"гъ","ğ":"гъ",q:"къ",ng:"нъ","ñ":"нъ",dj:"дж","ç":"ч","ş":"ш","ı":"ы",x:"х",y:"ы",j:"й" }) },
  /* Schorisch: russisches Alphabet plus Ғ Қ Ң Ӧ Ӱ */
  cjs: { group:"", label:"Schorisch", map: cyrj({
    c:"ц",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",x:"х",y:"ы",j:"й" }) },
  inh: { group:"", label:"Inguschisch", map: Object.assign({}, SCHEMES.ce.map) },
  abq: { group:"", label:"Abasinisch (Abasa)", map: cyrj({
    c:"ц","|":"ӏ",w:"в",x:"х",dz:"дз",dzh:"дж",y:"ы",j:"й",'"':"ъ","'":"ь" }) },
  krc: { group:"", label:"Karatschai-Balkarisch", map: cyrj({
    c:"ц",gh:"гъ",q:"къ",dj:"дж","ö":"ё",x:"х",y:"ы",j:"й" }) },
  kum: { group:"", label:"Kumykisch", map: cyrj({
    c:"ц",gh:"гъ",h:"гь",q:"къ",oe:"оь","ö":"оь",ue:"уь","ü":"уь",x:"х",y:"ы",j:"й" }) },
  dng: { group:"", label:"Dunganisch", map: cyrj({
    c:"ц","ä":"ә","ə":"ә",ae:"ә",dj:"җ","ñ":"ң",ng:"ң",w:"ў","ŭ":"ў","ü":"ү",ue:"ү",x:"х",y:"ы",j:"й" }) },
  evn: { group:"", label:"Ewenkisch", map: cyrj({
    c:"ц",ng:"ӈ","ñ":"ӈ",x:"х",y:"ы",j:"й",
    e:"э",ja:"я",je:"е",ju:"ю",jo:"ё",
    aa:"а\u0304",ee:"э\u0304",ii:"и\u0304",oo:"о\u0304",uu:"у\u0304",yy:"ы\u0304",
    yaa:"я\u0304",jaa:"я\u0304",yee:"е\u0304",jee:"е\u0304",
    yuu:"ю\u0304",juu:"ю\u0304",yoo:"ё\u0304",joo:"ё\u0304" }) },
  mrj: { group:"", label:"Mari (Bergmari)", map: cyrj({
    ae:"ӓ","ä":"ӓ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ","ÿ":"ӹ","y:":"ӹ",y:"ы",j:"й" }) },
  myv: { group:"", label:"Ersja (Mordwinisch)", map: Object.assign({}, SCHEMES.ru.map) },
  mdf: { group:"", label:"Mokscha (Mordwinisch)", map: Object.assign({}, SCHEMES.ru.map) },
  ckt: { group:"", label:"Tschuktschisch", map: cyr({
    c:"ц",q:"ӄ",ng:"ӈ","ñ":"ӈ",lh:"ԓ","ḷ":"ԓ","`":"\u02BC",x:"х",y:"ы",j:"й" }) },
  kmr: { group:"", label:"Kurdisch (Kyrillisch)", map: mk({
    "g":"\u0433", "g'":"\u0433'", "\u1E8D":"\u0433'", "\u00EA":"\u0435", "ee":"\u0435", "e":"\u04D9",
    "e'":"\u04D9'", "ae":"\u04D9", "\u00E4":"\u04D9", "\u0259":"\u04D9", "j":"\u0436", "\u00EE":"\u0438",
    "ii":"\u0438", "y":"\u0439", "k'":"\u043A'", "l'":"\u043B'", "ll":"\u043B'", "\u0142":"\u043B'",
    "u":"\u04E7", "\u00F6":"\u04E7", "oe":"\u04E7", "p'":"\u043F'", "r'":"\u0440'", "rr":"\u0440'",
    "t'":"\u0442'", "\u00FB":"\u0443", "uu":"\u0443", "x":"\u0445", "h":"\u04BB", "h'":"\u04BB'",
    "\u1E27":"\u04BB'", "\u00E7":"\u0447", "ch":"\u0447", "\u00E7'":"\u0447'", "ch'":"\u0447'",
    "\u015F":"\u0448", "sh":"\u0448", "c":"\u0449", "shch":"\u0449", "sch":"\u0449", "i":"\u044C",
    "eh":"\u044D", "q":"\u051B", "w":"\u051D", "ts":"\u0446", "zh":"\u0436", "ya_":"\u044F", "yo_":"\u0451",
    "yu_":"\u044E" }) },
  mol: { group:"", label:"Moldauisch (Kyrillisch, rumänische Eingabe)", type:"moldova", map: {
    a:"а","ă":"э","â":"ы","î":"ы",b:"б",c:"к",ce:"че",ci:"чи",d:"д",e:"е",f:"ф",g:"г",ge:"ӂе",gi:"ӂи",
    che:"ке",chi:"ки",ghe:"ге",ghi:"ги",h:"х",i:"и",j:"ж",k:"к",l:"л",m:"м",n:"н",o:"о",p:"п",q:"к",r:"р",s:"с","ș":"ш",t:"т",
    "ț":"ц",u:"у",v:"в",w:"в",x:"кс",y:"и",z:"з",ea:"я",iu:"ю" } }
});
const MOL_MAP = { a:"а","ă":"э","â":"ы","î":"ы",b:"б",c:"к",d:"д",e:"е",f:"ф",g:"г",h:"х",i:"и",j:"ж",k:"к",
  l:"л",m:"м",n:"н",o:"о",p:"п",q:"к",r:"р",s:"с","ș":"ш",t:"т","ț":"ц",u:"у",v:"в",w:"в",x:"кс",y:"и",z:"з" };
function convertMoldovan(text) {
  const word = (w) => {
    let s = w.toLowerCase().replace(/ş/g, "ș").replace(/ţ/g, "ț");
    s = s.replace(/ch(?=[ei])/g, "к").replace(/gh(?=[ei])/g, "г");
    s = s.replace(/c(?=[ei])/g, "ч").replace(/g(?=[ei])/g, "ӂ");
    s = s.replace(/([âî])i(?=n[aăeiou])/g, "$1");
    s = s.replace(/(?<![aăâeîiou])ea/g, "я");
    s = s.replace(/^iu/, "ю");
    s = s.replace(/ia$/, "ия").replace(/ia/g, "я");
    s = s.replace(/ie$/, "ие").replace(/^ie/, "е").replace(/(?<=[aăâeîou])ie/g, "е").replace(/ie/g, "ье");
    s = s.replace(/ii$/, "ий");
    s = s.replace(/(?<=[aăâeîouаэыуоеюя])i(?=[aăâeîou])/g, "й");
    s = s.replace(/(?<=[aăâeîouаэыуоеюя])i$/, "й");
    const vowels = (s.match(/[aăâeîiouаэыиоуеюя]/g) || []).length;
    s = s.replace(/(?<=[^aăâeîiouаэыиоуеюя])i$/, vowels > 1 ? "ь" : "и");
    s = Array.from(s).map(c => MOL_MAP[c] !== undefined ? MOL_MAP[c] : c).join("");
    if (w.length > 1 && w === w.toUpperCase()) return s.toUpperCase();
    if (w[0] !== w[0].toLowerCase()) return s[0].toUpperCase() + s.slice(1);
    return s;
  };
  return text.normalize("NFC").replace(/\p{Script=Latin}+|\\/gu, (m) => (m === "\\" ? "" : word(m)));
}


