const CORE = {a:"а",b:"б",v:"в",d:"д",e:"е",z:"з",k:"к",l:"л",m:"м",n:"н",
              o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",f:"ф"};
const mk = (extra) => Object.assign({}, CORE, extra);

const CYR = mk({
  g:"г",h:"х",i:"и",j:"й",y:"ы",x:"х",
  zh:"ж",kh:"х",ts:"ц",ch:"ч",sh:"ш",shch:"щ",sch:"щ",
  yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь",'"':"ъ",
  ye:"е",je:"е" });
const cyr = (extra) => Object.assign({}, CYR, extra);

/* Eingaben q, w, x, y fuer bsc und mk (bsc.md B1, makedonisch.md K5). Nur ASCII, Zeichen als Codepoints. */
const SLAV_QWXY = {
  qu: "\u043a\u0432", q: "\u043a\u0432", w: "\u0432", x: "\u043a\u0441",
  y: "\u0438", ya: "\u0458\u0430", ye: "\u0458\u0435", yi: "\u0458\u0438", yo: "\u0458\u043e", yu: "\u0458\u0443"
};

/* Das Feld "group" wird unten durch REGIONS überschrieben. */
const SCHEMES = {
  ru: { group:"", label:"Russisch", map: mk({
    c:"ц",g:"г",h:"х",i:"и",j:"й",y:"ы",x:"кс",w:"\u0432",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",shch:"щ",yy:"\u044b\u0439",
    yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь",'"':"ъ",
    ye:"е",je:"е",yje:"ые",yye:"ые" })},

  be: { group:"", label:"Belarussisch", map: mk({
    c:"ц",h:"г",g:"ґ",i:"і",j:"й",y:"ы",w:"ў","ŭ":"ў",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",dz:"дз",dzh:"дж",
    yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь","''":"’",
    ie:"е",ye:"е",je:"е",yje:"ые",yye:"ые",
    ia:"я",io:"ё",iu:"ю" })},

  uk: { group:"", label:"Ukrainisch", map: mk({
    c:"ц",h:"г",g:"ґ",i:"і",y:"и",j:"й",x:"кс",w:"\u0432",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",shch:"щ",
    yy:"\u0438\u0439",yya:"\u0438\u044f",yyu:"\u0438\u044e",yye:"\u0438\u0454",yyi:"\u0438\u0457",
    ye:"є",ie:"є",yi:"ї",ji:"ї",yu:"ю",ya:"я",ju:"ю",ja:"я",ia:"\u044f",iu:"\u044e","'":"ь","''":"’" })},

  bg: { group:"", label:"Bulgarisch", map: mk({
    c:"ц",g:"г",h:"х",i:"и",j:"й",y:"ъ",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",sht:"щ",shch:"щ",
    yu:"ю",ya:"я",ju:"ю",ja:"я","'":"ь" })},

  bsc: { group:"", label:"Bosnisch, Serbisch, Kroatisch", map: mk(Object.assign({
    g:"г",h:"х",i:"и",j:"ј",c:"ц","č":"ч","ć":"ћ","š":"ш","ž":"ж","đ":"ђ",
    ch:"ч",sh:"ш",zh:"ж",dj:"ђ","dž":"џ",dzh:"џ",lj:"љ",nj:"њ" },
    SLAV_QWXY, { tj: "\u045b", cj: "\u045b" })) },

  mk: { group:"", label:"Makedonisch", map: mk({
    g:"г",h:"х",i:"и",j:"ј",c:"ц","č":"ч","š":"ш","ž":"ж",
    ch:"ч",sh:"ш",zh:"ж",gj:"ѓ",kj:"ќ",dz:"ѕ","dž":"џ",dzh:"џ",lj:"љ",nj:"њ" })},

  uz: { group:"", label:"Usbekisch (Kyrillisch)", map: mk({
    g:"г",h:"ҳ",x:"х",i:"и",j:"ж",y:"й",q:"қ",
    sh:"ш",ch:"ч",ts:"ц","o'":"ў","g'":"ғ",
    yo:"ё",yu:"ю",ya:"я",ye:"е",eh:"э","'":"ъ" })},

  ky: { group:"", label:"Kirgisisch", map: cyr({
    ng:"ң","ñ":"ң","ö":"ө",oe:"ө","ü":"ү",ue:"ү" })},

  tg: { group:"", label:"Tadschikisch", map: cyr({
    gh:"ғ",q:"қ",h:"ҳ",j:"ҷ",y:"й",
    jo:"ҷо",ju:"ҷу",ja:"ҷа",je:"ҷе",
    "ī":"ӣ","ū":"ӯ","i:":"ӣ","u:":"ӯ","'":"ъ" })},

  mn: { group:"", label:"Mongolisch", map: cyr({
    e:"э","ö":"ө",oe:"ө","ü":"ү",ue:"ү" })},

  tt: { group:"", label:"Tatarisch", map: cyr({
    h:"һ","ä":"ә",ae:"ә","ö":"ө",oe:"ө","ü":"ү",ue:"ү",
    ng:"ң","ñ":"ң",dj:"җ","ı":"ы","ç":"ч","ş":"ш" })}
};

