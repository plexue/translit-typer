const CORE = {a:"а",b:"б",v:"в",d:"д",e:"е",z:"з",k:"к",l:"л",m:"м",n:"н",
              o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",f:"ф"};
const mk = (extra) => Object.assign({}, CORE, extra);

const CYR = mk({
  g:"г",h:"х",i:"и",j:"й",y:"ы",x:"х",
  zh:"ж",kh:"х",ts:"ц",ch:"ч",sh:"ш",shch:"щ",sch:"щ",
  yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь",'"':"ъ",
  ye:"е",je:"е" });
const cyr = (extra) => Object.assign({}, CYR, extra);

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

  sr: { group:"", label:"Serbisch", map: mk({
    g:"г",h:"х",i:"и",j:"ј",c:"ц","č":"ч","ć":"ћ","š":"ш","ž":"ж","đ":"ђ",
    ch:"ч",sh:"ш",zh:"ж",dj:"ђ","dž":"џ",dzh:"џ",lj:"љ",nj:"њ" })},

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

/* Neugriechisch; aus 00-cyrillic-basis.js ausgelagert, Inhalt unverändert. */
Object.assign(SCHEMES, {
  el: { group:"", label:"Neugriechisch", finalSigma:true, map: {
    a:"α",b:"β",v:"β",g:"γ",d:"δ",e:"ε",z:"ζ","ē":"η","e:":"η",ee:"η",th:"θ",i:"ι",k:"κ",
    l:"λ",m:"μ",n:"ν",x:"ξ",ks:"ξ",o:"ο",p:"π",r:"ρ",s:"σ",t:"τ",y:"υ",u:"ου",ou:"ου",au:"αυ",eu:"ευ","ēu":"ηυ","e:u":"ηυ",eeu:"ηυ",
    f:"φ",ph:"φ",ch:"χ",ps:"ψ",w:"ω",
    "a'":"ά","e'":"έ","ē'":"ή","e:'":"ή","ee'":"ή","i'":"ί","o'":"ό","y'":"ύ","u'":"ού","ou'":"ού","au'":"αύ","eu'":"εύ","ēu'":"ηύ","e:u'":"ηύ","eeu'":"ηύ","w'":"ώ",
    "i:":"ϊ","y:":"ϋ","i:'":"ΐ","y:'":"ΰ" }}
});

/* Georgisch und Armenisch; aus 00-cyrillic-basis.js ausgelagert, Inhalt unverändert. */
Object.assign(SCHEMES, {
  ka: { group:"", label:"Georgisch (Mchedruli)", noCase:true,
    upper:{ t:"ტ", k:"კ", p:"პ", ts:"წ", ch:"ჭ" }, map: {
    a:"ა",b:"ბ",g:"გ",d:"დ",e:"ე",v:"ვ",z:"ზ",t:"თ",i:"ი",l:"ლ",m:"მ",n:"ნ",
    o:"ო",r:"რ",s:"ს",u:"უ",p:"ფ",k:"ქ",q:"ყ",j:"ჯ",h:"ჰ",
    w:"ვ",x:"ხ",
    zh:"ჟ",gh:"ღ",sh:"შ",ch:"ჩ",ts:"ც",dz:"ძ",kh:"ხ",
    "t'":"ტ","k'":"კ","p'":"პ","ts'":"წ","ch'":"ჭ" }},

  hy: { group:"", label:"Armenisch (phonetisch)", map: {
    a:"ա",b:"բ",g:"գ",d:"դ",e:"ե",z:"զ",i:"ի",l:"լ",m:"մ",n:"ն",
    o:"ո",p:"պ",j:"ջ",r:"ր",s:"ս",v:"վ",t:"տ",u:"ու",k:"կ",f:"ֆ",
    h:"հ",y:"յ",w:"ւ",q:"ք",c:"ց",x:"խ",
    th:"թ",ph:"փ",kh:"խ",gh:"ղ",zh:"ժ",sh:"շ",ch:"չ",tch:"ճ",
    ts:"ծ",dz:"ձ",rr:"ռ",oh:"օ",eh:"է","e'":"ը","ə":"ը",ew:"և",
    "\u00f6":"\u0575\u0578","\u00fc":"\u0575\u0578\u0582" }}
});

/* ---------- Indische Schriften (Abugida-Engine) ---------- */
const NUKTA_DEV = "\u093C";
const nk = (c) => c + NUKTA_DEV;
const HI_CONS = {
  k:"क",kh:"ख",g:"ग",gh:"घ","~N":"ङ",
  ch:"च",c:"च",chh:"छ",Ch:"छ",j:"ज",jh:"झ","~n":"ञ",
  T:"ट",Th:"ठ",D:"ड",Dh:"ढ",N:"ण",
  t:"त",th:"थ",d:"द",dh:"ध",n:"न",
  p:"प",ph:"फ",b:"ब",bh:"भ",m:"म",
  y:"य",r:"र",l:"ल",v:"व",w:"व",sh:"श",Sh:"ष",s:"स",h:"ह",L:"ळ",
  x:"क्ष",GY:"ज्ञ",
  q:nk("क"),K:nk("ख"),G:nk("ग"),z:nk("ज"),f:nk("फ"),".D":nk("ड"),".Dh":nk("ढ")
};
const HI_VOW = {
  a:["अ",""], aa:["आ","ा"], A:["आ","ा"],
  i:["इ","ि"], ii:["ई","ी"], I:["ई","ी"], ee:["ई","ी"],
  u:["उ","ु"], uu:["ऊ","ू"], U:["ऊ","ू"], oo:["ऊ","ू"],
  e:["ए","े"], ai:["ऐ","ै"], o:["ओ","ो"], au:["औ","ौ"],
  Ri:["ऋ","ृ"], RRi:["ऋ","ृ"]
};
const SOUTH_VOW = Object.assign({}, HI_VOW, {
  e:["\u090E","\u0946"], ee:["\u090F","\u0947"], o:["\u0912","\u094A"], oo:["\u0913","\u094B"]
});
const HI_SIGNS = { ".n":"ं", ".N":"ँ", M:"ं", H:"ः" };
const HI_PUNCT = { "|":"।", "||":"॥" };
const HI_START = { M:"म", H:"ह" };
const NUKTA_PLAIN = { q:"क", K:"ख", G:"ग", z:"ज", f:"फ", ".D":"ड", ".Dh":"ढ" };

const shiftCh = (c, off) => {
  const n = c.charCodeAt(0);
  return (n >= 0x0901 && n <= 0x0963) ? String.fromCharCode(n + off) : c;
};
const shiftStr = (s, off) => [...s].map(c => shiftCh(c, off)).join("");

function buildIndic(o) {
  const native = !!o.native, off = o.off || 0;
  const sh = native ? (s => s) : (s => shiftStr(s, off));
  const base = Object.assign({}, o.baseCons || HI_CONS, o.cons || {});
  (o.consRemove || []).forEach(k => delete base[k]);
  const C = {};
  for (const k in base) C[k] = sh(base[k]);
  Object.assign(C, o.extra || {});

  const vowSrc = o.vow || HI_VOW, V = {};
  for (const k in vowSrc) {
    if ((o.vowRemove || []).includes(k)) continue;
    V[k] = [sh(vowSrc[k][0]), sh(vowSrc[k][1])];
  }
  const S = {}, signSrc = o.signs || HI_SIGNS;
  for (const k in signSrc) S[k] = sh(signSrc[k]);
  const ST = {}, stSrc = o.startAlt || HI_START;
  for (const k in stSrc) ST[k] = sh(stSrc[k]);
  const CA = {};
  for (const k in (o.conjAlt || {})) CA[k] = sh(o.conjAlt[k]);

  const P = o.punct || HI_PUNCT;
  const virama = native ? o.virama : String.fromCharCode(0x094D + off);
  const lo = native ? o.lo : 0x0900 + off;
  const indep = Object.fromEntries(Object.entries(V).map(([k, v]) => [k, v[0]]));

  return {
    group:o.group, label:o.label, type:"abugida",
    cons:C, vow:V, signs:S, punct:P, startAlt:ST, conjAlt:CA, virama,
    addak:o.addak || null, tippi:o.tippi || null,
    range:[lo, lo + 0x7F], finalVirama:!!o.finalVirama, dig:(o.dig != null ? o.dig : lo + 0x66),
    map: Object.assign({}, C, indep, S, P, { "^": virama })
  };
}

const TA_CONS = {
  k:"க",kh:"க",g:"க",gh:"க",ng:"ங","~N":"ங",
  c:"ச",ch:"ச",chh:"ச",Ch:"ச",j:"ஜ",jh:"ஜ","~n":"ஞ",
  T:"ட",Th:"ட",D:"ட",Dh:"ட",N:"ண",
  t:"த",th:"த",d:"த",dh:"த",n:"ந",n2:"ன",
  p:"ப",ph:"ப",b:"ப",bh:"ப",m:"ம",
  y:"ய",r:"ர",R:"ற",l:"ல",L:"ள",zh:"ழ",v:"வ",w:"வ",
  sh:"ஶ",Sh:"ஷ",s:"ஸ",h:"ஹ",x:"க்ஷ",GY:"ஜ்ஞ",f:"ஃப",q:"க",z:"ஜ"
};
const TA_VOW = {
  a:["அ",""], aa:["ஆ","ா"], A:["ஆ","ா"],
  i:["இ","ி"], ii:["ஈ","ீ"], I:["ஈ","ீ"],
  u:["உ","ு"], uu:["ஊ","ூ"], U:["ஊ","ூ"],
  e:["எ","ெ"], ee:["ஏ","ே"], ai:["ஐ","ை"],
  o:["ஒ","ொ"], oo:["ஓ","ோ"], au:["ஔ","ௌ"]
};

Object.assign(SCHEMES, {
  hi: buildIndic({ group:"", label:"Hindi (Devanagari)", off:0 }),
  bn: buildIndic({ group:"", label:"Bengalisch", off:0x80,
        cons:{ v:"ब", w:"ब", L:"ल", y:nk("य"), Y:"य" },
        conjAlt:{ y:"य" }, extra:{ ".t":"\u09CE" } }),
  pa: buildIndic({ group:"", label:"Punjabi (Gurmukhi)", off:0x100,
        cons:{ Sh:"श", x:"क्श", ".D":"\u0A5C" }, vowRemove:["Ri","RRi"],
        addak:"\u0A71", tippi:"\u0A70" }),
  gu: buildIndic({ group:"", label:"Gujarati", off:0x180 }),
  or: buildIndic({ group:"", label:"Odia", off:0x200,
        cons:{ v:"ब", Y:"\u0B5F" }, conjAlt:{ y:"\u0B5F" }, extra:{ w:"\u0B71" } }),
  ta: buildIndic({ group:"", label:"Tamil", native:true, baseCons:TA_CONS, vow:TA_VOW,
        signs:{ H:"ஃ" }, startAlt:{ H:"ஹ" }, punct:{}, virama:"\u0BCD", lo:0x0B80, finalVirama:true }),
  te: buildIndic({ group:"", label:"Telugu", off:0x300, vow:SOUTH_VOW, cons:NUKTA_PLAIN,
        extra:{ R:"ఱ" }, punct:{}, finalVirama:true }),
  kn: buildIndic({ group:"", label:"Kannada", off:0x380, vow:SOUTH_VOW, cons:NUKTA_PLAIN,
        extra:{ R:"ಱ" }, punct:{}, finalVirama:true }),
  ml: buildIndic({ group:"", label:"Malayalam", off:0x400, vow:SOUTH_VOW, cons:NUKTA_PLAIN,
        extra:{ zh:"ഴ", R:"റ" }, punct:{}, finalVirama:true })
});

/* ---------- Vietnamesisch (Telex) ---------- */
const TONES = { s:"\u0301", f:"\u0300", r:"\u0309", x:"\u0303", j:"\u0323" };
SCHEMES.vi = { group:"", label:"Vietnamesisch (Telex)", type:"telex", map:{
  aa:"â", aw:"ă", ee:"ê", oo:"ô", ow:"ơ", uw:"ư", w:"ư", uow:"ươ", dd:"đ",
  s:"\u25CC\u0301 (sắc)", f:"\u25CC\u0300 (huyền)", r:"\u25CC\u0309 (hỏi)",
  x:"\u25CC\u0303 (ngã)", j:"\u25CC\u0323 (nặng)", z:"Ton löschen" }};

/* ---------- Thai / Laotisch (Rota) ---------- */
const ROTA_TH = {
  "`":["่","้","๊","๋"], q:["ช","ฉ","ฌ"], w:["ว","ะ"], e:["เ","แ"],
  r:["ร","ฤ","ฤๅ","ๅ","ฦ"], t:["ต","ฏ"], y:["ย","ญ"], u:["ุ","ู"], i:["ิ","ี"],
  o:["อ","โ","°"], p:["ป"], "[":["พ","ผ","ภ"], "|":["ํ","ฺ","๎"],
  a:["ั","า","ะ"], s:["ส","ศ","ซ","ษ"], d:["ด","ฎ"], f:["ฟ","ฝ"], g:["ก","์"],
  h:["ห","ฮ"], j:["จ"], k:["ค","ข","ฆ","ฃ","ฅ"], l:["ล","ฬ"], ";":["ฯ","๚","๏","๛"],
  z:["ท","ธ","ถ","ฐ","ฒ","ฑ"], x:["็","ๆ"], c:["ไ","ใ"], v:["ึ","ื"],
  b:["บ","฿"], n:["น","ณ"], m:["ม","ำ"]
};
const ROTA_LO = {
  "`":["\u0EC8","\u0EC9","\u0ECA","\u0ECB"], q:["ຊ","ສ"], w:["ວ","ະ"], e:["ເ","ແ"],
  r:["ຣ"], t:["ຕ"], y:["ຍ","ຢ","ຽ"], u:["ຸ","ູ"], i:["ິ","ີ"], o:["ອ","ໂ"], p:["ປ"],
  "[":["ພ","ຜ"], "|":["ໍ","໌"], a:["ັ","າ","ະ"], s:["ສ","ຊ"], d:["ດ"], f:["ຟ","ຝ"],
  g:["ກ","໌"], h:["ຫ","ຮ"], j:["ຈ"], k:["ຄ","ຂ"], l:["ລ","ຼ"], ";":["ຯ"],
  z:["ທ","ຖ"], x:["ົ","ໆ"], c:["ໄ","ໃ"], v:["ຶ","ື"], b:["ບ"], n:["ນ"], m:["ມ","ຳ"]
};
const rotaMap = (rota, ng) => {
  const m = {};
  for (const [k, v] of Object.entries(rota)) m[k] = v.join(" › ");
  m.ng = ng;
  m["\\"] = "Trenner (keine Rota)";
  return m;
};
Object.assign(SCHEMES, {
  th: { group:"", label:"Thai (Rota, QWERTY Farang)", type:"rota", zwsp:true,
        rota:ROTA_TH, dig:0x0E50, ng:"ง", map:rotaMap(ROTA_TH, "ง") },
  lo: { group:"", label:"Laotisch (Rota)", type:"rota",
        rota:ROTA_LO, dig:0x0ED0, ng:"ງ", map:rotaMap(ROTA_LO, "ງ") }
});

function convertRota(text, s) {
  const toks = [];
  let run = 0;
  for (const c of text) {
    const lc = c.toLowerCase();
    if (c === " " && s.zwsp) {
      if (run === 0) toks.push({ key:null, str:"\u200B" });
      else if (run === 1) toks[toks.length - 1].str = " ";
      else toks.push({ key:null, str:" " });
      run++; continue;
    }
    run = 0;
    if (c === "\\") { toks.push({ key:null, str:"" }); continue; }
    const last = toks[toks.length - 1];
    if (lc === "g" && last && last.key === "n" && last.idx === 0) {
      toks[toks.length - 1] = { key:"ng", seq:[s.ng], idx:0, str:s.ng };
      continue;
    }
    if (s.rota[lc]) {
      if (last && last.key === lc) {
        last.idx = (last.idx + 1) % last.seq.length;
        last.str = last.seq[last.idx];
      } else {
        toks.push({ key:lc, seq:s.rota[lc], idx:0, str:s.rota[lc][0] });
      }
      continue;
    }
    if (s.dig != null && c >= "0" && c <= "9") { toks.push({ key:null, str:String.fromCodePoint(s.dig + (c.charCodeAt(0) - 48)) }); continue; }
    toks.push({ key:null, str:c });
  }
  return toks.map(t => t.str).join("");
}


/* ---------- Weitere kyrillische Sprachen ---------- */
const jx = (l) => ({ je:l+"е", ja:l+"а", ju:l+"у", jo:l+"о" });
const cyrj = (extra) => cyr(Object.assign({}, jx("й"), extra));
const cyrx = (l, extra) => cyr(Object.assign({}, jx(l), extra));
Object.assign(SCHEMES, {
  ab: { group:"", label:"Abchasisch", map: cyrx("џ", {
    c:"ц",w:"ә",ae:"ә","ä":"ә",gh:"ӷ",dz:"ӡ",j:"џ",q:"қ",
    "k:":"ҟ","t:":"ҭ","ts:":"ҵ","ch:":"ҷ","p:":"ԥ","o:":"ҩ","ç":"ҽ","ç:":"ҿ",
    h:"ҳ",x:"х",y:"ы",ya:"ыа",yu:"ыу",yo:"ыо",ye:"ые" })},
  ady: { group:"", label:"Adygeisch", map: cyrj({
    c:"ц","|":"ӏ",q:"къ",x:"х",e:"э",ye:"е",y:"ы",j:"й","'":"ъ","`":"ь" })},
  ce: { group:"", label:"Tschetschenisch", map: cyrj({
    c:"ц","|":"ӏ",q:"къ",qh:"кх",xh:"хь",x:"х",
    ae:"аь","ä":"аь",oe:"оь","ö":"оь",ue:"уь","ü":"уь",
    yae:"яь","yä":"яь",yue:"юь","yü":"юь",y:"ы",j:"й" })},
  os: { group:"", label:"Ossetisch", map: cyrj({
    ae:"ӕ","æ":"ӕ","ä":"ӕ",c:"ц",q:"къ",x:"х",y:"ы",j:"й","'":"ъ" })},
  av: { group:"", label:"Awarisch", map: cyrj({ c:"ц","|":"ӏ",q:"къ",x:"х",y:"ы",j:"й" })},
  kbd: { group:"", label:"Kabardinisch", map: cyrj({ c:"ц","|":"ӏ",q:"къ",x:"х",y:"ы",j:"й" })},
  az: { group:"", label:"Aserbaidschanisch (Kyrillisch)", map: mk({
    g:"ҝ",q:"г",gh:"ғ","ğ":"ғ",h:"һ",x:"х",kh:"х",i:"и","ı":"ы","i:":"ы",
    j:"ж",zh:"ж",y:"ј",c:"ҹ",ch:"ч","ç":"ч",sh:"ш","ş":"ш",
    ae:"ә","ä":"ә","ə":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү" })},
  ba: { group:"", label:"Baschkirisch", map: cyrj({
    ae:"ә","ä":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү",gh:"ғ",q:"ҡ",
    ng:"ң","ñ":"ң",dh:"ҙ",th:"ҫ",h:"һ",y:"ы","ı":"ы",j:"й" })},
  cv: { group:"", label:"Tschuwaschisch", map: cyrj({
    aa:"ӑ","ă":"ӑ","ä":"ӑ",ee:"ӗ","ĕ":"ӗ","ë":"ӗ",
    sj:"ҫ","ç":"ҫ",ue:"ӳ","ü":"ӳ",y:"ы",j:"й" })},
  xal: { group:"", label:"Kalmückisch", map: cyrj({
    ae:"ә","ä":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү",ng:"ң","ñ":"ң",
    h:"һ",dj:"җ",y:"ы",j:"й" })},
  kv: { group:"", label:"Komi", map: cyrj({ oe:"ӧ","ö":"ӧ","ï":"і","i:":"і",y:"ы",j:"й" })},
  udm: { group:"", label:"Udmurtisch", map: cyrj({
    oe:"ӧ","ö":"ӧ","ï":"ӥ","i:":"ӥ",dzh:"ӝ",dz:"ӟ",dch:"ӵ",y:"ы",j:"й" })},
  mhr: { group:"", label:"Mari (Wiesenmari)", map: cyrj({
    ae:"ӓ","ä":"ӓ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",ng:"ҥ","ñ":"ҥ",y:"ы",j:"й" })},
  sah: { group:"", label:"Jakutisch (Sacha)", map: cyrj({
    e:"э",ye:"е",gh:"ҕ",ng:"ҥ","ñ":"ҥ",oe:"ө","ö":"ө",ue:"ү","ü":"ү",
    h:"һ","ı":"ы",y:"ы",j:"й" })},
  bua: { group:"", label:"Burjatisch", map: cyrj({
    e:"э",ye:"е",oe:"ө","ö":"ө",ue:"ү","ü":"ү",h:"һ",y:"ы",j:"й" })},
  tyv: { group:"", label:"Tuwinisch", map: cyrj({
    e:"э",ye:"е",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",ue:"ү","ü":"ү",y:"ы",j:"й" })},
  alt: { group:"", label:"Altaisch", map: cyrx("ј", {
    j:"ј","ĭ":"й",ng:"ҥ","ñ":"ҥ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",y:"ы" })},
  kjh: { group:"", label:"Chakassisch", map: cyrj({
    gh:"ғ","ç":"ӌ",ng:"ӈ","ñ":"ӈ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",
    "ï":"і","i:":"і",y:"ы",j:"й" })},
  kk: { group:"", label:"Kasachisch", map: cyrj({
    ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    "ū":"ұ","u:":"ұ",ue:"ү","ü":"ү",h:"һ",i:"і","i:":"и","ï":"и",
    y:"ы","ı":"ы",j:"й" })},
  tk: { group:"", label:"Turkmenisch (Kyrillisch)", map: cyrx("җ", {
    j:"җ","ž":"ж",zh:"ж",ng:"ң","ň":"ң",oe:"ө","ö":"ө",ue:"ү","ü":"ү",
    ae:"ә","ä":"ә",h:"һ",x:"х",y:"ы","ý":"й",
    "ýa":"я","ýu":"ю","ýo":"ё","ýe":"е",ya:"ыа",yu:"ыу",yo:"ыо",ye:"ые","ç":"ч","ş":"ш" })},
  kaa: { group:"", label:"Karakalpakisch (Kyrillisch)", map: cyrx("ж", {
    j:"ж",ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    ue:"ү","ü":"ү",w:"ў",h:"ҳ",x:"х",y:"й","ı":"ы" })},
  ug: { group:"", label:"Uigurisch (Kyrillisch)", map: cyrx("ж", {
    j:"ж",ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    ue:"ү","ü":"ү",h:"һ",x:"х",y:"й","ı":"ы" })}
});

/* ---------- Silbenschriften (Cherokee, Cree, Ojibwe, Inuktitut, Ge'ez) ---------- */
const SYL_DATA = {"chr": {"cons": {"g": {"a": "Ꭶ", "e": "Ꭸ", "i": "Ꭹ", "o": "Ꭺ", "u": "Ꭻ", "v": "Ꭼ"}, "k": {"a": "Ꭷ", "e": "Ꭸ", "i": "Ꭹ", "o": "Ꭺ", "u": "Ꭻ", "v": "Ꭼ"}, "h": {"a": "Ꭽ", "e": "Ꭾ", "i": "Ꭿ", "o": "Ꮀ", "u": "Ꮁ", "v": "Ꮂ"}, "l": {"a": "Ꮃ", "e": "Ꮄ", "i": "Ꮅ", "o": "Ꮆ", "u": "Ꮇ", "v": "Ꮈ"}, "m": {"a": "Ꮉ", "e": "Ꮊ", "i": "Ꮋ", "o": "Ꮌ", "u": "Ꮍ", "v": "Ᏽ"}, "n": {"a": "Ꮎ", "e": "Ꮑ", "i": "Ꮒ", "o": "Ꮓ", "u": "Ꮔ", "v": "Ꮕ"}, "hn": {"a": "Ꮏ"}, "qu": {"a": "Ꮖ", "e": "Ꮗ", "i": "Ꮘ", "o": "Ꮙ", "u": "Ꮚ", "v": "Ꮛ"}, "gw": {"a": "Ꮖ", "e": "Ꮗ", "i": "Ꮘ", "o": "Ꮙ", "u": "Ꮚ", "v": "Ꮛ"}, "kw": {"a": "Ꮖ", "e": "Ꮗ", "i": "Ꮘ", "o": "Ꮙ", "u": "Ꮚ", "v": "Ꮛ"}, "s": {"a": "Ꮜ", "e": "Ꮞ", "i": "Ꮟ", "o": "Ꮠ", "u": "Ꮡ", "v": "Ꮢ"}, "d": {"a": "Ꮣ", "e": "Ꮥ", "i": "Ꮧ", "o": "Ꮩ", "u": "Ꮪ", "v": "Ꮫ"}, "t": {"a": "Ꮤ", "e": "Ꮦ", "i": "Ꮨ", "o": "Ꮩ", "u": "Ꮪ", "v": "Ꮫ"}, "dl": {"a": "Ꮬ", "e": "Ꮮ", "i": "Ꮯ", "o": "Ꮰ", "u": "Ꮱ", "v": "Ꮲ"}, "tl": {"a": "Ꮭ", "e": "Ꮮ", "i": "Ꮯ", "o": "Ꮰ", "u": "Ꮱ", "v": "Ꮲ"}, "ts": {"a": "Ꮳ", "e": "Ꮴ", "i": "Ꮵ", "o": "Ꮶ", "u": "Ꮷ", "v": "Ꮸ"}, "j": {"a": "Ꮳ", "e": "Ꮴ", "i": "Ꮵ", "o": "Ꮶ", "u": "Ꮷ", "v": "Ꮸ"}, "w": {"a": "Ꮹ", "e": "Ꮺ", "i": "Ꮻ", "o": "Ꮼ", "u": "Ꮽ", "v": "Ꮾ"}, "y": {"a": "Ꮿ", "e": "Ᏸ", "i": "Ᏹ", "o": "Ᏺ", "u": "Ᏻ", "v": "Ᏼ"}}, "finals": {"s": "Ꮝ"}, "vowels": {"a": "Ꭰ", "e": "Ꭱ", "i": "Ꭲ", "o": "Ꭳ", "u": "Ꭴ", "v": "Ꭵ"}, "vcanon": {"a": "a", "e": "e", "i": "i", "o": "o", "u": "u", "v": "v"}, "wdot": null}, "cr": {"cons": {"p": {"e": "ᐯ", "i": "ᐱ", "ii": "ᐲ", "o": "ᐳ", "oo": "ᐴ", "a": "ᐸ", "aa": "ᐹ"}, "t": {"e": "ᑌ", "i": "ᑎ", "ii": "ᑏ", "o": "ᑐ", "oo": "ᑑ", "a": "ᑕ", "aa": "ᑖ"}, "k": {"e": "ᑫ", "i": "ᑭ", "ii": "ᑮ", "o": "ᑯ", "oo": "ᑰ", "a": "ᑲ", "aa": "ᑳ"}, "c": {"e": "ᒉ", "i": "ᒋ", "ii": "ᒌ", "o": "ᒍ", "oo": "ᒎ", "a": "ᒐ", "aa": "ᒑ"}, "ch": {"e": "ᒉ", "i": "ᒋ", "ii": "ᒌ", "o": "ᒍ", "oo": "ᒎ", "a": "ᒐ", "aa": "ᒑ"}, "m": {"e": "ᒣ", "i": "ᒥ", "ii": "ᒦ", "o": "ᒧ", "oo": "ᒨ", "a": "ᒪ", "aa": "ᒫ"}, "n": {"e": "ᓀ", "i": "ᓂ", "ii": "ᓃ", "o": "ᓄ", "oo": "ᓅ", "a": "ᓇ", "aa": "ᓈ"}, "s": {"e": "ᓭ", "i": "ᓯ", "ii": "ᓰ", "o": "ᓱ", "oo": "ᓲ", "a": "ᓴ", "aa": "ᓵ"}, "y": {"e": "ᔦ", "i": "ᔨ", "ii": "ᔩ", "o": "ᔪ", "oo": "ᔫ", "a": "ᔭ", "aa": "ᔮ"}, "w": {"e": "ᐍ", "i": "ᐏ", "ii": "ᐑ", "o": "ᐓ", "oo": "ᐕ", "a": "ᐘ", "aa": "ᐚ"}}, "finals": {"p": "ᑊ", "t": "ᐟ", "k": "ᐠ", "c": "ᐨ", "ch": "ᐨ", "m": "ᒼ", "n": "ᐣ", "s": "ᐢ", "y": "ᐩ", "h": "ᐦ", "w": "ᐤ"}, "vowels": {"e": "ᐁ", "i": "ᐃ", "ii": "ᐄ", "o": "ᐅ", "oo": "ᐆ", "a": "ᐊ", "aa": "ᐋ"}, "vcanon": {"aa": "aa", "â": "aa", "ā": "aa", "ii": "ii", "î": "ii", "ī": "ii", "oo": "oo", "ô": "oo", "ō": "oo", "ee": "e", "ê": "e", "ē": "e", "a": "a", "e": "e", "i": "i", "o": "o"}, "wdot": "ᐧ"}, "oj": {"cons": {"p": {"e": "ᐯ", "i": "ᐱ", "ii": "ᐲ", "o": "ᐳ", "oo": "ᐴ", "a": "ᐸ", "aa": "ᐹ"}, "b": {"e": "ᐯ", "i": "ᐱ", "ii": "ᐲ", "o": "ᐳ", "oo": "ᐴ", "a": "ᐸ", "aa": "ᐹ"}, "t": {"e": "ᑌ", "i": "ᑎ", "ii": "ᑏ", "o": "ᑐ", "oo": "ᑑ", "a": "ᑕ", "aa": "ᑖ"}, "d": {"e": "ᑌ", "i": "ᑎ", "ii": "ᑏ", "o": "ᑐ", "oo": "ᑑ", "a": "ᑕ", "aa": "ᑖ"}, "k": {"e": "ᑫ", "i": "ᑭ", "ii": "ᑮ", "o": "ᑯ", "oo": "ᑰ", "a": "ᑲ", "aa": "ᑳ"}, "g": {"e": "ᑫ", "i": "ᑭ", "ii": "ᑮ", "o": "ᑯ", "oo": "ᑰ", "a": "ᑲ", "aa": "ᑳ"}, "ch": {"e": "ᒉ", "i": "ᒋ", "ii": "ᒌ", "o": "ᒍ", "oo": "ᒎ", "a": "ᒐ", "aa": "ᒑ"}, "j": {"e": "ᒉ", "i": "ᒋ", "ii": "ᒌ", "o": "ᒍ", "oo": "ᒎ", "a": "ᒐ", "aa": "ᒑ"}, "m": {"e": "ᒣ", "i": "ᒥ", "ii": "ᒦ", "o": "ᒧ", "oo": "ᒨ", "a": "ᒪ", "aa": "ᒫ"}, "n": {"e": "ᓀ", "i": "ᓂ", "ii": "ᓃ", "o": "ᓄ", "oo": "ᓅ", "a": "ᓇ", "aa": "ᓈ"}, "s": {"e": "ᓭ", "i": "ᓯ", "ii": "ᓰ", "o": "ᓱ", "oo": "ᓲ", "a": "ᓴ", "aa": "ᓵ"}, "z": {"e": "ᓭ", "i": "ᓯ", "ii": "ᓰ", "o": "ᓱ", "oo": "ᓲ", "a": "ᓴ", "aa": "ᓵ"}, "sh": {"e": "ᔐ", "i": "ᔑ", "ii": "ᔒ", "o": "ᔓ", "oo": "ᔔ", "a": "ᔕ", "aa": "ᔖ"}, "zh": {"e": "ᔐ", "i": "ᔑ", "ii": "ᔒ", "o": "ᔓ", "oo": "ᔔ", "a": "ᔕ", "aa": "ᔖ"}, "y": {"e": "ᔦ", "i": "ᔨ", "ii": "ᔩ", "o": "ᔪ", "oo": "ᔫ", "a": "ᔭ", "aa": "ᔮ"}, "w": {"e": "ᐍ", "i": "ᐏ", "ii": "ᐑ", "o": "ᐓ", "oo": "ᐕ", "a": "ᐘ", "aa": "ᐚ"}}, "finals": {"p": "ᑊ", "b": "ᑊ", "t": "ᐟ", "d": "ᐟ", "k": "ᐠ", "g": "ᐠ", "ch": "ᐨ", "j": "ᐨ", "m": "ᒼ", "n": "ᐣ", "s": "ᔅ", "z": "ᔅ", "sh": "ᔥ", "zh": "ᔥ", "w": "ᐤ", "y": "ᐩ", "h": "ᐦ"}, "vowels": {"e": "ᐁ", "i": "ᐃ", "ii": "ᐄ", "o": "ᐅ", "oo": "ᐆ", "a": "ᐊ", "aa": "ᐋ"}, "vcanon": {"aa": "aa", "â": "aa", "ā": "aa", "ii": "ii", "î": "ii", "ī": "ii", "oo": "oo", "ô": "oo", "ō": "oo", "ee": "e", "ê": "e", "ē": "e", "a": "a", "e": "e", "i": "i", "o": "o"}, "wdot": "ᐧ"}, "iu": {"cons": {"p": {"i": "ᐱ", "ii": "ᐲ", "u": "ᐳ", "uu": "ᐴ", "a": "ᐸ", "aa": "ᐹ"}, "t": {"i": "ᑎ", "ii": "ᑏ", "u": "ᑐ", "uu": "ᑑ", "a": "ᑕ", "aa": "ᑖ"}, "k": {"i": "ᑭ", "ii": "ᑮ", "u": "ᑯ", "uu": "ᑰ", "a": "ᑲ", "aa": "ᑳ"}, "g": {"i": "ᒋ", "ii": "ᒌ", "u": "ᒍ", "uu": "ᒎ", "a": "ᒐ", "aa": "ᒑ"}, "m": {"i": "ᒥ", "ii": "ᒦ", "u": "ᒧ", "uu": "ᒨ", "a": "ᒪ", "aa": "ᒫ"}, "n": {"i": "ᓂ", "ii": "ᓃ", "u": "ᓄ", "uu": "ᓅ", "a": "ᓇ", "aa": "ᓈ"}, "s": {"i": "ᓯ", "ii": "ᓰ", "u": "ᓱ", "uu": "ᓲ", "a": "ᓴ", "aa": "ᓵ"}, "l": {"i": "ᓕ", "ii": "ᓖ", "u": "ᓗ", "uu": "ᓘ", "a": "ᓚ", "aa": "ᓛ"}, "j": {"i": "ᔨ", "ii": "ᔩ", "u": "ᔪ", "uu": "ᔫ", "a": "ᔭ", "aa": "ᔮ"}, "v": {"i": "ᕕ", "ii": "ᕖ", "u": "ᕗ", "uu": "ᕘ", "a": "ᕙ", "aa": "ᕚ"}, "r": {"i": "ᕆ", "ii": "ᕇ", "u": "ᕈ", "uu": "ᕉ", "a": "ᕋ", "aa": "ᕌ"}, "q": {"i": "ᕿ", "ii": "ᖀ", "u": "ᖁ", "uu": "ᖂ", "a": "ᖃ", "aa": "ᖄ"}, "ng": {"i": "ᖏ", "ii": "ᖐ", "u": "ᖑ", "uu": "ᖒ", "a": "ᖓ", "aa": "ᖔ"}, "nng": {"i": "ᙱ", "ii": "ᙲ", "u": "ᙳ", "uu": "ᙴ", "a": "ᙵ", "aa": "ᙶ"}, "lh": {"i": "ᖠ", "ii": "ᖡ", "u": "ᖢ", "uu": "ᖣ", "a": "ᖤ", "aa": "ᖥ"}, "ł": {"i": "ᖠ", "ii": "ᖡ", "u": "ᖢ", "uu": "ᖣ", "a": "ᖤ", "aa": "ᖥ"}}, "finals": {"p": "ᑉ", "t": "ᑦ", "k": "ᒃ", "g": "ᒡ", "m": "ᒻ", "n": "ᓐ", "s": "ᔅ", "l": "ᓪ", "j": "ᔾ", "v": "ᕝ", "r": "ᕐ", "q": "ᖅ", "ng": "ᖕ", "nng": "ᖖ", "lh": "ᖦ", "ł": "ᖦ"}, "vowels": {"i": "ᐃ", "ii": "ᐄ", "u": "ᐅ", "uu": "ᐆ", "a": "ᐊ", "aa": "ᐋ"}, "vcanon": {"aa": "aa", "ii": "ii", "uu": "uu", "a": "a", "i": "i", "u": "u"}, "wdot": null}, "gez": {"cons": {"h": {"ä": "ሀ", "u": "ሁ", "i": "ሂ", "a": "ሃ", "e": "ሄ", "ə": "ህ", "o": "ሆ"}, "l": {"ä": "ለ", "u": "ሉ", "i": "ሊ", "a": "ላ", "e": "ሌ", "ə": "ል", "o": "ሎ"}, "h'": {"ä": "ሐ", "u": "ሑ", "i": "ሒ", "a": "ሓ", "e": "ሔ", "ə": "ሕ", "o": "ሖ"}, "m": {"ä": "መ", "u": "ሙ", "i": "ሚ", "a": "ማ", "e": "ሜ", "ə": "ም", "o": "ሞ"}, "sz": {"ä": "ሠ", "u": "ሡ", "i": "ሢ", "a": "ሣ", "e": "ሤ", "ə": "ሥ", "o": "ሦ"}, "r": {"ä": "ረ", "u": "ሩ", "i": "ሪ", "a": "ራ", "e": "ሬ", "ə": "ር", "o": "ሮ"}, "s": {"ä": "ሰ", "u": "ሱ", "i": "ሲ", "a": "ሳ", "e": "ሴ", "ə": "ስ", "o": "ሶ"}, "sh": {"ä": "ሸ", "u": "ሹ", "i": "ሺ", "a": "ሻ", "e": "ሼ", "ə": "ሽ", "o": "ሾ"}, "q": {"ä": "ቀ", "u": "ቁ", "i": "ቂ", "a": "ቃ", "e": "ቄ", "ə": "ቅ", "o": "ቆ"}, "b": {"ä": "በ", "u": "ቡ", "i": "ቢ", "a": "ባ", "e": "ቤ", "ə": "ብ", "o": "ቦ"}, "v": {"ä": "ቨ", "u": "ቩ", "i": "ቪ", "a": "ቫ", "e": "ቬ", "ə": "ቭ", "o": "ቮ"}, "t": {"ä": "ተ", "u": "ቱ", "i": "ቲ", "a": "ታ", "e": "ቴ", "ə": "ት", "o": "ቶ"}, "ch": {"ä": "ቸ", "u": "ቹ", "i": "ቺ", "a": "ቻ", "e": "ቼ", "ə": "ች", "o": "ቾ"}, "x": {"ä": "ኀ", "u": "ኁ", "i": "ኂ", "a": "ኃ", "e": "ኄ", "ə": "ኅ", "o": "ኆ"}, "n": {"ä": "ነ", "u": "ኑ", "i": "ኒ", "a": "ና", "e": "ኔ", "ə": "ን", "o": "ኖ"}, "ny": {"ä": "ኘ", "u": "ኙ", "i": "ኚ", "a": "ኛ", "e": "ኜ", "ə": "ኝ", "o": "ኞ"}, "'": {"ä": "አ", "u": "ኡ", "i": "ኢ", "a": "ኣ", "e": "ኤ", "ə": "እ", "o": "ኦ"}, "k": {"ä": "ከ", "u": "ኩ", "i": "ኪ", "a": "ካ", "e": "ኬ", "ə": "ክ", "o": "ኮ"}, "w": {"ä": "ወ", "u": "ዉ", "i": "ዊ", "a": "ዋ", "e": "ዌ", "ə": "ው", "o": "ዎ"}, "`": {"ä": "ዐ", "u": "ዑ", "i": "ዒ", "a": "ዓ", "e": "ዔ", "ə": "ዕ", "o": "ዖ"}, "z": {"ä": "ዘ", "u": "ዙ", "i": "ዚ", "a": "ዛ", "e": "ዜ", "ə": "ዝ", "o": "ዞ"}, "zh": {"ä": "ዠ", "u": "ዡ", "i": "ዢ", "a": "ዣ", "e": "ዤ", "ə": "ዥ", "o": "ዦ"}, "y": {"ä": "የ", "u": "ዩ", "i": "ዪ", "a": "ያ", "e": "ዬ", "ə": "ይ", "o": "ዮ"}, "d": {"ä": "ደ", "u": "ዱ", "i": "ዲ", "a": "ዳ", "e": "ዴ", "ə": "ድ", "o": "ዶ"}, "j": {"ä": "ጀ", "u": "ጁ", "i": "ጂ", "a": "ጃ", "e": "ጄ", "ə": "ጅ", "o": "ጆ"}, "g": {"ä": "ገ", "u": "ጉ", "i": "ጊ", "a": "ጋ", "e": "ጌ", "ə": "ግ", "o": "ጎ"}, "t'": {"ä": "ጠ", "u": "ጡ", "i": "ጢ", "a": "ጣ", "e": "ጤ", "ə": "ጥ", "o": "ጦ"}, "ch'": {"ä": "ጨ", "u": "ጩ", "i": "ጪ", "a": "ጫ", "e": "ጬ", "ə": "ጭ", "o": "ጮ"}, "p'": {"ä": "ጰ", "u": "ጱ", "i": "ጲ", "a": "ጳ", "e": "ጴ", "ə": "ጵ", "o": "ጶ"}, "ts'": {"ä": "ጸ", "u": "ጹ", "i": "ጺ", "a": "ጻ", "e": "ጼ", "ə": "ጽ", "o": "ጾ"}, "tz": {"ä": "ፀ", "u": "ፁ", "i": "ፂ", "a": "ፃ", "e": "ፄ", "ə": "ፅ", "o": "ፆ"}, "f": {"ä": "ፈ", "u": "ፉ", "i": "ፊ", "a": "ፋ", "e": "ፌ", "ə": "ፍ", "o": "ፎ"}, "p": {"ä": "ፐ", "u": "ፑ", "i": "ፒ", "a": "ፓ", "e": "ፔ", "ə": "ፕ", "o": "ፖ"}, "qh": {"ä": "ቐ", "u": "ቑ", "i": "ቒ", "a": "ቓ", "e": "ቔ", "ə": "ቕ", "o": "ቖ"}, "kx": {"ä": "ኸ", "u": "ኹ", "i": "ኺ", "a": "ኻ", "e": "ኼ", "ə": "ኽ", "o": "ኾ"}, "qw": {"ä": "ቈ", "i": "ቊ", "a": "ቋ", "e": "ቌ", "ə": "ቍ"}, "kw": {"ä": "ኰ", "i": "ኲ", "a": "ኳ", "e": "ኴ", "ə": "ኵ"}, "gw": {"ä": "ጐ", "i": "ጒ", "a": "ጓ", "e": "ጔ", "ə": "ጕ"}, "xw": {"ä": "ኈ", "i": "ኊ", "a": "ኋ", "e": "ኌ", "ə": "ኍ"}, "lw": {"a": "ሏ"}, "mw": {"a": "ሟ"}, "rw": {"a": "ሯ"}, "sw": {"a": "ሷ"}, "shw": {"a": "ሿ"}, "bw": {"a": "ቧ"}, "tw": {"a": "ቷ"}, "chw": {"a": "ቿ"}, "nw": {"a": "ኗ"}, "nyw": {"a": "ኟ"}, "zw": {"a": "ዟ"}, "zhw": {"a": "ዧ"}, "dw": {"a": "ዷ"}, "jw": {"a": "ጇ"}, "fw": {"a": "ፏ"}, "pw": {"a": "ፗ"}}, "finals": {"h": "ህ", "l": "ል", "h'": "ሕ", "m": "ም", "sz": "ሥ", "r": "ር", "s": "ስ", "sh": "ሽ", "q": "ቅ", "b": "ብ", "v": "ቭ", "t": "ት", "ch": "ች", "x": "ኅ", "n": "ን", "ny": "ኝ", "k": "ክ", "w": "ው", "`": "ዕ", "z": "ዝ", "zh": "ዥ", "y": "ይ", "d": "ድ", "j": "ጅ", "g": "ግ", "t'": "ጥ", "ch'": "ጭ", "p'": "ጵ", "ts'": "ጽ", "tz": "ፅ", "f": "ፍ", "p": "ፕ", "qh": "ቕ", "kx": "ኽ", "qw": "ቍ", "kw": "ኵ", "gw": "ጕ", "xw": "ኍ"}, "vowels": {"ä": "አ", "u": "ኡ", "i": "ኢ", "a": "አ", "e": "ኤ", "ə": "እ", "o": "ኦ"}, "vcanon": {"ä": "ä", "ae": "ä", "u": "u", "i": "i", "a": "a", "aa": "a", "e": "e", "ee": "e", "ə": "ə", "ï": "ə", "o": "o"}, "wdot": null}};
const SYL_META = {
  chr: { label:"Cherokee (Silbenschrift)" },
  cr:  { label:"Cree (Silbenschrift)", keys:{ "â":"ᐋ","î":"ᐄ","ô":"ᐆ","ê":"ᐁ" } },
  oj:  { label:"Ojibwe (Silbenschrift)" },
  iu:  { label:"Inuktitut (Silbenschrift)" },
  gez: { label:"Ge'ez (Amharisch/Tigrinya)", keys:{ "ä":"ሀ","ə":"ህ","ï":"ህ" } }
};
const byLen = (a, b) => b.length - a.length;
for (const id in SYL_DATA) {
  const d = SYL_DATA[id], map = {};
  for (const c in d.cons) for (const v in d.cons[c]) map[c + v] = d.cons[c][v];
  for (const v in d.vowels) map[v] = d.vowels[v];
  for (const f in d.finals) map[f] = d.finals[f];
  Object.assign(map, SYL_META[id].keys || {});
  SCHEMES[id] = Object.assign({ group:"", label:SYL_META[id].label, type:"syllabic", map }, d, {
    ckeys: Object.keys(d.cons).sort(byLen),
    fkeys: Object.keys(d.finals).sort(byLen),
    vkeys: Object.keys(d.vcanon).sort(byLen)
  });
}

function convertSyllabic(text, id) {
  const s = SCHEMES[id];
  const src = text.normalize("NFC");
  const t = src.replace(/[A-ZÂÊÎÔŁ]/g, c => c.toLowerCase());
  const vowelAt = (j) => { for (const k of s.vkeys) if (t.startsWith(k, j)) return k; return null; };
  let out = "", i = 0;
  while (i < t.length) {
    if (t[i] === "\\") { i++; continue; }
    let done = false;
    for (const c of s.ckeys) {
      if (!t.startsWith(c, i)) continue;
      let j = i + c.length, dot = false;
      if (s.wdot && t[j] === "w" && vowelAt(j + 1)) { dot = true; j++; }
      const v = vowelAt(j);
      if (!v) continue;
      const syl = s.cons[c][s.vcanon[v]];
      if (!syl) continue;
      out += syl + (dot ? s.wdot : "");
      i = j + v.length; done = true; break;
    }
    if (done) continue;
    const v = vowelAt(i);
    if (v && s.vowels[s.vcanon[v]]) { out += s.vowels[s.vcanon[v]]; i += v.length; continue; }
    const f = s.fkeys.find(k => t.startsWith(k, i));
    if (f) { out += s.finals[f]; i += f.length; continue; }
    out += src[i]; i++;
  }
  if (id === "gez") {
    out = out.replace(/\.(?=\s|$)/g, "።").replace(/,(?=\s|$)/g, "፣").replace(/;(?=\s|$)/g, "፤").replace(/\?(?=\s|$)/g, "፧");
  }
  return out;
}

/* ---------- Hangul ---------- */
const HG_ONSET = {g:0,gg:1,kk:1,n:2,d:3,dd:4,tt:4,r:5,l:5,m:6,b:7,bb:8,pp:8,s:9,ss:10,j:12,jj:13,ch:14,k:15,t:16,p:17,h:18};
const HG_VOW = {a:0,ae:1,ya:2,yae:3,eo:4,e:5,yeo:6,ye:7,o:8,wa:9,wae:10,oe:11,yo:12,u:13,wo:14,we:15,wi:16,yu:17,eu:18,ui:19,i:20};
const HG_FINAL = {g:1,k:1,gg:2,kk:2,n:4,d:7,t:7,l:8,r:8,m:16,b:17,p:17,s:19,ss:20,ng:21,j:22,ch:23,h:27};
const HG_CLUSTER = {"g+s":3,"k+s":3,"n+j":5,"n+h":6,"l+g":9,"l+k":9,"l+m":10,"l+b":11,"l+s":12,"l+t":13,"l+p":14,"l+h":15,"b+s":18,"p+s":18};
const HG_JAMO = {g:"ㄱ",gg:"ㄲ",kk:"ㄲ",n:"ㄴ",d:"ㄷ",dd:"ㄸ",tt:"ㄸ",r:"ㄹ",l:"ㄹ",m:"ㅁ",b:"ㅂ",bb:"ㅃ",pp:"ㅃ",s:"ㅅ",ss:"ㅆ",ng:"ㅇ",j:"ㅈ",jj:"ㅉ",ch:"ㅊ",k:"ㅋ",t:"ㅌ",p:"ㅍ",h:"ㅎ"};
const HG_VKEYS = Object.keys(HG_VOW).sort((a, b) => b.length - a.length);
const HG_CKEYS = Object.keys(HG_JAMO).sort((a, b) => b.length - a.length);
const HG_VOWEL_JAMO = {a:"ㅏ",ae:"ㅐ",ya:"ㅑ",yae:"ㅒ",eo:"ㅓ",e:"ㅔ",yeo:"ㅕ",ye:"ㅖ",o:"ㅗ",wa:"ㅘ",wae:"ㅙ",oe:"ㅚ",yo:"ㅛ",u:"ㅜ",wo:"ㅝ",we:"ㅞ",wi:"ㅟ",yu:"ㅠ",eu:"ㅡ",ui:"ㅢ",i:"ㅣ"};

function hangulRun(run) {
  const toks = [];
  let i = 0;
  while (i < run.length) {
    const ch = run[i];
    if (ch === "'" || ch === "\\") { toks.push({ t:"sep" }); i++; continue; }
    const v = HG_VKEYS.find(k => run.startsWith(k, i));
    if (v) { toks.push({ t:"v", k:v }); i += v.length; continue; }
    let c = HG_CKEYS.find(k => run.startsWith(k, i));
    if (c === "ng" && /[aeiouyw]/.test(run[i + 2] || "")) c = "n";
    if (!c) { toks.push({ t:"raw", k:ch }); i++; continue; }
    toks.push({ t:"c", k:c }); i += c.length;
  }
  let out = "", cur = null, pending = [];
  const jamo = (units) => units.map(x => HG_JAMO[x] || x).join("");
  const emitSyl = () => {
    if (cur) { out += String.fromCharCode(0xAC00 + (cur.L * 21 + cur.V) * 28 + cur.T); cur = null; }
  };
  const setFinal = (units) => {
    if (!units.length || !cur) return units;
    if (units.length >= 2) {
      const a = units[0] === "r" ? "l" : units[0], b = units[1];
      const key = a + "+" + b;
      if (HG_CLUSTER[key] !== undefined) { cur.T = HG_CLUSTER[key]; return units.slice(2); }
    }
    const f = HG_FINAL[units[0]];
    if (f !== undefined) { cur.T = f; return units.slice(1); }
    return units;
  };
  const settle = (hasVowel) => {
    const before = [], after = [];
    let sepSeen = false;
    for (const t of pending) {
      if (t.t === "sep") { sepSeen = true; continue; }
      (sepSeen ? after : before).push(t.k);
    }
    let onset = null, fin = before, rest = [];
    if (sepSeen) {
      if (hasVowel && after.length) { onset = after[after.length - 1]; rest = after.slice(0, -1); }
      else rest = after;
    } else if (hasVowel && before.length) {
      onset = before[before.length - 1]; fin = before.slice(0, -1);
    }
    const left = setFinal(fin);
    emitSyl();
    out += jamo(left) + jamo(rest);
    pending = [];
    return onset;
  };
  for (const tk of toks) {
    if (tk.t === "v") {
      const on = settle(true);
      const L = (on !== null && HG_ONSET[on] !== undefined) ? HG_ONSET[on] : 11;
      if (on !== null && HG_ONSET[on] === undefined) out += jamo([on]);
      cur = { L, V:HG_VOW[tk.k], T:0 };
    } else if (tk.t === "raw") {
      settle(false); out += tk.k;
    } else pending.push(tk);
  }
  settle(false);
  return out;
}

function convertHangul(text) {
  const t = text.replace(/[ʻʼ’‘]/g, "'").replace(/[A-Z]/g, c => c.toLowerCase());
  return t.replace(/\\\+|[a-z]+(?:['\\]+[a-z]+)*/g, (m) => (m === "\\+" ? "+" : hangulRun(m)));
}

/* ---------- Kana ---------- */
const KANA_H = {
  a:"あ",i:"い",u:"う",e:"え",o:"お",
  ka:"か",ki:"き",ku:"く",ke:"け",ko:"こ",
  ga:"が",gi:"ぎ",gu:"ぐ",ge:"げ",go:"ご",
  sa:"さ",si:"し",shi:"し",su:"す",se:"せ",so:"そ",
  za:"ざ",zi:"じ",ji:"じ",zu:"ず",ze:"ぜ",zo:"ぞ",
  ta:"た",ti:"ち",chi:"ち",tu:"つ",tsu:"つ",te:"て",to:"と",
  da:"だ",di:"ぢ",du:"づ",de:"で",do:"ど",
  na:"な",ni:"に",nu:"ぬ",ne:"ね",no:"の",
  ha:"は",hi:"ひ",hu:"ふ",fu:"ふ",he:"へ",ho:"ほ",
  ba:"ば",bi:"び",bu:"ぶ",be:"べ",bo:"ぼ",
  pa:"ぱ",pi:"ぴ",pu:"ぷ",pe:"ぺ",po:"ぽ",
  ma:"ま",mi:"み",mu:"む",me:"め",mo:"も",
  ya:"や",yu:"ゆ",yo:"よ",
  ra:"ら",ri:"り",ru:"る",re:"れ",ro:"ろ",
  wa:"わ",wo:"を",
  sha:"しゃ",shu:"しゅ",sho:"しょ",she:"しぇ",
  ja:"じゃ",ju:"じゅ",jo:"じょ",je:"じぇ",
  cha:"ちゃ",chu:"ちゅ",cho:"ちょ",che:"ちぇ",
  sya:"しゃ",syu:"しゅ",syo:"しょ",tya:"ちゃ",tyu:"ちゅ",tyo:"ちょ",
  zya:"じゃ",zyu:"じゅ",zyo:"じょ",jya:"じゃ",jyu:"じゅ",jyo:"じょ",
  dya:"ぢゃ",dyu:"ぢゅ",dyo:"ぢょ",
  fa:"ふぁ",fi:"ふぃ",fe:"ふぇ",fo:"ふぉ",fyu:"ふゅ",
  tsa:"つぁ",tsi:"つぃ",tse:"つぇ",tso:"つぉ",
  thi:"てぃ",dhi:"でぃ",twu:"とぅ",dwu:"どぅ",
  wi:"うぃ",we:"うぇ",
  vu:"ゔ",va:"ゔぁ",vi:"ゔぃ",ve:"ゔぇ",vo:"ゔぉ",
  xa:"ぁ",xi:"ぃ",xu:"ぅ",xe:"ぇ",xo:"ぉ",la:"ぁ",li:"ぃ",lu:"ぅ",le:"ぇ",lo:"ぉ",
  xya:"ゃ",xyu:"ゅ",xyo:"ょ",lya:"ゃ",lyu:"ゅ",lyo:"ょ",
  xtu:"っ",xtsu:"っ",ltu:"っ",ltsu:"っ",xwa:"ゎ"
};
for (const [c, base] of [["k","き"],["g","ぎ"],["n","に"],["h","ひ"],["b","び"],["p","ぴ"],["m","み"],["r","り"]]) {
  KANA_H[c + "ya"] = base + "ゃ"; KANA_H[c + "yu"] = base + "ゅ"; KANA_H[c + "yo"] = base + "ょ";
}
const toKata = (s) => s.replace(/[\u3041-\u3096]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60));
function makeKana(id, label, table, long) {
  const kana = {};
  for (const k in table) kana[k] = table[k];
  const keys = Object.keys(kana).sort((a, b) => b.length - a.length);
  const map = Object.assign({}, kana, long);
  return { group:"", label, type:"kana", kana, keys, kata: id === "kata", map };
}
SCHEMES.hira = makeKana("hira", "Hiragana (Japanisch)", KANA_H,
  { "ā":"ああ", "ī":"いい", "ū":"うう", "ē":"ええ", "ō":"おう", "-":"ー" });
SCHEMES.kata = makeKana("kata", "Katakana (Japanisch)",
  Object.fromEntries(Object.entries(KANA_H).map(([k, v]) => [k, toKata(v)])),
  { "ā":"アー", "ī":"イー", "ū":"ウー", "ē":"エー", "ō":"オー", "-":"ー" });

function convertKana(text, id) {
  const s = SCHEMES[id], kata = s.kata;
  const src = text.normalize("NFC")
    .replace(/[âā]/g, kata ? "a-" : "aa").replace(/[îī]/g, kata ? "i-" : "ii")
    .replace(/[ûū]/g, kata ? "u-" : "uu").replace(/[êē]/g, kata ? "e-" : "ee")
    .replace(/[ôō]/g, kata ? "o-" : "ou");
  const t = src.replace(/[A-Z]/g, c => c.toLowerCase());
  const N = kata ? "ン" : "ん", SOKU = kata ? "ッ" : "っ";
  const isV = (c) => !!c && "aiueo".includes(c);
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i], n1 = t[i + 1], n2 = t[i + 2];
    if (c === "\\") { i++; continue; }
    if (c === "-") { out += "ー"; i++; continue; }
    if (c === "n" && !isV(n1) && n1 !== "y") {
      if (n1 === "'") { out += N; i += 2; continue; }
      if (n1 === "n" && !isV(n2) && n2 !== "y") { out += N; i += 2; continue; }
      out += N; i++; continue;
    }
    if (c === "m" && n1 && "bmp".includes(n1)) { out += N; i++; continue; }
    if (c === n1 && "kgsztdbpfhjcvq".includes(c)) { out += SOKU; i++; continue; }
    if (c === "t" && t.startsWith("tch", i)) { out += SOKU; i++; continue; }
    const hit = s.keys.find(k => t.startsWith(k, i));
    if (hit) { out += s.kana[hit]; i += hit.length; continue; }
    out += src[i]; i++;
  }
  return out.replace(/\.(?=\s|$)/g, "。").replace(/,(?=\s|$)/g, "、");
}

/* ---------- Tifinagh ---------- */
SCHEMES.tfng = { group:"", label:"Tifinagh (Neo-Tifinagh)", noCase:true, upperMid:true,
  upper:{ d:"ⴹ", h:"ⵃ", r:"ⵕ", s:"ⵚ", t:"ⵟ", z:"ⵥ" },
  map:{
    a:"ⴰ",b:"ⴱ",c:"ⵛ",d:"ⴷ",e:"ⴻ",f:"ⴼ",g:"ⴳ",h:"ⵀ",i:"ⵉ",j:"ⵊ",k:"ⴽ",l:"ⵍ",m:"ⵎ",n:"ⵏ",
    o:"ⵓ",p:"ⵒ",q:"ⵇ",r:"ⵔ",s:"ⵙ",t:"ⵜ",u:"ⵓ",v:"ⵠ",w:"ⵡ",x:"ⵅ",y:"ⵢ",z:"ⵣ",
    gh:"ⵖ",sh:"ⵛ",ch:"ⵛ",gw:"ⴳⵯ",kw:"ⴽⵯ",
    "ɣ":"ⵖ","ɛ":"ⵄ","`":"ⵄ","ḍ":"ⴹ","ḥ":"ⵃ","ṛ":"ⵕ","ṣ":"ⵚ","ṭ":"ⵟ","ẓ":"ⵥ","č":"ⵞ" } };

/* ---------- N'Ko (rechts nach links) ---------- */
const NKO_MAP = { a:"ߊ", e:"ߋ", "ɛ":"ߍ", i:"ߌ", o:"ߏ", "ɔ":"ߐ", u:"ߎ",
  b:"ߓ", p:"ߔ", t:"ߕ", j:"ߖ", ch:"ߗ", c:"ߗ", d:"ߘ", r:"ߙ", rr:"ߚ", s:"ߛ", gb:"ߜ", g:"ߜ",
  f:"ߝ", v:"ߝ", k:"ߞ", l:"ߟ", m:"ߡ", ny:"ߢ", "ɲ":"ߢ", h:"ߤ", w:"ߥ", y:"ߦ", "ŋ":"ߒ", z:"ߖ" };
const NKO_TONE = { "\u0301":"߫", "\u0300":"߬", "\u030C":"߭", "\u0302":"߮", "\u0304":"߯",
  "\u030F":"߰", "\u0303":"߱", "\u0308":"߳" };
const NKO_PUNCT = { ",":"߸", "!":"߹", "?":"؟", ";":"؛" };
const NKO_PLUS = { dg:"ߑ", nw:"ߠ", nyw:"ߧ", jj:"ߨ", jc:"ߩ", jr:"ߪ", h:"ߴ", l:"ߵ",
  dennen:"߶", gbak:"߷", laja:"ߺ", danta:"߽", dorome:"߾", taman:"߿",
  ",":"،", "(":"\uFD3F", ")":"\uFD3E", "[":"⸜", "]":"⸝" };
const NKO_KEYS = Object.keys(NKO_MAP).sort((a, b) => b.length - a.length);
const NKO_PLUS_KEYS = Object.keys(NKO_PLUS).sort((a, b) => b.length - a.length);
SCHEMES.nko = { group:"", label:"N'Ko (Manding)", type:"nko", rtl:true,
  map: Object.assign({}, NKO_MAP, { n:"ߣ", "n'":"ߒ" }) };
function convertNko(text) {
  const t = text.normalize("NFD").replace(/[A-ZƐƆƝŊ]/g, c => c.toLowerCase());
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (NKO_TONE[c]) { out += NKO_TONE[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x7C0 + Number(c)); i++; continue; }
    if (NKO_PUNCT[c]) { out += NKO_PUNCT[c]; i++; continue; }
    if (c === "+") {
      const p = NKO_PLUS_KEYS.find(k => t.startsWith(k, i + 1));
      if (p) { out += NKO_PLUS[p]; i += 1 + p.length; continue; }
      out += c; i++; continue;
    }
    if (c === "~") {
      let j = i - 1;
      while (j >= 0 && /[\u0300-\u036F]/.test(t[j])) j--;
      const b = j >= 0 ? t[j] : "";
      if (/[0-9]/.test(b)) {
        const single = b === "1" && !(j > 0 && /[0-9]/.test(t[j - 1]));
        out += single ? "߭" : "߲"; i++; continue;
      }
      if (/[aeiouɛɔ]/.test(b)) { out += "߲"; i++; continue; }
      out += c; i++; continue;
    }
    if (c === "n") {
      const n1 = t[i + 1];
      if (n1 === "'" || n1 === "’") { out += "ߒ"; i += 2; continue; }
      if (n1 === "y") { out += "ߢ"; i += 2; continue; }
      if (n1 && /[aeiouɛɔ]/.test(n1)) { out += "ߣ"; i++; continue; }
      out += "ߒ"; i++; continue;
    }
    const k = NKO_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += NKO_MAP[k]; i += k.length; continue; }
    out += c; i++;
  }
  return out.normalize("NFC");
}

/* ---------- Adlam (rechts nach links) ---------- */
const AD_KEYS = { a:0, d:1, l:2, m:3, b:4, s:5, p:6, bh:7, "ɓ":7, r:8, e:9, f:10, i:11, o:12, dh:13, "ɗ":13,
  yh:14, "ƴ":14, w:15, n:16, k:17, y:18, u:19, j:20, c:21, ch:21, h:22, q:23, g:24, ny:25, "ɲ":25,
  t:26, nh:27, "ŋ":27, v:28, kh:29, gb:30, z:31, kp:32, sh:33 };
const AD_SORTED = Object.keys(AD_KEYS).sort((a, b) => b.length - a.length);
const AD_VOWELS = { a:0x1E944, e:0x1E945, i:0x1E945, o:0x1E945, u:0x1E945 };
SCHEMES.adlm = { group:"", label:"Adlam (Fulfulde)", type:"adlam", rtl:true,
  map: Object.fromEntries(Object.entries(AD_KEYS).map(([k, i]) => [k, String.fromCodePoint(0x1E900 + i, 0x1E922 + i)])) };
function convertAdlam(text) {
  const src = text.normalize("NFC");
  const t = Array.from(src).map(c => c.toLowerCase()).join("");
  const srcA = Array.from(src), tA = Array.from(t);
  let out = "", i = 0;
  while (i < tA.length) {
    const c = tA[i];
    if (c === "\\") { i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(0x1E950 + Number(c)); i++; continue; }
    const k = AD_SORTED.find(k => { const a = Array.from(k); return a.every((ch, j) => tA[i + j] === ch); });
    if (k) {
      const n = Array.from(k).length, idx = AD_KEYS[k];
      const upper = srcA[i] !== srcA[i].toLowerCase();
      out += String.fromCodePoint((upper ? 0x1E900 : 0x1E922) + idx);
      i += n;
      if (n === 1 && AD_VOWELS[k] && tA[i] === k) { out += String.fromCodePoint(AD_VOWELS[k]); i++; }
      continue;
    }
    out += srcA[i]; i++;
  }
  return out;
}

/* ---------- Vai ---------- */
const VAI_DATA = {"keys": {"e": "ꔀ", "he": "ꔂ", "we": "ꔃ", "pe": "ꔅ", "bhe": "ꔆ", "be": "ꔇ", "mbe": "ꔈ", "kpe": "ꔉ", "mgbe": "ꔊ", "gbe": "ꔋ", "fe": "ꔌ", "ve": "ꔍ", "te": "ꔎ", "the": "ꔏ", "dhe": "ꔐ", "dhhe": "ꔑ", "le": "ꔒ", "re": "ꔓ", "de": "ꔔ", "nde": "ꔕ", "se": "ꔖ", "she": "ꔗ", "ze": "ꔘ", "zhe": "ꔙ", "ce": "ꔚ", "je": "ꔛ", "nje": "ꔜ", "ye": "ꔝ", "ke": "ꔞ", "ngge": "ꔟ", "ge": "ꔠ", "me": "ꔡ", "ne": "ꔢ", "nye": "ꔣ", "i": "ꔤ", "hi": "ꔦ", "wi": "ꔨ", "pi": "ꔪ", "bhi": "ꔫ", "bi": "ꔬ", "mbi": "ꔭ", "kpi": "ꔮ", "mgbi": "ꔯ", "gbi": "ꔰ", "fi": "ꔱ", "vi": "ꔲ", "ti": "ꔳ", "thi": "ꔴ", "dhi": "ꔵ", "dhhi": "ꔶ", "li": "ꔷ", "ri": "ꔸ", "di": "ꔹ", "ndi": "ꔺ", "si": "ꔻ", "shi": "ꔼ", "zi": "ꔽ", "zhi": "ꔾ", "ci": "ꔿ", "ji": "ꕀ", "nji": "ꕁ", "yi": "ꕂ", "ki": "ꕃ", "nggi": "ꕄ", "gi": "ꕅ", "mi": "ꕆ", "ni": "ꕇ", "nyi": "ꕈ", "a": "ꕉ", "ha": "ꕌ", "wa": "ꕎ", "pa": "ꕐ", "bha": "ꕑ", "ba": "ꕒ", "mba": "ꕓ", "kpa": "ꕔ", "mgba": "ꕖ", "gba": "ꕗ", "fa": "ꕘ", "va": "ꕙ", "ta": "ꕚ", "tha": "ꕛ", "dha": "ꕜ", "dhha": "ꕝ", "la": "ꕞ", "ra": "ꕟ", "da": "ꕠ", "nda": "ꕡ", "sa": "ꕢ", "sha": "ꕣ", "za": "ꕤ", "zha": "ꕥ", "ca": "ꕦ", "ja": "ꕧ", "nja": "ꕨ", "ya": "ꕩ", "ka": "ꕪ", "ngga": "ꕬ", "ga": "ꕭ", "ma": "ꕮ", "na": "ꕯ", "nya": "ꕰ", "o": "ꕱ", "ho": "ꕳ", "wo": "ꕴ", "po": "ꕶ", "bho": "ꕷ", "bo": "ꕸ", "mbo": "ꕹ", "kpo": "ꕺ", "mgbo": "ꕻ", "gbo": "ꕼ", "fo": "ꕽ", "vo": "ꕾ", "to": "ꕿ", "tho": "ꖀ", "dho": "ꖁ", "dhho": "ꖂ", "lo": "ꖃ", "ro": "ꖄ", "do": "ꖅ", "ndo": "ꖆ", "so": "ꖇ", "sho": "ꖈ", "zo": "ꖉ", "zho": "ꖊ", "co": "ꖋ", "jo": "ꖌ", "njo": "ꖍ", "yo": "ꖎ", "ko": "ꖏ", "nggo": "ꖐ", "go": "ꖑ", "mo": "ꖒ", "no": "ꖓ", "nyo": "ꖔ", "u": "ꖕ", "hu": "ꖗ", "wu": "ꖙ", "pu": "ꖛ", "bhu": "ꖜ", "bu": "ꖝ", "mbu": "ꖞ", "kpu": "ꖟ", "mgbu": "ꖠ", "gbu": "ꖡ", "fu": "ꖢ", "vu": "ꖣ", "tu": "ꖤ", "thu": "ꖥ", "dhu": "ꖦ", "dhhu": "ꖧ", "lu": "ꖨ", "ru": "ꖩ", "du": "ꖪ", "ndu": "ꖫ", "su": "ꖬ", "shu": "ꖭ", "zu": "ꖮ", "zhu": "ꖯ", "cu": "ꖰ", "ju": "ꖱ", "nju": "ꖲ", "yu": "ꖳ", "ku": "ꖴ", "nggu": "ꖵ", "gu": "ꖶ", "mu": "ꖷ", "nu": "ꖸ", "nyu": "ꖹ", "ɔ": "ꖺ", "hɔ": "ꖽ", "wɔ": "ꖿ", "pɔ": "ꗁ", "bhɔ": "ꗂ", "bɔ": "ꗃ", "mbɔ": "ꗄ", "kpɔ": "ꗅ", "mgbɔ": "ꗆ", "gbɔ": "ꗇ", "fɔ": "ꗉ", "vɔ": "ꗊ", "tɔ": "ꗋ", "thɔ": "ꗌ", "dhɔ": "ꗍ", "dhhɔ": "ꗎ", "lɔ": "ꗏ", "rɔ": "ꗐ", "dɔ": "ꗑ", "ndɔ": "ꗒ", "sɔ": "ꗓ", "shɔ": "ꗔ", "zɔ": "ꗕ", "zhɔ": "ꗖ", "cɔ": "ꗗ", "jɔ": "ꗘ", "njɔ": "ꗙ", "yɔ": "ꗚ", "kɔ": "ꗛ", "nggɔ": "ꗜ", "gɔ": "ꗝ", "mɔ": "ꗞ", "nɔ": "ꗟ", "nyɔ": "ꗠ", "ɛ": "ꗡ", "hɛ": "ꗤ", "wɛ": "ꗦ", "pɛ": "ꗨ", "bhɛ": "ꗩ", "bɛ": "ꗪ", "mbɛ": "ꗫ", "kpɛ": "ꗬ", "mgbɛ": "ꗮ", "gbɛ": "ꗯ", "fɛ": "ꗱ", "vɛ": "ꗲ", "tɛ": "ꗳ", "thɛ": "ꗴ", "dhɛ": "ꗵ", "dhhɛ": "ꗶ", "lɛ": "ꗷ", "rɛ": "ꗸ", "dɛ": "ꗹ", "ndɛ": "ꗺ", "sɛ": "ꗻ", "shɛ": "ꗼ", "zɛ": "ꗽ", "zhɛ": "ꗾ", "cɛ": "ꗿ", "jɛ": "ꘀ", "njɛ": "ꘁ", "yɛ": "ꘂ", "kɛ": "ꘃ", "nggɛ": "ꘄ", "gɛ": "ꘆ", "mɛ": "ꘈ", "nɛ": "ꘉ", "nyɛ": "ꘊ", "ngan": "ꕋ", "ngɔn": "ꖼ", "ngɛn": "ꗣ"}, "nasal": {"e": "ꔁ", "we": "ꔄ", "i": "ꔥ", "hi": "ꔧ", "wi": "ꔩ", "a": "ꕊ", "ha": "ꕍ", "wa": "ꕏ", "kpa": "ꕕ", "ka": "ꕫ", "o": "ꕲ", "wo": "ꕵ", "u": "ꖖ", "hu": "ꖘ", "wu": "ꖚ", "ɔ": "ꖻ", "hɔ": "ꖾ", "wɔ": "ꗀ", "gbɔ": "ꗈ", "ɛ": "ꗢ", "hɛ": "ꗥ", "wɛ": "ꗧ", "kpɛ": "ꗭ", "gbɛ": "ꗰ", "nggɛ": "ꘅ", "gɛ": "ꘇ"}};
const VAI_KEYS = Object.keys(VAI_DATA.keys).sort((a, b) => b.length - a.length);
SCHEMES.vai = { group:"", label:"Vai (Silbenschrift)", type:"vai",
  map: Object.assign({}, VAI_DATA.keys, { n:"ꘋ", ng:"ꘋ" }) };
function convertVai(text) {
  const t = text.normalize("NFC").replace(/[A-ZƐƆ]/g, c => c.toLowerCase())
    .replace(/e'/g, "ɛ").replace(/o'/g, "ɔ").replace(/ch/g, "c");
  const isV = (c) => !!c && "aeiouɛɔ".includes(c);
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0xA620 + Number(c)); i++; continue; }
    const k = VAI_KEYS.find(k => t.startsWith(k, i));
    if (k) {
      const j = i + k.length, nas = VAI_DATA.nasal[k];
      if (nas && t[j] === "n" && !isV(t[j + 1])) { out += nas; i = j + 1; }
      else { out += VAI_DATA.keys[k]; i = j; }
      continue;
    }
    if (c === "n") { out += "ꘋ"; i += (t[i + 1] === "g" ? 2 : 1); continue; }
    out += c; i++;
  }
  return out.replace(/,(?=\s|$)/g, "꘍").replace(/\.(?=\s|$)/g, "꘎").replace(/\?(?=\s|$)/g, "꘏");
}

/* ---------- Bamum ---------- */
SCHEMES.bam = { group:"", label:"Bamum (Silbenschrift)", noCase:true, map: {"a": "ꚠ", "ka": "ꚡ", "u": "ꚢ", "ku": "ꚣ", "ee": "ꚤ", "ree": "ꚥ", "tae": "ꚦ", "o": "ꚧ", "nyi": "ꚨ", "i": "ꚩ", "la": "ꚪ", "pa": "ꚫ", "rii": "ꚬ", "riee": "ꚭ", "leeee": "ꚮ", "meeee": "ꚯ", "taa": "ꚰ", "ndaa": "ꚱ", "njaem": "ꚲ", "m": "ꚳ", "suu": "ꚴ", "mu": "ꚵ", "shii": "ꚶ", "si": "ꚷ", "sheux": "ꚸ", "seux": "ꚹ", "kyee": "ꚺ", "ket": "ꚻ", "nuae": "ꚼ", "nu": "ꚽ", "njuae": "ꚾ", "yoq": "ꚿ", "shu": "ꛀ", "yuq": "ꛁ", "ya": "ꛂ", "nsha": "ꛃ", "keux": "ꛄ", "peux": "ꛅ", "njee": "ꛆ", "ntee": "ꛇ", "pue": "ꛈ", "wue": "ꛉ", "pee": "ꛊ", "fee": "ꛋ", "ru": "ꛌ", "lu": "ꛍ", "mi": "ꛎ", "ni": "ꛏ", "reux": "ꛐ", "rae": "ꛑ", "ken": "ꛒ", "ngkwaen": "ꛓ", "ngga": "ꛔ", "nga": "ꛕ", "sho": "ꛖ", "puae": "ꛗ", "fu": "ꛘ", "fom": "ꛙ", "wa": "ꛚ", "na": "ꛛ", "li": "ꛜ", "pi": "ꛝ", "loq": "ꛞ", "ko": "ꛟ", "mben": "ꛠ", "ren": "ꛡ", "men": "ꛢ", "ma": "ꛣ", "ti": "ꛤ", "ki": "ꛥ", "mo": "ꛦ", "mbaa": "ꛧ", "tet": "ꛨ", "kpa": "ꛩ", "ten": "ꛪ", "ntuu": "ꛫ", "samba": "ꛬ", "faamae": "ꛭ", "kovuu": "ꛮ", "koghom": "ꛯ", ".": "꛳", ":": "꛴", ",": "꛵", ";": "꛶", "?": "꛷"} };

/* ---------- Osmanya (Somali) ---------- */
SCHEMES.osm = { group:"", label:"Osmanya (Somali)", noCase:true, map: {"'": "𐒀", "b": "𐒁", "t": "𐒂", "j": "𐒃", "x": "𐒄", "kh": "𐒅", "d": "𐒆", "r": "𐒇", "s": "𐒈", "sh": "𐒉", "dh": "𐒊", "c": "𐒋", "g": "𐒌", "f": "𐒍", "q": "𐒎", "k": "𐒏", "l": "𐒐", "m": "𐒑", "n": "𐒒", "w": "𐒓", "h": "𐒔", "y": "𐒕", "a": "𐒖", "e": "𐒗", "i": "𐒘", "o": "𐒙", "u": "𐒚", "aa": "𐒛", "ee": "𐒜", "oo": "𐒝", "0": "𐒠", "1": "𐒡", "2": "𐒢", "3": "𐒣", "4": "𐒤", "5": "𐒥", "6": "𐒦", "7": "𐒧", "8": "𐒨", "9": "𐒩"} };

/* ---------- Bassa Vah ---------- */
const BV_MAP = {"n": "𖫐", "k": "𖫑", "s": "𖫒", "f": "𖫓", "mb": "𖫔", "ɓ": "𖫔", "ny": "𖫕", "g": "𖫖", "dh": "𖫗", "ɖ": "𖫗", "kp": "𖫘", "j": "𖫙", "xw": "𖫚", "w": "𖫛", "z": "𖫜", "gb": "𖫝", "d": "𖫞", "ch": "𖫟", "c": "𖫟", "hw": "𖫠", "t": "𖫡", "b": "𖫢", "v": "𖫣", "h": "𖫤", "p": "𖫥", "r": "𖫦", "a": "𖫧", "ɔ": "𖫨", "o": "𖫩", "u": "𖫪", "e": "𖫫", "ɛ": "𖫬", "i": "𖫭"};
const BV_KEYS = Object.keys(BV_MAP).sort((a, b) => b.length - a.length);
const BV_TONE = { "\u0301":"\u{16AF0}", "\u0300":"\u{16AF1}", "\u0304":"\u{16AF2}", "\u030C":"\u{16AF3}", "\u0302":"\u{16AF4}" };
SCHEMES.bass = { group:"", label:"Bassa Vah (Bassa)", type:"bassa", map: BV_MAP };
function convertBassa(text) {
  const t = text.normalize("NFD").replace(/[A-ZƐƆƁƉ]/g, c => c.toLowerCase())
    .replace(/e'/g, "ɛ").replace(/o'/g, "ɔ");
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (BV_TONE[c]) { out += BV_TONE[c]; i++; continue; }
    const k = BV_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += BV_MAP[k]; i += k.length; continue; }
    out += c; i++;
  }
  return out.normalize("NFC").replace(/\.(?=\s|$)/g, "\u{16AF5}");
}

/* ---------- Garay (Wolof, rechts nach links) ---------- */
const GA_BASE = 0x10D40;
const GA_CONS = { c:1, m:2, k:3, b:4, j:5, s:6, w:7, l:8, g:9, d:10, x:11, y:12, t:13, r:14, "ñ":15, f:16, n:17, p:18, h:19 };
const GA_VOWELS = ["aa","ee","éé","ëë","ii","oo","óó","uu","a","e","é","ë","i","o","ó","u"];
const GA_VSEQ = { a:[0x4A], i:[0x4B], "o":[0x4C], "ó":[0x4C, 0x4D], u:[0x4D, 0x4C], "ë":[0x4D, 0x4A] };
function gaVowel(v, ctx) {
  const long = v.length === 2 && v[0] === v[1];
  const k = long ? v[0] : v;
  let seq;
  if (k === "e") seq = ctx === "alt" ? [0x4D] : ctx === "q" || ctx === "init" ? [0x4D, 0x69] : [0x69];
  else if (k === "é") seq = ctx === "alt" ? [0x4D, 0x4D] : ctx === "q" || ctx === "init" ? [0x4D, 0x69, 0x4D] : [0x69, 0x4D];
  else seq = GA_VSEQ[k];
  return long ? seq.concat([0x4E]) : seq;
}
function convertGaray(text) {
  const src = Array.from(text.normalize("NFC").replace(/e'/g, "é").replace(/o'/g, "ó").replace(/e:/g, "ë").replace(/ny/gi, "ñ"));
  const t = src.map(c => c.toLowerCase());
  const isUp = (i) => src[i] !== t[i];
  const letter = (idx, cap) => String.fromCodePoint((cap ? 0x10D50 : 0x10D70) + idx);
  const cp = (arr) => String.fromCodePoint(...arr.map(x => 0x10D00 + x));
  let out = "", i = 0, C = null;
  const emitC = (vowelSeq) => {
    if (!C) return;
    let s = C.base.map(ix => letter(ix, C.cap)).join("") + cp(C.marks);
    if (C.pre) s += cp([0x69]);
    let seq = vowelSeq || [];
    if (C.gem) {
      if (seq[0] === 0x69) s += cp([0x69, 0x6A].concat(seq.slice(1)));
      else s += cp([0x6A].concat(seq));
    } else s += cp(seq);
    out += s; C = null;
  };
  const vowelAt = (j) => GA_VOWELS.find(v => v.split("").every((ch, n) => t[j + n] === ch));
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { emitC(); i++; continue; }
    const v = vowelAt(i);
    if (v) {
      if (C) {
        const alt = !C.marks.length && C.last && [4, 5, 9, 10].includes(C.last) || C.z;
        emitC(gaVowel(v, C.q ? "q" : alt ? "alt" : "def"));
      } else {
        out += letter(0, isUp(i)) + cp(gaVowel(v, "init"));
      }
      i += v.length; continue;
    }
    emitC();
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(GA_BASE + Number(c)); i++; continue; }
    if (c === ",") { out += "،"; i++; continue; }
    if (c === ";") { out += "؛"; i++; continue; }
    if (c === "?") { out += "؟"; i++; continue; }
    const pre = ["mb", "nd", "nj", "ng"].find(p => t[i] === p[0] && t[i + 1] === p[1]);
    if (pre && vowelAt(i + 2)) {
      const idx = GA_CONS[pre[1]];
      C = { base:[idx], marks:[], pre:true, cap:isUp(i), last:idx, gem:false };
      i += 2;
      if (t[i] === pre[1] && vowelAt(i + 1)) { C.gem = true; i++; }
      continue;
    }
    let spec = null, n = 1;
    if (c === "q") spec = { base:[11, 0], marks:[], q:true, last:null };
    else if (c === "v") spec = { base:[0, 7], marks:[], last:null };
    else if (c === "s" && t[i + 1] === "h") { spec = { base:[0, 6], marks:[], last:null }; n = 2; }
    else if (c === "z") spec = { base:[6], marks:[0x6C], z:true, last:6 };
    else if (c === "ŋ") spec = { base:[9], marks:[0x6B], last:9 };
    else if (GA_CONS[c] !== undefined) spec = { base:[GA_CONS[c]], marks:[], last:GA_CONS[c] };
    if (spec) {
      C = Object.assign({ pre:false, gem:false, cap:isUp(i) }, spec);
      i += n;
      if (n === 1 && t[i] === c && GA_CONS[c] !== undefined && c !== "c" && !spec.q) { C.gem = true; i++; }
      continue;
    }
    out += src[i]; i++;
  }
  emitC();
  return out;
}
function letter0(ix) { return String.fromCodePoint(0x10D70 + ix, 0x10D50 + ix); }
SCHEMES.gara = { group:"", label:"Garay (Wolof)", type:"garay", rtl:true,
  map: Object.assign(Object.fromEntries(Object.entries(GA_CONS).map(([k, ix]) => [k, letter0(ix)])),
    { q:"𐵛𐵰", v:"𐵰𐵷", sh:"𐵰𐵶", z:"𐵶𐵬", "ŋ":"𐵹𐵫", mb:"𐵴𐵩", nd:"𐵺𐵩", nj:"𐵵𐵩", ng:"𐵹𐵩" }) };

/* ---------- Koptisch ---------- */
SCHEMES.cop = { group:"", label:"Koptisch", map: {"a": "ⲁ", "b": "ⲃ", "g": "ⲅ", "d": "ⲇ", "e": "ⲉ", "z": "ⲍ", "e:": "ⲏ", "ē": "ⲏ", "th": "ⲑ", "i": "ⲓ", "k": "ⲕ", "l": "ⲗ", "m": "ⲙ", "n": "ⲛ", "x": "ⲝ", "o": "ⲟ", "p": "ⲡ", "r": "ⲣ", "s": "ⲥ", "t": "ⲧ", "u": "ⲩ", "y": "ⲩ", "ph": "ⲫ", "kh": "ⲭ", "ps": "ⲯ", "sh": "ϣ", "f": "ϥ", "q": "ϧ", "h": "ϩ", "j": "ϫ", "c": "ϭ", "ch": "ϭ", "ti'": "ϯ", "v": "ⲃ", "w": "ⲱ", "ō": "ⲱ", "o:": "ⲱ"} };

/* ---------- Mende Kikakui (rechts nach links) ---------- */
SCHEMES.mnd = { group:"", label:"Mende Kikakui", noCase:true, rtl:true, map: {"ki": "𞠀", "ka": "𞠁", "ku": "𞠂", "ke": "𞠃", "kɛ": "𞠄", "ko": "𞠅", "kɔ": "𞠆", "kua": "𞠇", "wi": "𞠈", "wa": "𞠉", "wu": "𞠊", "we": "𞠋", "wɛ": "𞠌", "wo": "𞠍", "wɔ": "𞠎", "wui": "𞠏", "wɛi": "𞠐", "wvi": "𞠑", "wva": "𞠒", "wvɛ": "𞠓", "min": "𞠔", "man": "𞠕", "mun": "𞠖", "mɛn": "𞠗", "mɔn": "𞠘", "muan": "𞠙", "muɛn": "𞠚", "bi": "𞠛", "ba": "𞠜", "bu": "𞠝", "be": "𞠞", "bɛ": "𞠟", "bo": "𞠠", "bɔ": "𞠡", "i": "𞠢", "a": "𞠣", "u": "𞠤", "e": "𞠥", "ɛ": "𞠦", "o": "𞠧", "ɔ": "𞠨", "ɛi": "𞠩", "in": "𞠪", "an": "𞠬", "ɛn": "𞠭", "si": "𞠮", "sa": "𞠯", "su": "𞠰", "se": "𞠱", "sɛ": "𞠲", "so": "𞠳", "sɔ": "𞠴", "sia": "𞠵", "li": "𞠶", "la": "𞠷", "lu": "𞠸", "le": "𞠹", "lɛ": "𞠺", "lo": "𞠻", "lɔ": "𞠼", "lɛ:": "𞠽", "di": "𞠾", "da": "𞠿", "du": "𞡀", "de": "𞡁", "do": "𞡂", "dɔ": "𞡃", "ti": "𞡄", "ta": "𞡅", "tu": "𞡆", "te": "𞡇", "tɛ": "𞡈", "to": "𞡉", "tɔ": "𞡊", "ji": "𞡋", "ja": "𞡌", "ju": "𞡍", "je": "𞡎", "jɛ": "𞡏", "jo": "𞡐", "jɔ": "𞡑", "jɔ:": "𞡒", "yi": "𞡓", "ya": "𞡔", "yu": "𞡕", "ye": "𞡖", "yɛ": "𞡗", "yo": "𞡘", "yɔ": "𞡙", "fi": "𞡚", "fa": "𞡛", "fu": "𞡜", "fe": "𞡝", "fɛ": "𞡞", "fo": "𞡟", "fɔ": "𞡠", "fua": "𞡡", "fan": "𞡢", "nin": "𞡣", "nan": "𞡤", "nun": "𞡥", "nɛn": "𞡦", "nɔn": "𞡧", "hi": "𞡨", "ha": "𞡩", "hu": "𞡪", "he": "𞡫", "hɛ": "𞡬", "ho": "𞡭", "hɔ": "𞡮", "hei": "𞡯", "hou": "𞡰", "hin": "𞡱", "han": "𞡲", "hun": "𞡳", "hɛn": "𞡴", "hɔn": "𞡵", "huan": "𞡶", "nggi": "𞡷", "ngga": "𞡸", "nggu": "𞡹", "ngge": "𞡺", "nggɛ": "𞡻", "nggo": "𞡼", "nggɔ": "𞡽", "nggaa": "𞡾", "nggua": "𞡿", "nggɛ:": "𞢀", "nggo:": "𞢁", "nggɔ:": "𞢂", "gi": "𞢃", "ga": "𞢄", "gu": "𞢅", "ge": "𞢆", "guɛi": "𞢇", "guan": "𞢈", "ngɛn": "𞢉", "ngɔn": "𞢊", "nguan": "𞢋", "pi": "𞢌", "pa": "𞢍", "pu": "𞢎", "pe": "𞢏", "pɛ": "𞢐", "po": "𞢑", "pɔ": "𞢒", "mbi": "𞢓", "mba": "𞢔", "mbu": "𞢕", "mbe": "𞢖", "mbɛ": "𞢘", "mbo": "𞢙", "mbɔ": "𞢚", "mbuu": "𞢛", "mbɛ:": "𞢜", "mbo:": "𞢝", "mbɔ:": "𞢞", "kpi": "𞢟", "kpa": "𞢠", "kpu": "𞢡", "kpe": "𞢢", "kpɛ": "𞢣", "kpo": "𞢤", "kpɔ": "𞢥", "gbi": "𞢦", "gba": "𞢧", "gbu": "𞢨", "gbe": "𞢩", "gbɛ": "𞢪", "gbo": "𞢫", "gbɔ": "𞢬", "ra": "𞢭", "ndi": "𞢮", "nda": "𞢯", "ndu": "𞢰", "nde": "𞢱", "ndɛ": "𞢲", "ndo": "𞢳", "ndɔ": "𞢴", "nja": "𞢵", "nju": "𞢶", "nje": "𞢷", "njo": "𞢸", "vi": "𞢹", "va": "𞢺", "vu": "𞢻", "ve": "𞢼", "vɛ": "𞢽", "vo": "𞢾", "vɔ": "𞢿", "nyin": "𞣀", "nyan": "𞣁", "nyun": "𞣂", "nyɛn": "𞣃", "nyɔn": "𞣄", "1": "𞣇", "2": "𞣈", "3": "𞣉", "4": "𞣊", "5": "𞣋", "6": "𞣌", "7": "𞣍", "8": "𞣎", "9": "𞣏", "ke'": "𞠄", "ko'": "𞠆", "we'": "𞠌", "wo'": "𞠎", "we'i": "𞠐", "wve'": "𞠓", "me'n": "𞠗", "mo'n": "𞠘", "mue'n": "𞠚", "be'": "𞠟", "bo'": "𞠡", "e'": "𞠦", "o'": "𞠨", "e'i": "𞠩", "e'n": "𞠭", "se'": "𞠲", "so'": "𞠴", "le'": "𞠺", "lo'": "𞠼", "le':": "𞠽", "do'": "𞡃", "te'": "𞡈", "to'": "𞡊", "je'": "𞡏", "jo'": "𞡑", "jo':": "𞡒", "ye'": "𞡗", "yo'": "𞡙", "fe'": "𞡞", "fo'": "𞡠", "ne'n": "𞡦", "no'n": "𞡧", "he'": "𞡬", "ho'": "𞡮", "he'n": "𞡴", "ho'n": "𞡵", "ngge'": "𞡻", "nggo'": "𞡽", "ngge':": "𞢀", "nggo':": "𞢂", "gue'i": "𞢇", "nge'n": "𞢉", "ngo'n": "𞢊", "pe'": "𞢐", "po'": "𞢒", "mbe'": "𞢘", "mbo'": "𞢚", "mbe':": "𞢜", "mbo':": "𞢞", "kpe'": "𞢣", "kpo'": "𞢥", "gbe'": "𞢪", "gbo'": "𞢬", "nde'": "𞢲", "ndo'": "𞢴", "ve'": "𞢽", "vo'": "𞢿", "nye'n": "𞣃", "nyo'n": "𞣄"} };

/* ---------- Medefaidrin ---------- */
const MD_KEYS = { m:0, s:1, v:2, w:3, atiu:4, z:5, kp:6, p:7, t:8, g:9, f:10, i:11, k:12, a:13, j:14, e:15,
  b:16, c:17, u:18, yu:19, l:20, q:21, hp:22, ny:23, x:24, d:25, oe:26, n:27, r:28, o:29, ai:30, y:31 };
const MD_SORTED = Object.keys(MD_KEYS).sort((a, b) => b.length - a.length);
SCHEMES.med = { group:"", label:"Medefaidrin", type:"medef",
  map: Object.fromEntries(Object.entries(MD_KEYS).map(([k, i]) => [k, String.fromCodePoint(0x16E60 + i, 0x16E40 + i)])) };
function convertMedef(text) {
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCodePoint(0x16E80 + Number(c)); i++; continue; }
    const k = MD_SORTED.find(k => k.split("").every((ch, j) => t[i + j] === ch));
    if (k) {
      const upper = src[i] !== t[i];
      out += String.fromCodePoint((upper ? 0x16E40 : 0x16E60) + MD_KEYS[k]);
      i += k.length; continue;
    }
    out += src[i]; i++;
  }
  return out.replace(/,(?=\s|$)/g, "\u{16E97}").replace(/\.(?=\s|$)/g, "\u{16E98}");
}

/* ---------- Meroitisch ---------- */
SCHEMES.mrc = { group:"", label:"Meroitisch (Kursiv)", noCase:true, rtl:true, map: {"a": "𐦠", "e": "𐦡", "i": "𐦢", "o": "𐦣", "ya": "𐦤", "wa": "𐦥", "ba": "𐦦", "pa": "𐦧", "ma": "𐦨", "na": "𐦩", "ne": "𐦪", "ra": "𐦫", "la": "𐦬", "kha": "𐦭", "hha": "𐦮", "sa": "𐦯", "sa2": "𐦰", "se": "𐦱", "ka": "𐦲", "qa": "𐦳", "ta": "𐦴", "te": "𐦵", "to": "𐦶", "da": "𐦷", "y": "𐦤", "w": "𐦥", "b": "𐦦", "p": "𐦧", "m": "𐦨", "n": "𐦩", "ñ": "𐦪", "r": "𐦫", "l": "𐦬", "kh": "𐦭", "h": "𐦮", "s": "𐦯", "sh": "𐦱", "š": "𐦱", "k": "𐦲", "q": "𐦳", "t": "𐦴", "d": "𐦷"} };
SCHEMES.mrh = { group:"", label:"Meroitisch (Hieroglyphen)", noCase:true, rtl:true, map: {"a": "𐦀", "e": "𐦁", "i": "𐦂", "o": "𐦃", "ya": "𐦄", "wa": "𐦅", "ba": "𐦆", "ba2": "𐦇", "pa": "𐦈", "ma": "𐦉", "na": "𐦊", "na2": "𐦋", "ne": "𐦌", "ne2": "𐦍", "ra": "𐦎", "ra2": "𐦏", "la": "𐦐", "kha": "𐦑", "hha": "𐦒", "sa": "𐦓", "sa2": "𐦔", "se": "𐦕", "ka": "𐦖", "qa": "𐦗", "ta": "𐦘", "ta2": "𐦙", "te": "𐦚", "te2": "𐦛", "to": "𐦜", "da": "𐦝", "y": "𐦄", "w": "𐦅", "b": "𐦆", "p": "𐦈", "m": "𐦉", "n": "𐦊", "ñ": "𐦌", "r": "𐦎", "l": "𐦐", "kh": "𐦑", "h": "𐦒", "s": "𐦓", "sh": "𐦕", "š": "𐦕", "k": "𐦖", "q": "𐦗", "t": "𐦘", "d": "𐦝"} };

/* ---------- Ägyptische Hieroglyphen ---------- */
const EGY = {"gard": {"A1": "𓀀", "A2": "𓀁", "A3": "𓀂", "A4": "𓀃", "A5": "𓀄", "A5A": "𓀅", "A6": "𓀆", "A6A": "𓀇", "A6B": "𓀈", "A7": "𓀉", "A8": "𓀊", "A9": "𓀋", "A10": "𓀌", "A11": "𓀍", "A12": "𓀎", "A13": "𓀏", "A14": "𓀐", "A14A": "𓀑", "A15": "𓀒", "A16": "𓀓", "A17": "𓀔", "A17A": "𓀕", "A18": "𓀖", "A19": "𓀗", "A20": "𓀘", "A21": "𓀙", "A22": "𓀚", "A23": "𓀛", "A24": "𓀜", "A25": "𓀝", "A26": "𓀞", "A27": "𓀟", "A28": "𓀠", "A29": "𓀡", "A30": "𓀢", "A31": "𓀣", "A32": "𓀤", "A32A": "𓀥", "A33": "𓀦", "A34": "𓀧", "A35": "𓀨", "A36": "𓀩", "A37": "𓀪", "A38": "𓀫", "A39": "𓀬", "A40": "𓀭", "A40A": "𓀮", "A41": "𓀯", "A42": "𓀰", "A42A": "𓀱", "A43": "𓀲", "A43A": "𓀳", "A44": "𓀴", "A45": "𓀵", "A45A": "𓀶", "A46": "𓀷", "A47": "𓀸", "A48": "𓀹", "A49": "𓀺", "A50": "𓀻", "A51": "𓀼", "A52": "𓀽", "A53": "𓀾", "A54": "𓀿", "A55": "𓁀", "A56": "𓁁", "A57": "𓁂", "A58": "𓁃", "A59": "𓁄", "A60": "𓁅", "A61": "𓁆", "A62": "𓁇", "A63": "𓁈", "A64": "𓁉", "A65": "𓁊", "A66": "𓁋", "A67": "𓁌", "A68": "𓁍", "A69": "𓁎", "A70": "𓁏", "B1": "𓁐", "B2": "𓁑", "B3": "𓁒", "B4": "𓁓", "B5": "𓁔", "B5A": "𓁕", "B6": "𓁖", "B7": "𓁗", "B8": "𓁘", "B9": "𓁙", "C1": "𓁚", "C2": "𓁛", "C2A": "𓁜", "C2B": "𓁝", "C2C": "𓁞", "C3": "𓁟", "C4": "𓁠", "C5": "𓁡", "C6": "𓁢", "C7": "𓁣", "C8": "𓁤", "C9": "𓁥", "C10": "𓁦", "C10A": "𓁧", "C11": "𓁨", "C12": "𓁩", "C13": "𓁪", "C14": "𓁫", "C15": "𓁬", "C16": "𓁭", "C17": "𓁮", "C18": "𓁯", "C19": "𓁰", "C20": "𓁱", "C21": "𓁲", "C22": "𓁳", "C23": "𓁴", "C24": "𓁵", "D1": "𓁶", "D2": "𓁷", "D3": "𓁸", "D4": "𓁹", "D5": "𓁺", "D6": "𓁻", "D7": "𓁼", "D8": "𓁽", "D8A": "𓁾", "D9": "𓁿", "D10": "𓂀", "D11": "𓂁", "D12": "𓂂", "D13": "𓂃", "D14": "𓂄", "D15": "𓂅", "D16": "𓂆", "D17": "𓂇", "D18": "𓂈", "D19": "𓂉", "D20": "𓂊", "D21": "𓂋", "D22": "𓂌", "D23": "𓂍", "D24": "𓂎", "D25": "𓂏", "D26": "𓂐", "D27": "𓂑", "D27A": "𓂒", "D28": "𓂓", "D29": "𓂔", "D30": "𓂕", "D31": "𓂖", "D31A": "𓂗", "D32": "𓂘", "D33": "𓂙", "D34": "𓂚", "D34A": "𓂛", "D35": "𓂜", "D36": "𓂝", "D37": "𓂞", "D38": "𓂟", "D39": "𓂠", "D40": "𓂡", "D41": "𓂢", "D42": "𓂣", "D43": "𓂤", "D44": "𓂥", "D45": "𓂦", "D46": "𓂧", "D46A": "𓂨", "D47": "𓂩", "D48": "𓂪", "D48A": "𓂫", "D49": "𓂬", "D50": "𓂭", "D50A": "𓂮", "D50B": "𓂯", "D50C": "𓂰", "D50D": "𓂱", "D50E": "𓂲", "D50F": "𓂳", "D50G": "𓂴", "D50H": "𓂵", "D50I": "𓂶", "D51": "𓂷", "D52": "𓂸", "D52A": "𓂹", "D53": "𓂺", "D54": "𓂻", "D54A": "𓂼", "D55": "𓂽", "D56": "𓂾", "D57": "𓂿", "D58": "𓃀", "D59": "𓃁", "D60": "𓃂", "D61": "𓃃", "D62": "𓃄", "D63": "𓃅", "D64": "𓃆", "D65": "𓃇", "D66": "𓃈", "D67": "𓃉", "D67A": "𓃊", "D67B": "𓃋", "D67C": "𓃌", "D67D": "𓃍", "D67E": "𓃎", "D67F": "𓃏", "D67G": "𓃐", "D67H": "𓃑", "E1": "𓃒", "E2": "𓃓", "E3": "𓃔", "E4": "𓃕", "E5": "𓃖", "E6": "𓃗", "E7": "𓃘", "E8": "𓃙", "E8A": "𓃚", "E9": "𓃛", "E9A": "𓃜", "E10": "𓃝", "E11": "𓃞", "E12": "𓃟", "E13": "𓃠", "E14": "𓃡", "E15": "𓃢", "E16": "𓃣", "E16A": "𓃤", "E17": "𓃥", "E17A": "𓃦", "E18": "𓃧", "E19": "𓃨", "E20": "𓃩", "E20A": "𓃪", "E21": "𓃫", "E22": "𓃬", "E23": "𓃭", "E24": "𓃮", "E25": "𓃯", "E26": "𓃰", "E27": "𓃱", "E28": "𓃲", "E28A": "𓃳", "E29": "𓃴", "E30": "𓃵", "E31": "𓃶", "E32": "𓃷", "E33": "𓃸", "E34": "𓃹", "E34A": "𓃺", "E36": "𓃻", "E37": "𓃼", "E38": "𓃽", "F1": "𓃾", "F1A": "𓃿", "F2": "𓄀", "F3": "𓄁", "F4": "𓄂", "F5": "𓄃", "F6": "𓄄", "F7": "𓄅", "F8": "𓄆", "F9": "𓄇", "F10": "𓄈", "F11": "𓄉", "F12": "𓄊", "F13": "𓄋", "F13A": "𓄌", "F14": "𓄍", "F15": "𓄎", "F16": "𓄏", "F17": "𓄐", "F18": "𓄑", "F19": "𓄒", "F20": "𓄓", "F21": "𓄔", "F21A": "𓄕", "F22": "𓄖", "F23": "𓄗", "F24": "𓄘", "F25": "𓄙", "F26": "𓄚", "F27": "𓄛", "F28": "𓄜", "F29": "𓄝", "F30": "𓄞", "F31": "𓄟", "F31A": "𓄠", "F32": "𓄡", "F33": "𓄢", "F34": "𓄣", "F35": "𓄤", "F36": "𓄥", "F37": "𓄦", "F37A": "𓄧", "F38": "𓄨", "F38A": "𓄩", "F39": "𓄪", "F40": "𓄫", "F41": "𓄬", "F42": "𓄭", "F43": "𓄮", "F44": "𓄯", "F45": "𓄰", "F45A": "𓄱", "F46": "𓄲", "F46A": "𓄳", "F47": "𓄴", "F47A": "𓄵", "F48": "𓄶", "F49": "𓄷", "F50": "𓄸", "F51": "𓄹", "F51A": "𓄺", "F51B": "𓄻", "F51C": "𓄼", "F52": "𓄽", "F53": "𓄾", "G1": "𓄿", "G2": "𓅀", "G3": "𓅁", "G4": "𓅂", "G5": "𓅃", "G6": "𓅄", "G6A": "𓅅", "G7": "𓅆", "G7A": "𓅇", "G7B": "𓅈", "G8": "𓅉", "G9": "𓅊", "G10": "𓅋", "G11": "𓅌", "G11A": "𓅍", "G12": "𓅎", "G13": "𓅏", "G14": "𓅐", "G15": "𓅑", "G16": "𓅒", "G17": "𓅓", "G18": "𓅔", "G19": "𓅕", "G20": "𓅖", "G20A": "𓅗", "G21": "𓅘", "G22": "𓅙", "G23": "𓅚", "G24": "𓅛", "G25": "𓅜", "G26": "𓅝", "G26A": "𓅞", "G27": "𓅟", "G28": "𓅠", "G29": "𓅡", "G30": "𓅢", "G31": "𓅣", "G32": "𓅤", "G33": "𓅥", "G34": "𓅦", "G35": "𓅧", "G36": "𓅨", "G36A": "𓅩", "G37": "𓅪", "G37A": "𓅫", "G38": "𓅬", "G39": "𓅭", "G40": "𓅮", "G41": "𓅯", "G42": "𓅰", "G43": "𓅱", "G43A": "𓅲", "G44": "𓅳", "G45": "𓅴", "G45A": "𓅵", "G46": "𓅶", "G47": "𓅷", "G48": "𓅸", "G49": "𓅹", "G50": "𓅺", "G51": "𓅻", "G52": "𓅼", "G53": "𓅽", "G54": "𓅾", "H1": "𓅿", "H2": "𓆀", "H3": "𓆁", "H4": "𓆂", "H5": "𓆃", "H6": "𓆄", "H6A": "𓆅", "H7": "𓆆", "H8": "𓆇", "I1": "𓆈", "I2": "𓆉", "I3": "𓆊", "I4": "𓆋", "I5": "𓆌", "I5A": "𓆍", "I6": "𓆎", "I7": "𓆏", "I8": "𓆐", "I9": "𓆑", "I9A": "𓆒", "I10": "𓆓", "I10A": "𓆔", "I11": "𓆕", "I11A": "𓆖", "I12": "𓆗", "I13": "𓆘", "I14": "𓆙", "I15": "𓆚", "K1": "𓆛", "K2": "𓆜", "K3": "𓆝", "K4": "𓆞", "K5": "𓆟", "K6": "𓆠", "K7": "𓆡", "K8": "𓆢", "L1": "𓆣", "L2": "𓆤", "L2A": "𓆥", "L3": "𓆦", "L4": "𓆧", "L5": "𓆨", "L6": "𓆩", "L6A": "𓆪", "L7": "𓆫", "L8": "𓆬", "M1": "𓆭", "M1A": "𓆮", "M1B": "𓆯", "M2": "𓆰", "M3": "𓆱", "M3A": "𓆲", "M4": "𓆳", "M5": "𓆴", "M6": "𓆵", "M7": "𓆶", "M8": "𓆷", "M9": "𓆸", "M10": "𓆹", "M10A": "𓆺", "M11": "𓆻", "M12": "𓆼", "M12A": "𓆽", "M12B": "𓆾", "M12C": "𓆿", "M12D": "𓇀", "M12E": "𓇁", "M12F": "𓇂", "M12G": "𓇃", "M12H": "𓇄", "M13": "𓇅", "M14": "𓇆", "M15": "𓇇", "M15A": "𓇈", "M16": "𓇉", "M16A": "𓇊", "M17": "𓇋", "M17A": "𓇌", "M18": "𓇍", "M19": "𓇎", "M20": "𓇏", "M21": "𓇐", "M22": "𓇑", "M22A": "𓇒", "M23": "𓇓", "M24": "𓇔", "M24A": "𓇕", "M25": "𓇖", "M26": "𓇗", "M27": "𓇘", "M28": "𓇙", "M28A": "𓇚", "M29": "𓇛", "M30": "𓇜", "M31": "𓇝", "M31A": "𓇞", "M32": "𓇟", "M33": "𓇠", "M33A": "𓇡", "M33B": "𓇢", "M34": "𓇣", "M35": "𓇤", "M36": "𓇥", "M37": "𓇦", "M38": "𓇧", "M39": "𓇨", "M40": "𓇩", "M40A": "𓇪", "M41": "𓇫", "M42": "𓇬", "M43": "𓇭", "M44": "𓇮", "N1": "𓇯", "N2": "𓇰", "N3": "𓇱", "N4": "𓇲", "N5": "𓇳", "N6": "𓇴", "N7": "𓇵", "N8": "𓇶", "N9": "𓇷", "N10": "𓇸", "N11": "𓇹", "N12": "𓇺", "N13": "𓇻", "N14": "𓇼", "N15": "𓇽", "N16": "𓇾", "N17": "𓇿", "N18": "𓈀", "N18A": "𓈁", "N18B": "𓈂", "N19": "𓈃", "N20": "𓈄", "N21": "𓈅", "N22": "𓈆", "N23": "𓈇", "N24": "𓈈", "N25": "𓈉", "N25A": "𓈊", "N26": "𓈋", "N27": "𓈌", "N28": "𓈍", "N29": "𓈎", "N30": "𓈏", "N31": "𓈐", "N32": "𓈑", "N33": "𓈒", "N33A": "𓈓", "N34": "𓈔", "N34A": "𓈕", "N35": "𓈖", "N35A": "𓈗", "N36": "𓈘", "N37": "𓈙", "N37A": "𓈚", "N38": "𓈛", "N39": "𓈜", "N40": "𓈝", "N41": "𓈞", "N42": "𓈟", "O1": "𓉐", "O1A": "𓉑", "O2": "𓉒", "O3": "𓉓", "O4": "𓉔", "O5": "𓉕", "O5A": "𓉖", "O6": "𓉗", "O6A": "𓉘", "O6B": "𓉙", "O6C": "𓉚", "O6D": "𓉛", "O6E": "𓉜", "O6F": "𓉝", "O7": "𓉞", "O8": "𓉟", "O9": "𓉠", "O10": "𓉡", "O10A": "𓉢", "O10B": "𓉣", "O10C": "𓉤", "O11": "𓉥", "O12": "𓉦", "O13": "𓉧", "O14": "𓉨", "O15": "𓉩", "O16": "𓉪", "O17": "𓉫", "O18": "𓉬", "O19": "𓉭", "O19A": "𓉮", "O20": "𓉯", "O20A": "𓉰", "O21": "𓉱", "O22": "𓉲", "O23": "𓉳", "O24": "𓉴", "O24A": "𓉵", "O25": "𓉶", "O25A": "𓉷", "O26": "𓉸", "O27": "𓉹", "O28": "𓉺", "O29": "𓉻", "O29A": "𓉼", "O30": "𓉽", "O30A": "𓉾", "O31": "𓉿", "O32": "𓊀", "O33": "𓊁", "O33A": "𓊂", "O34": "𓊃", "O35": "𓊄", "O36": "𓊅", "O36A": "𓊆", "O36B": "𓊇", "O36C": "𓊈", "O36D": "𓊉", "O37": "𓊊", "O38": "𓊋", "O39": "𓊌", "O40": "𓊍", "O41": "𓊎", "O42": "𓊏", "O43": "𓊐", "O44": "𓊑", "O45": "𓊒", "O46": "𓊓", "O47": "𓊔", "O48": "𓊕", "O49": "𓊖", "O50": "𓊗", "O50A": "𓊘", "O50B": "𓊙", "O51": "𓊚", "P1": "𓊛", "P1A": "𓊜", "P2": "𓊝", "P3": "𓊞", "P3A": "𓊟", "P4": "𓊠", "P5": "𓊡", "P6": "𓊢", "P7": "𓊣", "P8": "𓊤", "P9": "𓊥", "P10": "𓊦", "P11": "𓊧", "Q1": "𓊨", "Q2": "𓊩", "Q3": "𓊪", "Q4": "𓊫", "Q5": "𓊬", "Q6": "𓊭", "Q7": "𓊮", "R1": "𓊯", "R2": "𓊰", "R2A": "𓊱", "R3": "𓊲", "R3A": "𓊳", "R3B": "𓊴", "R4": "𓊵", "R5": "𓊶", "R6": "𓊷", "R7": "𓊸", "R8": "𓊹", "R9": "𓊺", "R10": "𓊻", "R10A": "𓊼", "R11": "𓊽", "R12": "𓊾", "R13": "𓊿", "R14": "𓋀", "R15": "𓋁", "R16": "𓋂", "R16A": "𓋃", "R17": "𓋄", "R18": "𓋅", "R19": "𓋆", "R20": "𓋇", "R21": "𓋈", "R22": "𓋉", "R23": "𓋊", "R24": "𓋋", "R25": "𓋌", "R26": "𓋍", "R27": "𓋎", "R28": "𓋏", "R29": "𓋐", "S1": "𓋑", "S2": "𓋒", "S2A": "𓋓", "S3": "𓋔", "S4": "𓋕", "S5": "𓋖", "S6": "𓋗", "S6A": "𓋘", "S7": "𓋙", "S8": "𓋚", "S9": "𓋛", "S10": "𓋜", "S11": "𓋝", "S12": "𓋞", "S13": "𓋟", "S14": "𓋠", "S14A": "𓋡", "S14B": "𓋢", "S15": "𓋣", "S16": "𓋤", "S17": "𓋥", "S17A": "𓋦", "S18": "𓋧", "S19": "𓋨", "S20": "𓋩", "S21": "𓋪", "S22": "𓋫", "S23": "𓋬", "S24": "𓋭", "S25": "𓋮", "S26": "𓋯", "S26A": "𓋰", "S26B": "𓋱", "S27": "𓋲", "S28": "𓋳", "S29": "𓋴", "S30": "𓋵", "S31": "𓋶", "S32": "𓋷", "S33": "𓋸", "S34": "𓋹", "S35": "𓋺", "S35A": "𓋻", "S36": "𓋼", "S37": "𓋽", "S38": "𓋾", "S39": "𓋿", "S40": "𓌀", "S41": "𓌁", "S42": "𓌂", "S43": "𓌃", "S44": "𓌄", "S45": "𓌅", "S46": "𓌆", "T1": "𓌇", "T2": "𓌈", "T3": "𓌉", "T3A": "𓌊", "T4": "𓌋", "T5": "𓌌", "T6": "𓌍", "T7": "𓌎", "T7A": "𓌏", "T8": "𓌐", "T8A": "𓌑", "T9": "𓌒", "T9A": "𓌓", "T10": "𓌔", "T11": "𓌕", "T11A": "𓌖", "T12": "𓌗", "T13": "𓌘", "T14": "𓌙", "T15": "𓌚", "T16": "𓌛", "T16A": "𓌜", "T17": "𓌝", "T18": "𓌞", "T19": "𓌟", "T20": "𓌠", "T21": "𓌡", "T22": "𓌢", "T23": "𓌣", "T24": "𓌤", "T25": "𓌥", "T26": "𓌦", "T27": "𓌧", "T28": "𓌨", "T29": "𓌩", "T30": "𓌪", "T31": "𓌫", "T32": "𓌬", "T32A": "𓌭", "T33": "𓌮", "T33A": "𓌯", "T34": "𓌰", "T35": "𓌱", "T36": "𓌲", "U1": "𓌳", "U2": "𓌴", "U3": "𓌵", "U4": "𓌶", "U5": "𓌷", "U6": "𓌸", "U6A": "𓌹", "U6B": "𓌺", "U7": "𓌻", "U8": "𓌼", "U9": "𓌽", "U10": "𓌾", "U11": "𓌿", "U12": "𓍀", "U13": "𓍁", "U14": "𓍂", "U15": "𓍃", "U16": "𓍄", "U17": "𓍅", "U18": "𓍆", "U19": "𓍇", "U20": "𓍈", "U21": "𓍉", "U22": "𓍊", "U23": "𓍋", "U23A": "𓍌", "U24": "𓍍", "U25": "𓍎", "U26": "𓍏", "U27": "𓍐", "U28": "𓍑", "U29": "𓍒", "U29A": "𓍓", "U30": "𓍔", "U31": "𓍕", "U32": "𓍖", "U32A": "𓍗", "U33": "𓍘", "U34": "𓍙", "U35": "𓍚", "U36": "𓍛", "U37": "𓍜", "U38": "𓍝", "U39": "𓍞", "U40": "𓍟", "U41": "𓍠", "U42": "𓍡", "V1": "𓍢", "V1A": "𓍣", "V1B": "𓍤", "V1C": "𓍥", "V1D": "𓍦", "V1E": "𓍧", "V1F": "𓍨", "V1G": "𓍩", "V1H": "𓍪", "V1I": "𓍫", "V2": "𓍬", "V2A": "𓍭", "V3": "𓍮", "V4": "𓍯", "V5": "𓍰", "V6": "𓍱", "V7": "𓍲", "V7A": "𓍳", "V7B": "𓍴", "V8": "𓍵", "V9": "𓍶", "V10": "𓍷", "V11": "𓍸", "V11A": "𓍹", "V11B": "𓍺", "V11C": "𓍻", "V12": "𓍼", "V12A": "𓍽", "V12B": "𓍾", "V13": "𓍿", "V14": "𓎀", "V15": "𓎁", "V16": "𓎂", "V17": "𓎃", "V18": "𓎄", "V19": "𓎅", "V20": "𓎆", "V20A": "𓎇", "V20B": "𓎈", "V20C": "𓎉", "V20D": "𓎊", "V20E": "𓎋", "V20F": "𓎌", "V20G": "𓎍", "V20H": "𓎎", "V20I": "𓎏", "V20J": "𓎐", "V20K": "𓎑", "V20L": "𓎒", "V21": "𓎓", "V22": "𓎔", "V23": "𓎕", "V23A": "𓎖", "V24": "𓎗", "V25": "𓎘", "V26": "𓎙", "V27": "𓎚", "V28": "𓎛", "V28A": "𓎜", "V29": "𓎝", "V29A": "𓎞", "V30": "𓎟", "V30A": "𓎠", "V31": "𓎡", "V31A": "𓎢", "V32": "𓎣", "V33": "𓎤", "V33A": "𓎥", "V34": "𓎦", "V35": "𓎧", "V36": "𓎨", "V37": "𓎩", "V37A": "𓎪", "V38": "𓎫", "V39": "𓎬", "V40": "𓎭", "V40A": "𓎮", "W1": "𓎯", "W2": "𓎰", "W3": "𓎱", "W3A": "𓎲", "W4": "𓎳", "W5": "𓎴", "W6": "𓎵", "W7": "𓎶", "W8": "𓎷", "W9": "𓎸", "W9A": "𓎹", "W10": "𓎺", "W10A": "𓎻", "W11": "𓎼", "W12": "𓎽", "W13": "𓎾", "W14": "𓎿", "W14A": "𓏀", "W15": "𓏁", "W16": "𓏂", "W17": "𓏃", "W17A": "𓏄", "W18": "𓏅", "W18A": "𓏆", "W19": "𓏇", "W20": "𓏈", "W21": "𓏉", "W22": "𓏊", "W23": "𓏋", "W24": "𓏌", "W24A": "𓏍", "W25": "𓏎", "X1": "𓏏", "X2": "𓏐", "X3": "𓏑", "X4": "𓏒", "X4A": "𓏓", "X4B": "𓏔", "X5": "𓏕", "X6": "𓏖", "X6A": "𓏗", "X7": "𓏘", "X8": "𓏙", "X8A": "𓏚", "Y1": "𓏛", "Y1A": "𓏜", "Y2": "𓏝", "Y3": "𓏞", "Y4": "𓏟", "Y5": "𓏠", "Y6": "𓏡", "Y7": "𓏢", "Y8": "𓏣", "Z1": "𓏤", "Z2": "𓏥", "Z2A": "𓏦", "Z2B": "𓏧", "Z2C": "𓏨", "Z2D": "𓏩", "Z3": "𓏪", "Z3A": "𓏫", "Z3B": "𓏬", "Z4": "𓏭", "Z4A": "𓏮", "Z5": "𓏯", "Z5A": "𓏰", "Z6": "𓏱", "Z7": "𓏲", "Z8": "𓏳", "Z9": "𓏴", "Z10": "𓏵", "Z11": "𓏶", "Z12": "𓏷", "Z13": "𓏸", "Z14": "𓏹", "Z15": "𓏺", "Z15A": "𓏻", "Z15B": "𓏼", "Z15C": "𓏽", "Z15D": "𓏾", "Z15E": "𓏿", "Z15F": "𓐀", "Z15G": "𓐁", "Z15H": "𓐂", "Z15I": "𓐃", "Z16": "𓐄", "Z16A": "𓐅", "Z16B": "𓐆", "Z16C": "𓐇", "Z16D": "𓐈", "Z16E": "𓐉", "Z16F": "𓐊", "Z16G": "𓐋", "Z16H": "𓐌", "Aa1": "𓐍", "Aa2": "𓐎", "Aa3": "𓐏", "Aa4": "𓐐", "Aa5": "𓐑", "Aa6": "𓐒", "Aa7": "𓐓", "Aa7A": "𓐔", "Aa7B": "𓐕", "Aa8": "𓐖", "Aa9": "𓐗", "Aa10": "𓐘", "Aa11": "𓐙", "Aa12": "𓐚", "Aa13": "𓐛", "Aa14": "𓐜", "Aa15": "𓐝", "Aa16": "𓐞", "Aa17": "𓐟", "Aa18": "𓐠", "Aa19": "𓐡", "Aa20": "𓐢", "Aa21": "𓐣", "Aa22": "𓐤", "Aa23": "𓐥", "Aa24": "𓐦", "Aa25": "𓐧", "Aa26": "𓐨", "Aa27": "𓐩", "Aa28": "𓐪", "Aa29": "𓐫", "Aa30": "𓐬", "Aa31": "𓐭", "Aa32": "𓐮", "V11D": "𓐯"}, "uni": {"A": "𓄿", "i": "𓇋", "j": "𓇋", "a": "𓂝", "w": "𓅱", "b": "𓃀", "p": "𓊪", "f": "𓆑", "m": "𓅓", "n": "𓈖", "r": "𓂋", "h": "𓉔", "H": "𓎛", "x": "𓐍", "X": "𓄡", "s": "𓋴", "S": "𓈙", "q": "𓈎", "k": "𓎡", "g": "𓎼", "t": "𓏏", "T": "𓍿", "d": "𓂧", "D": "𓆓", "z": "𓊃", "ꜣ": "𓄿", "ꜥ": "𓂝", "ỉ": "𓇋", "ꞽ": "𓇋", "ḥ": "𓎛", "ḫ": "𓐍", "ẖ": "𓄡", "š": "𓈙", "ṯ": "𓍿", "ḏ": "𓆓", "y": "𓇋𓇋"}, "words": {"anx": "𓋹", "nfr": "𓄤", "ra": "𓇳", "nb": "𓎟", "nTr": "𓊹", "Htp": "𓊵𓏏𓊪", "imn": "𓇋𓏠𓈖", "Hr": "𓁷𓂋", "zA": "𓅭", "xpr": "𓆣", "mn": "𓏠𓈖", "ib": "𓄣"}};
SCHEMES.egy = { group:"", label:"Ägyptische Hieroglyphen", type:"egypt",
  map: Object.assign({}, EGY.uni, EGY.words) };
function convertEgypt(text) {
  return text.normalize("NFC").split(/(\s+)/).map(tok => {
    if (!tok || /^\s+$/.test(tok)) return tok;
    return tok.split(/([-:*\\])/).map(p => {
      if (p === "-" || p === ":" || p === "*" || p === "\\") return "";
      /* Satzzeichen am Ende (X1:Q3, oder nb.) gehören nicht zum Code oder Wort */
      const pm = /^(.*?)([.,;!?]+)$/.exec(p), core = pm ? pm[1] : p, tail = pm ? pm[2] : "";
      if (EGY.words[core]) return EGY.words[core] + tail;
      if (/^(Aa|[A-Z])\d+[A-Z]{0,2}$/.test(core) && EGY.gard[core]) return EGY.gard[core] + tail;
      return Array.from(p).map(c => EGY.uni[c] || c).join("");
    }).join("");
  }).join("");
}

/* ---------- Philippinische Schriften ---------- */
const PH_DATA = {"bay": {"cons": {"k": "ᜃ", "g": "ᜄ", "ng": "ᜅ", "t": "ᜆ", "d": "ᜇ", "n": "ᜈ", "p": "ᜉ", "b": "ᜊ", "m": "ᜋ", "y": "ᜌ", "r": "ᜍ", "l": "ᜎ", "w": "ᜏ", "s": "ᜐ", "h": "ᜑ"}, "vow": {"a": "ᜀ", "i": "ᜁ", "u": "ᜂ"}, "si": "ᜒ", "su": "ᜓ", "kill": "᜕"}, "hnn": {"cons": {"k": "ᜣ", "g": "ᜤ", "ng": "ᜥ", "t": "ᜦ", "d": "ᜧ", "n": "ᜨ", "p": "ᜩ", "b": "ᜪ", "m": "ᜫ", "y": "ᜬ", "r": "ᜭ", "l": "ᜮ", "w": "ᜯ", "s": "ᜰ", "h": "ᜱ"}, "vow": {"a": "ᜠ", "i": "ᜡ", "u": "ᜢ"}, "si": "ᜲ", "su": "ᜳ", "kill": "᜴"}, "buh": {"cons": {"k": "ᝃ", "g": "ᝄ", "ng": "ᝅ", "t": "ᝆ", "d": "ᝇ", "n": "ᝈ", "p": "ᝉ", "b": "ᝊ", "m": "ᝋ", "y": "ᝌ", "r": "ᝍ", "l": "ᝎ", "w": "ᝏ", "s": "ᝐ", "h": "ᝑ"}, "vow": {"a": "ᝀ", "i": "ᝁ", "u": "ᝂ"}, "si": "ᝒ", "su": "ᝓ", "kill": ""}, "tbw": {"cons": {"k": "ᝣ", "g": "ᝤ", "ng": "ᝥ", "t": "ᝦ", "d": "ᝧ", "n": "ᝨ", "p": "ᝩ", "b": "ᝪ", "m": "ᝫ", "y": "ᝬ", "r": "ᝧ", "l": "ᝮ", "w": "ᝯ", "s": "ᝰ", "h": null}, "vow": {"a": "ᝠ", "i": "ᝡ", "u": "ᝢ"}, "si": "ᝲ", "su": "ᝳ", "kill": ""}};
const PH_LABEL = { bay:"Baybayin (Tagalog)", hnn:"Hanunó'o (Mangyan)", buh:"Buhid (Mangyan)", tbw:"Tagbanwa" };
const PH_ALIAS = { c:"k", q:"k", f:"p", v:"b", z:"s" };
for (const id in PH_DATA) {
  const d = PH_DATA[id], map = {};
  for (const c in d.cons) for (const v of ["a", "i", "u"]) {
    if (!d.cons[c]) continue;
    map[c + (v === "a" ? "a" : v)] = d.cons[c] + (v === "i" ? d.si : v === "u" ? d.su : "");
  }
  map.a = d.vow.a; map.i = d.vow.i; map.u = d.vow.u;
  map.e = d.vow.i; map.o = d.vow.u;
  SCHEMES[id] = Object.assign({ group:"", label:PH_LABEL[id], type:"phil", map }, d);
}
function convertPhil(text, id) {
  const d = SCHEMES[id];
  const t = Array.from(text.normalize("NFC").toLowerCase().replace(/ñ/g, "ny"));
  const isV = (c) => !!c && "aeiou".includes(c);
  const vsign = (v) => (v === "i" || v === "e") ? d.si : (v === "o" || v === "u") ? d.su : "";
  const vlet = (v) => (v === "i" || v === "e") ? d.vow.i : (v === "o" || v === "u") ? d.vow.u : d.vow.a;
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (isV(c)) { out += vlet(c); i++; continue; }
    let key = null;
    if (c === "n" && t[i + 1] === "g") key = "ng";
    else if (d.cons[c] !== undefined) key = c;
    else if (PH_ALIAS[c]) key = PH_ALIAS[c];
    if (key === null) {
      if (c === ",") out += "\u1735";
      else if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) out += "\u1736";
      else out += c;
      i++; continue;
    }
    i += (key === "ng" && c === "n") ? 2 : 1;
    const letter = d.cons[key];
    if (letter === null) continue;
    if (key === "n" && t[i] === "y" && isV(t[i + 1])) { out += letter; continue; }
    if (isV(t[i])) { out += letter + vsign(t[i]); i++; }
    else if (d.kill) out += letter + d.kill;
  }
  return out;
}

/* ---------- Javanisch, Balinesisch, Sundanesisch, Rejang, Lontara ---------- */
const NU_DATA = {"jv": {"cons": {"k": "ꦏ", "g": "ꦒ", "ng": "ꦔ", "c": "ꦕ", "j": "ꦗ", "ny": "ꦚ", "t": "ꦠ", "d": "ꦢ", "n": "ꦤ", "p": "ꦥ", "b": "ꦧ", "m": "ꦩ", "y": "ꦪ", "r": "ꦫ", "l": "ꦭ", "w": "ꦮ", "s": "ꦱ", "h": "ꦲ", "dh": "ꦝ", "th": "ꦛ"}, "murda": {"k": "ꦑ", "g": "ꦓ", "c": "ꦖ", "ny": "ꦘ", "t": "ꦡ", "n": "ꦟ", "p": "ꦦ", "b": "ꦨ", "s": "ꦯ"}, "ind": {"a": "ꦄ", "i": "ꦆ", "u": "ꦈ", "é": "ꦌ", "o": "ꦎ", "ai": "ꦍ", "ii": "ꦇ"}, "sign": {"i": "ꦶ", "ii": "ꦷ", "u": "ꦸ", "uu": "ꦹ", "é": "ꦺ", "o": "ꦺꦴ", "e": "ꦼ", "aa": "ꦴ", "ai": "ꦻ"}, "fin": {"ng": "ꦁ", "r": "ꦂ", "h": "ꦃ"}, "vir": "꧀", "med": {"y": "ꦾ", "r": "ꦿ"}, "dig": 43472, "punct": {",": "꧈", ".": "꧉"}, "indE": ["ꦄ", "ꦼ"]}, "ban": {"cons": {"k": "ᬓ", "g": "ᬕ", "ng": "ᬗ", "c": "ᬘ", "j": "ᬚ", "ny": "ᬜ", "t": "ᬢ", "d": "ᬤ", "n": "ᬦ", "p": "ᬧ", "b": "ᬩ", "m": "ᬫ", "y": "ᬬ", "r": "ᬭ", "l": "ᬮ", "w": "ᬯ", "s": "ᬲ", "h": "ᬳ", "kh": "ᬔ", "gh": "ᬖ", "ch": "ᬙ", "jh": "ᬛ", "th": "ᬣ", "dh": "ᬥ", "ph": "ᬨ", "bh": "ᬪ", "ś": "ᬰ", "ṣ": "ᬱ", "ṭ": "ᬝ", "ḍ": "ᬟ", "ṇ": "ᬡ"}, "murda": {}, "ind": {"a": "ᬅ", "aa": "ᬆ", "i": "ᬇ", "ii": "ᬈ", "u": "ᬉ", "uu": "ᬊ", "é": "ᬏ", "ai": "ᬐ", "o": "ᬑ"}, "sign": {"aa": "ᬵ", "i": "ᬶ", "ii": "ᬷ", "u": "ᬸ", "uu": "ᬹ", "é": "ᬾ", "ai": "ᬿ", "o": "ᭀ", "e": "ᭂ"}, "fin": {"ng": "ᬂ", "r": "ᬃ", "h": "ᬄ"}, "vir": "᭄", "med": {}, "dig": 6992, "punct": {",": "᭞", ".": "᭟"}, "indE": ["ᬅ", "ᭂ"]}, "sun": {"cons": {"k": "ᮊ", "g": "ᮌ", "ng": "ᮍ", "c": "ᮎ", "j": "ᮏ", "ny": "ᮑ", "t": "ᮒ", "d": "ᮓ", "n": "ᮔ", "p": "ᮕ", "b": "ᮘ", "m": "ᮙ", "y": "ᮚ", "r": "ᮛ", "l": "ᮜ", "w": "ᮝ", "s": "ᮞ", "h": "ᮠ", "q": "ᮋ", "f": "ᮖ", "v": "ᮗ", "z": "ᮐ", "x": "ᮟ", "kh": "ᮮ", "sy": "ᮯ"}, "murda": {}, "ind": {"a": "ᮃ", "i": "ᮄ", "u": "ᮅ", "é": "ᮆ", "o": "ᮇ", "e": "ᮈ", "eu": "ᮉ"}, "sign": {"i": "ᮤ", "u": "ᮥ", "é": "ᮦ", "o": "ᮧ", "e": "ᮨ", "eu": "ᮩ"}, "fin": {"ng": "ᮀ", "r": "ᮁ", "h": "ᮂ"}, "vir": "᮪", "med": {"y": "ᮡ", "r": "ᮢ", "l": "ᮣ"}, "dig": 7088, "punct": {}}};
const nuPoints = (start, keys) => { const o = {}; keys.forEach((k, i) => { if (k) o[k] = String.fromCodePoint(start + i); }); return o; };
NU_DATA.rej = { cons: nuPoints(0xA930, ["k", "g", "ng", "t", "d", "n", "p", "b", "m", "c", "j", "ny", "s", "r", "l", "y", "w", "h", "mb", "ngg", "nd", "nj"]), murda: {}, ind: { a: "\uA946" }, sign: { i: "\uA947", u: "\uA948", e: "\uA949", "é": "\uA949", o: "\uA94B", ai: "\uA94A", au: "\uA94C", eu: "\uA94D", ea: "\uA94E" }, fin: { ng: "\uA94F", n: "\uA950", r: "\uA951", h: "\uA952" }, vir: "\uA953", med: {}, dig: null, punct: {} };
NU_DATA.bug = { cons: nuPoints(0x1A00, ["k", "g", "ng", "ngk", "p", "b", "m", "mp", "t", "d", "n", "nr", "c", "j", "ny", "nc", "y", "r", "l", "w", "s", null, "h"]), murda: {}, ind: { a: "\u1A15" }, sign: { i: "\u1A17", u: "\u1A18", "é": "\u1A19", o: "\u1A1A", e: "\u1A1B" }, fin: {}, vir: "", dropCoda: true, med: {}, dig: null, punct: { ",": "\u1A1E", ".": "\u1A1E" } };
const NU_LABEL = { jv:"Javanisch (Hanacaraka)", ban:"Balinesisch", sun:"Sundanesisch", rej:"Rejang", bug:"Lontara (Bugis)" };
const NU_ALL = ["au","ea","eu","ai","aa","ii","uu","ā","ī","ū","a","i","u","é","è","ê","e","o"];
const NU_NORM = { "ā":"aa", "ī":"ii", "ū":"uu", "è":"é", "ê":"e" };
for (const id in NU_DATA) {
  const d = NU_DATA[id];
  d.ckeys = Object.keys(d.cons).sort(byLen);
  d.vtoks = NU_ALL.filter(v => {
    const n = NU_NORM[v] || v;
    return n === "a" || d.sign[n] !== undefined || (n === "e" && d.indE);
  });
  const map = {};
  for (const k in d.cons) map[k + "a"] = d.cons[k];
  for (const v in d.ind) map[v] = d.ind[v];
  for (const k of ["k", "t", "p", "s"]) if (d.cons[k]) for (const v in d.sign) map[k + v] = d.cons[k] + d.sign[v];
  SCHEMES[id] = { group:"", label:NU_LABEL[id], type:"nusa", map };
}
function convertNusa(text, id) {
  const d = NU_DATA[id];
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  const isUp = (i) => src[i] !== t[i];
  const vowelAt = (j) => d.vtoks.find(v => v.split("").every((ch, n) => t[j + n] === ch));
  const medAt = (j) => d.med[t[j]] !== undefined && vowelAt(j + 1) !== undefined;
  const vsign = (v) => { const n = NU_NORM[v] || v; return n === "a" ? "" : (d.sign[n] || ""); };
  let out = "", i = 0, prevSyl = false;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; prevSyl = false; continue; }
    const v = vowelAt(i);
    if (v) {
      const n = NU_NORM[v] || v;
      if (d.ind[n]) out += d.ind[n];
      else if (n === "e" && d.indE) out += d.indE.join("");
      else out += (d.ind.a || "") + (d.sign[n] || "");
      i += v.length; prevSyl = true; continue;
    }
    const key = d.ckeys.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    if (key) {
      let j = i + key.length;
      if (d.fin[key] && prevSyl && !vowelAt(j) && !medAt(j)) { out += d.fin[key]; i = j; prevSyl = false; continue; }
      const letter = (isUp(i) && d.murda[key]) ? d.murda[key] : d.cons[key];
      let med = "";
      if (medAt(j)) { med = d.med[t[j]]; j++; }
      const w = vowelAt(j);
      if (w) { out += letter + med + vsign(w); i = j + w.length; prevSyl = true; }
      else if (d.dropCoda) { i = j; prevSyl = false; }
      else { out += letter + d.vir; i = j; prevSyl = false; }
      continue;
    }
    prevSyl = false;
    if (d.dig != null && /[0-9]/.test(c)) { out += String.fromCodePoint(d.dig + Number(c)); i++; continue; }
    if (d.punct[c] && (c === "," || !t[i + 1] || /\s/.test(t[i + 1]))) { out += d.punct[c]; i++; continue; }
    out += src[i]; i++;
  }
  return out;
}

/* ---------- Batak (Toba): Daten für den nusa-Konverter (siehe 22-nusantara.js) ---------- */
/* Block U+1BC0 bis U+1BFF. */
/* Region und Schriftgruppe trägt src/40f-texts-batak.js ein (REGIONS und SCRIPTGROUPS entstehen erst in 34 und 35). */
NU_DATA.bbc = {
  cons: { p:"ᯇ", f:"ᯇ", v:"ᯇ", b:"ᯅ", t:"ᯖ", d:"ᯑ", j:"ᯐ", z:"ᯐ", k:"ᯂ", q:"ᯂ", h:"ᯂ", g:"ᯎ", s:"ᯘ", c:"ᯚ᯦",
          m:"ᯔ", n:"ᯉ", ng:"ᯝ", ny:"ᯠ", r:"ᯒ", l:"ᯞ", w:"ᯋ", y:"ᯛ" },
  murda: {}, ind: { a:"ᯀ", i:"ᯤ", u:"ᯥ" },
  sign: { i:"ᯪ", u:"ᯮ", e:"ᯩ", "é":"ᯩ", o:"ᯬ" },
  fin: { ng:"ᯰ", h:"ᯱ" }, vir: "᯲", med: {}, dig: null, punct: {}
};
(() => {
  const d = NU_DATA.bbc;
  d.ckeys = Object.keys(d.cons).sort(byLen);
  d.vtoks = NU_ALL.filter(v => {
    const n = NU_NORM[v] || v;
    return n === "a" || d.sign[n] !== undefined;
  });
  const map = {};
  for (const k in d.cons) map[k + "a"] = d.cons[k];
  for (const v in d.ind) map[v] = d.ind[v];
  for (const k of ["k", "t", "p", "s"]) for (const v in d.sign) map[k + v] = d.cons[k] + d.sign[v];
  SCHEMES.bbc = { group:"Südostasien", label:"Batak (Toba)", type:"nusa", map };
})();
/* ---------- Myanmar (Birmanisch) und Khmer ---------- */
const SEA_DATA = {"my": {"cons": {"k": "က", "kh": "ခ", "g": "ဂ", "gh": "ဃ", "ng": "င", "c": "စ", "ch": "ဆ", "j": "ဇ", "jh": "ဈ", "ny": "ဉ", "nny": "ည", "tt": "ဋ", "tth": "ဌ", "dd": "ဍ", "ddh": "ဎ", "nn": "ဏ", "t": "တ", "th": "ထ", "d": "ဒ", "dh": "ဓ", "n": "န", "p": "ပ", "ph": "ဖ", "b": "ဗ", "bh": "ဘ", "m": "မ", "y": "ယ", "r": "ရ", "l": "လ", "w": "ဝ", "s": "သ", "h": "ဟ", "ll": "ဠ", "a": "အ"}, "vow": {"aa": "ာ", "ii": "ီ", "uu": "ူ", "au": "ော", "aw": "ော", "ai": "ဲ", "i": "ိ", "u": "ု", "e": "ေ", "o": "ို", "a": ""}, "fin": {"ng": "င", "ny": "ည", "k": "က", "c": "စ", "t": "တ", "n": "န", "p": "ပ", "m": "မ", "s": "သ"}}, "km": {"cons": {"k": "ក", "kh": "ខ", "ch": "ច", "chh": "ឆ", "dd": "ដ", "tth": "ឋ", "t": "ត", "th": "ថ", "b": "ប", "ph": "ផ", "s": "ស", "h": "ហ", "ll": "ឡ", "q": "អ", "ng": "ង", "K": "គ", "Kh": "ឃ", "Ng": "ង", "J": "ជ", "Jh": "ឈ", "Ny": "ញ", "Dd": "ឌ", "Tth": "ឍ", "Nn": "ណ", "T": "ទ", "Th": "ធ", "N": "ន", "P": "ព", "Ph": "ភ", "M": "ម", "Y": "យ", "R": "រ", "L": "ល", "V": "វ"}, "vow": {"aa": "ា", "i": "ិ", "ii": "ី", "oe": "ឹ", "oee": "ឺ", "u": "ុ", "uu": "ូ", "ua": "ួ", "aoe": "ើ", "oea": "ឿ", "ie": "ៀ", "e": "េ", "ae": "ែ", "ai": "ៃ", "ao": "ោ", "au": "ៅ", "a": "", "o": ""}, "sign": {"@": "ំ", ":": "ះ", "'": "់", "`": "៉", "^": "៊", "~": "៍"}}};
const MY = SEA_DATA.my, KM = SEA_DATA.km;
MY.ckeys = Object.keys(MY.cons).sort(byLen);
MY.vkeys = Object.keys(MY.vow).sort(byLen);
MY.fkeys = Object.keys(MY.fin).sort(byLen);
KM.ckeys = Object.keys(KM.cons).sort(byLen);
KM.vkeys = Object.keys(KM.vow).sort(byLen);
SCHEMES.my = { group:"", label:"Myanmar (Birmanisch)", type:"myanmar",
  map: Object.assign({}, MY.cons, { H:"\u103E", M:"\u1036", "'":"\u1037", ":":"\u1038", "+":"\u1039" }) };
SCHEMES.km = { group:"", label:"Khmer", type:"khmer",
  map: Object.assign({}, KM.cons, { "_":"\u17D2" }, KM.sign) };

function convertMyanmar(text) {
  const src = Array.from(text.normalize("NFC"));
  const t = src.map(c => c.toLowerCase());
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  const vowelAt = (j) => at(MY.vkeys, j);
  const medialAt = (j) => t[j] === "y" || t[j] === "r" || t[j] === "w" || (src[j] === "H");
  const MEDIAL = { y:"\u103B", r:"\u103C", w:"\u103D", h:"\u103E" };
  const ROUND = "ခဂငဒပဝ";
  let out = "", i = 0, prev = false;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { if (t[i + 1] === "+") { out += "+"; i += 2; prev = false; continue; } i++; continue; }
    if (src[i] === "M" && prev) { out += "\u1036"; i++; continue; }
    if (c === "'" && prev) { out += "\u1037"; i++; continue; }
    if (c === ":" && prev) { out += "\u1038"; i++; continue; }
    if (c === "+" && prev) { out += "\u1039"; i++; prev = false; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x1040 + Number(c)); i++; prev = false; continue; }
    if (c === ",") { out += "\u104A"; i++; prev = false; continue; }
    if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) { out += "\u104B"; i++; prev = false; continue; }
    let key = MY.ckeys.find(k => k.split("").every((ch, n) => t[i + n] === ch) && !(k.length > 1 && src.slice(i + 1, i + k.length).includes("H")));
    const v0 = vowelAt(i);
    if (v0 && (!key || key === "a")) key = null;
    if (!key && !v0) { out += src[i]; i++; prev = false; continue; }
    let initial, med = [], vs = "";
    if (key) { initial = MY.cons[key]; i += key.length; }
    else { initial = "အ"; }
    if (key) {
      while (i < t.length && medialAt(i)) {
        const m = src[i] === "H" ? "h" : t[i];
        med.push(MEDIAL[m]); i++;
      }
      med.sort();
    }
    const v = vowelAt(i);
    if (v !== undefined) {
      vs = MY.vow[v]; i += v.length;
      if (v === "aa" && !med.length && ROUND.includes(initial)) vs = "\u102B";
    }
    let fin = "";
    const f = at(MY.fkeys, i);
    if (f) {
      const j = i + f.length;
      if (!vowelAt(j) && !medialAt(j)) { fin = MY.fin[f] + "\u103A"; i = j; }
    }
    out += initial + med.join("") + vs + fin;
    prev = true;
  }
  return out;
}

function convertKhmer(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (c === "_") {
      const k = at(KM.ckeys, i + 1);
      if (k) { out += "\u17D2" + KM.cons[k]; i += 1 + k.length; continue; }
      out += c; i++; continue;
    }
    if (KM.sign[c]) { out += KM.sign[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x17E0 + Number(c)); i++; continue; }
    if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) { out += "\u17D4"; i++; continue; }
    const k = at(KM.ckeys, i);
    if (k) { out += KM.cons[k]; i += k.length; continue; }
    const v = at(KM.vkeys, i);
    if (v) { out += KM.vow[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

/* ---------- New Tai Lue und Tai Tham ---------- */
const TAI_DATA = {"ntl": {"cons": {"q": "ᦀ", "Q": "ᦁ", "k": "ᦂ", "x": "ᦃ", "ng": "ᦄ", "K": "ᦅ", "X": "ᦆ", "Ng": "ᦇ", "ts": "ᦈ", "s": "ᦉ", "y": "ᦊ", "Ts": "ᦋ", "S": "ᦌ", "Y": "ᦍ", "t": "ᦎ", "th": "ᦏ", "n": "ᦐ", "T": "ᦑ", "Th": "ᦒ", "N": "ᦓ", "p": "ᦔ", "ph": "ᦕ", "m": "ᦖ", "P": "ᦗ", "Ph": "ᦘ", "M": "ᦙ", "f": "ᦚ", "v": "ᦛ", "l": "ᦜ", "F": "ᦝ", "V": "ᦞ", "L": "ᦟ", "h": "ᦠ", "d": "ᦡ", "b": "ᦢ", "H": "ᦣ", "D": "ᦤ", "B": "ᦥ", "kv": "ᦦ", "xv": "ᦧ", "Kv": "ᦨ", "Xv": "ᦩ", "sw": "ᦪ", "Sw": "ᦫ"}, "pre": {"e": "ᦵ", "ae": "ᦶ", "o": "ᦷ", "ay": "ᦺ"}, "post": {"aa": "ᦱ", "ii": "ᦲ", "i": "ᦲ", "u": "ᦳ", "uu": "ᦴ", "oa": "ᦸ", "ue": "ᦹ", "aay": "ᦻ", "uy": "ᦼ", "oy": "ᦽ", "oay": "ᦾ", "uey": "ᦿ", "iy": "ᧀ", "a": ""}, "fin": {"v": "ᧁ", "ng": "ᧂ", "n": "ᧃ", "m": "ᧄ", "k": "ᧅ", "d": "ᧆ", "b": "ᧇ"}, "tone": {"^": "ᧈ", "~": "ᧉ"}, "short": "ᦰ"}, "tth": {"cons": {"k": "ᨠ", "kh": "ᨡ", "kx": "ᨢ", "K": "ᨣ", "Kx": "ᨤ", "Kh": "ᨥ", "ng": "ᨦ", "c": "ᨧ", "ch": "ᨨ", "C": "ᨩ", "S": "ᨪ", "Ch": "ᨫ", "ny": "ᨬ", "tt": "ᨭ", "tth": "ᨮ", "dd": "ᨯ", "ddh": "ᨰ", "nn": "ᨱ", "t": "ᨲ", "th": "ᨳ", "T": "ᨴ", "Th": "ᨵ", "n": "ᨶ", "b": "ᨷ", "p": "ᨸ", "ph": "ᨹ", "f": "ᨺ", "P": "ᨻ", "F": "ᨼ", "Ph": "ᨽ", "m": "ᨾ", "y": "ᩀ", "Y": "ᨿ", "r": "ᩁ", "l": "ᩃ", "w": "ᩅ", "sh": "ᩆ", "ss": "ᩇ", "s": "ᩈ", "h": "ᩉ", "H": "ᩌ", "ll": "ᩊ", "q": "ᩋ"}, "vow": {"a": "ᩡ", "aa": "ᩣ", "aA": "ᩤ", "a'": "ᩢ", "i": "ᩥ", "ii": "ᩦ", "ue": "ᩧ", "uue": "ᩨ", "u": "ᩩ", "uu": "ᩪ", "o": "ᩫ", "oa": "ᩬ", "oA": "ᩳ", "oy": "ᩭ", "e": "ᩮ", "ae": "ᩯ", "oo": "ᩰ", "ai": "ᩱ", "ay": "ᩲ"}, "sign": {"^": "᩵", "~": "᩶", "^^": "᩷", "~~": "᩸", "@": "ᩴ", "*r": "ᩕ", "*l": "ᩖ"}, "sakot": "᩠", "dig": 6800}};
const NTL = TAI_DATA.ntl, TTH = TAI_DATA.tth;
NTL.ckeys = Object.keys(NTL.cons).sort(byLen);
NTL.vkeys = Object.keys(Object.assign({}, NTL.pre, NTL.post)).sort(byLen);
NTL.fkeys = Object.keys(NTL.fin).sort(byLen);
TTH.ckeys = Object.keys(TTH.cons).sort(byLen);
TTH.vkeys = Object.keys(TTH.vow).sort(byLen);
TTH.skeys = Object.keys(TTH.sign).sort(byLen);
SCHEMES.ntl = { group:"", label:"New Tai Lue (Tai Lü)", type:"ntl",
  map: Object.assign({}, NTL.cons, NTL.fin, NTL.tone) };
SCHEMES.tth = { group:"", label:"Tai Tham (Lanna)", type:"tham",
  map: Object.assign({}, TTH.cons, TTH.sign, { "_":TTH.sakot }) };

function convertNTL(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  const vowelAt = (j) => at(NTL.vkeys, j);
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (NTL.tone[c]) { out += NTL.tone[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x19D0 + Number(c)); i++; continue; }
    const k = at(NTL.ckeys, i);
    const v0 = !k ? vowelAt(i) : undefined;
    if (!k && !v0) { out += c; i++; continue; }
    let cons, j = i;
    if (k) { cons = NTL.cons[k]; j += k.length; } else cons = NTL.cons.q;
    let pre = "", post = "";
    const v = vowelAt(j);
    if (v) {
      if (NTL.pre[v] !== undefined) pre = NTL.pre[v]; else post = NTL.post[v];
      j += v.length;
    }
    let fin = "";
    const f = at(NTL.fkeys, j);
    if (f && !vowelAt(j + f.length)) { fin = NTL.fin[f]; j += f.length; }
    out += pre + cons + post + fin;
    i = j;
  }
  return out;
}

function convertTham(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => k.split("").every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    const s = at(TTH.skeys, i);
    if (s) { out += TTH.sign[s]; i += s.length; continue; }
    if (c === "_") {
      const k = at(TTH.ckeys, i + 1);
      if (k) { out += TTH.sakot + TTH.cons[k]; i += 1 + k.length; continue; }
      out += TTH.sakot; i++; continue;
    }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(TTH.dig + Number(c)); i++; continue; }
    const k = at(TTH.ckeys, i);
    if (k) { out += TTH.cons[k]; i += k.length; continue; }
    const v = at(TTH.vkeys, i);
    if (v) { out += TTH.vow[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

/* ---------- Naher Osten ---------- */
const ME_DATA = {"cmap": {"he": {"'": "א", "b": "ב", "g": "ג", "d": "ד", "h": "ה", "w": "ו", "v": "ו", "z": "ז", "H": "ח", "T": "ט", "y": "י", "k": "כ", "kh": "כ", "l": "ל", "m": "מ", "n": "נ", "s": "ס", "`": "ע", "p": "פ", "f": "פ", "C": "צ", "ts": "צ", "q": "ק", "r": "ר", "sh": "שׁ", "ś": "שׂ", "S": "ש", "t": "ת", "a": "ַ", "A": "ָ", "e": "ֶ", "E": "ֵ", "i": "ִ", "o": "ֹ", "u": "ֻ", ":": "ְ", "*": "ּ", "-": "־"}, "syr": {"'": "ܐ", "b": "ܒ", "g": "ܓ", "d": "ܕ", "h": "ܗ", "w": "ܘ", "z": "ܙ", "H": "ܚ", "T": "ܛ", "y": "ܝ", "k": "ܟ", "l": "ܠ", "m": "ܡ", "n": "ܢ", "s": "ܣ", "`": "ܥ", "p": "ܦ", "S": "ܨ", "q": "ܩ", "r": "ܪ", "sh": "ܫ", "t": "ܬ", "a": "ܰ", "o": "ܳ", "e": "ܶ", "i": "ܻ", "u": "ܾ", ".": "܂", ",": "،"}, "sam": {"'": "ࠀ", "b": "ࠁ", "g": "ࠂ", "d": "ࠃ", "h": "ࠄ", "w": "ࠅ", "z": "ࠆ", "H": "ࠇ", "T": "ࠈ", "y": "ࠉ", "k": "ࠊ", "l": "ࠋ", "m": "ࠌ", "n": "ࠍ", "s": "ࠎ", "`": "ࠏ", "p": "ࠐ", "C": "ࠑ", "q": "ࠒ", "r": "ࠓ", "sh": "ࠔ", "t": "ࠕ"}, "man": {"'": "ࡀ", "b": "ࡁ", "g": "ࡂ", "d": "ࡃ", "h": "ࡄ", "w": "ࡅ", "z": "ࡆ", "H": "ࡇ", "T": "ࡈ", "y": "ࡉ", "k": "ࡊ", "l": "ࡋ", "m": "ࡌ", "n": "ࡍ", "s": "ࡎ", "`": "ࡏ", "p": "ࡐ", "C": "ࡑ", "q": "ࡒ", "r": "ࡓ", "sh": "ࡔ", "t": "ࡕ"}, "phn": {"'": "𐤀", "b": "𐤁", "g": "𐤂", "d": "𐤃", "h": "𐤄", "w": "𐤅", "z": "𐤆", "H": "𐤇", "T": "𐤈", "y": "𐤉", "k": "𐤊", "l": "𐤋", "m": "𐤌", "n": "𐤍", "s": "𐤎", "`": "𐤏", "p": "𐤐", "C": "𐤑", "q": "𐤒", "r": "𐤓", "sh": "𐤔", "t": "𐤕"}, "uga": {"'a": "𐎀", "b": "𐎁", "g": "𐎂", "x": "𐎃", "d": "𐎄", "h": "𐎅", "w": "𐎆", "z": "𐎇", "H": "𐎈", "T": "𐎉", "y": "𐎊", "k": "𐎋", "sh": "𐎌", "l": "𐎍", "m": "𐎎", "dh": "𐎏", "n": "𐎐", "Z": "𐎑", "s": "𐎒", "`": "𐎓", "p": "𐎔", "C": "𐎕", "q": "𐎖", "r": "𐎗", "th": "𐎘", "gh": "𐎙", "t": "𐎚", "'i": "𐎛", "'u": "𐎜", "ss": "𐎝", "|": "𐎟"}, "peo": {"a": "𐎠", "i": "𐎡", "u": "𐎢", "ka": "𐎣", "ku": "𐎤", "ga": "𐎥", "gu": "𐎦", "xa": "𐎧", "ca": "𐎨", "ja": "𐎩", "ji": "𐎪", "ta": "𐎫", "tu": "𐎬", "da": "𐎭", "di": "𐎮", "du": "𐎯", "tha": "𐎰", "pa": "𐎱", "ba": "𐎲", "fa": "𐎳", "na": "𐎴", "nu": "𐎵", "ma": "𐎶", "mi": "𐎷", "mu": "𐎸", "ya": "𐎹", "va": "𐎺", "vi": "𐎻", "ra": "𐎼", "ru": "𐎽", "la": "𐎾", "sa": "𐎿", "za": "𐏀", "sha": "𐏁", "ssa": "𐏂", "ha": "𐏃", "auramazdaa": "𐏈", "auramazdaa2": "𐏉", "auramazdaaha": "𐏊", "xshaayathiya": "𐏋", "dahyaaush": "𐏌", "dahyaaush2": "𐏍", "baga": "𐏎", "buumish": "𐏏", "/": "𐏐"}}, "thaana": {"cons": {"h": "ހ", "sh": "ށ", "n": "ނ", "r": "ރ", "b": "ބ", "lh": "ޅ", "k": "ކ", "v": "ވ", "m": "މ", "f": "ފ", "dh": "ދ", "th": "ތ", "l": "ލ", "g": "ގ", "gn": "ޏ", "s": "ސ", "d": "ޑ", "z": "ޒ", "t": "ޓ", "y": "ޔ", "p": "ޕ", "j": "ޖ", "ch": "ޗ", "Th": "ޘ", "H": "ޙ", "kh": "ޚ", "Dh": "ޛ", "Z": "ޜ", "Sh": "ޝ", "S": "ޞ", "D": "ޟ", "T": "ޠ", "Zh": "ޡ", "A": "ޢ", "Gh": "ޣ", "q": "ޤ", "w": "ޥ", "N": "ޱ"}, "vow": {"a": "ަ", "aa": "ާ", "i": "ި", "ee": "ީ", "u": "ު", "oo": "ޫ", "e": "ެ", "ey": "ޭ", "o": "ޮ", "oa": "ޯ"}, "sukun": "ް", "alifu": "އ", "punct": {",": "،", ";": "؛", "?": "؟"}}};
const ME_META = {
  he:  { label:"Hebräisch", rtl:true },
  syr: { label:"Syrisch", rtl:true },
  sam: { label:"Samaritanisch", rtl:true },
  man: { label:"Mandäisch", rtl:true },
  phn: { label:"Phönizisch", rtl:true },
  uga: { label:"Ugaritisch", rtl:false },
  peo: { label:"Altpersisch (Keilschrift)", rtl:false }
};
for (const id in ME_DATA.cmap) {
  const map = ME_DATA.cmap[id];
  SCHEMES[id] = { group:"", label:ME_META[id].label, type:"cmap", rtl:ME_META[id].rtl, map,
    ckeys: Object.keys(map).sort(byLen) };
}
function cmapFoldFind(s, t, i) {
  const at = (k, f) => Array.from(k).every((ch, n) => t[i + n] !== undefined && (t[i + n] === ch || (f && t[i + n].toLowerCase() === ch)));
  let found = null;
  for (const k of s.ckeys) {
    if (found && Array.from(k).length < Array.from(found).length) break;
    if (at(k, false)) return k;
    if (!found && at(k, true)) found = k;
  }
  return found || undefined;
}
function convertCmap(text, id) {
  const s = SCHEMES[id];
  const t = Array.from(text.normalize("NFC"));
  let out = "", i = 0;
  while (i < t.length) {
    if (t[i] === "\\") { i++; continue; }
    const k = s.fold ? cmapFoldFind(s, t, i) : s.ckeys.find(k => Array.from(k).every((ch, n) => t[i + n] === ch));
    if (k) { out += s.map[k]; i += Array.from(k).length; continue; }
    out += t[i]; i++;
  }
  if (id === "he") {
    const FIN = { "כ":"ך", "מ":"ם", "נ":"ן", "פ":"ף", "צ":"ץ" };
    out = out.replace(/([כמנפצ])((?:[\u0591-\u05C7])*)(?![\u05D0-\u05EA])/g, (m, c, pts) => FIN[c] + pts);
  }
  return out.normalize("NFC");
}

const TH = ME_DATA.thaana;
TH.ckeys = Object.keys(TH.cons).sort(byLen);
TH.vkeys = Object.keys(TH.vow).sort(byLen);
SCHEMES.thaa = { group:"", label:"Thaana (Dhivehi)", type:"thaana", rtl:true,
  map: Object.assign({}, TH.cons, { "'":TH.alifu + TH.sukun }) };
function convertThaana(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => Array.from(k).every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (TH.punct[c]) { out += TH.punct[c]; i++; continue; }
    if (c === "'") { out += TH.alifu + TH.sukun; i++; continue; }
    const k = at(TH.ckeys, i);
    if (k) {
      const j = i + k.length, v = at(TH.vkeys, j);
      if (v) { out += TH.cons[k] + TH.vow[v]; i = j + v.length; }
      else { out += TH.cons[k] + TH.sukun; i = j; }
      continue;
    }
    const v = at(TH.vkeys, i);
    if (v) { out += TH.alifu + TH.vow[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

/* ---------- Tibetisch (Wylie) ---------- */
const TB_DATA = {"cons": {"k": "ཀ", "kh": "ཁ", "g": "ག", "ng": "ང", "c": "ཅ", "ch": "ཆ", "j": "ཇ", "ny": "ཉ", "t": "ཏ", "th": "ཐ", "d": "ད", "n": "ན", "p": "པ", "ph": "ཕ", "b": "བ", "m": "མ", "ts": "ཙ", "tsh": "ཚ", "dz": "ཛ", "w": "ཝ", "zh": "ཞ", "z": "ཟ", "'": "འ", "y": "ཡ", "r": "ར", "l": "ལ", "sh": "ཤ", "s": "ས", "h": "ཧ", "a": "ཨ", "T": "ཊ", "Th": "ཋ", "D": "ཌ", "N": "ཎ", "Sh": "ཥ"}, "sub": {"k": "ྐ", "kh": "ྑ", "g": "ྒ", "ng": "ྔ", "c": "ྕ", "ch": "ྖ", "j": "ྗ", "ny": "ྙ", "t": "ྟ", "th": "ྠ", "d": "ྡ", "n": "ྣ", "p": "ྤ", "ph": "ྥ", "b": "ྦ", "m": "ྨ", "ts": "ྩ", "tsh": "ྪ", "dz": "ྫ", "w": "ྭ", "zh": "ྮ", "z": "ྯ", "'": "ྰ", "y": "ྱ", "r": "ྲ", "l": "ླ", "sh": "ྴ", "s": "ྶ", "h": "ྷ", "a": "ྸ", "T": "ྚ", "Th": "ྛ", "D": "ྜ", "N": "ྞ", "Sh": "ྵ"}, "vow": {"i": "ི", "u": "ུ", "e": "ེ", "o": "ོ", "ai": "ཻ", "au": "ཽ", "A": "ཱ", "I": "ཱི", "U": "ཱུ", "a": ""}, "sign": {"M": "ཾ", "H": "ཿ"}, "tsheg": "་", "shad": "།", "nyis": "༎", "dig": 3872, "marks": {"@": "༄", "#": "༅", "_": " "}};
const TB_CK = Object.keys(TB_DATA.cons).sort(byLen);
const TB_VK = Object.keys(TB_DATA.vow).filter(k => k !== "a").concat(["a"]).sort(byLen);
const TB_PREFIX = new Set(["g", "d", "b", "m", "'"]);
const TB_SUPER = {
  r: new Set("k g ng j ny t d n b m ts dz".split(" ")),
  l: new Set("k g ng c j t d p b h".split(" ")),
  s: new Set("k g ng ny t d n p b m ts".split(" "))
};
const TB_SUB = {
  y: new Set("k kh g p ph b m".split(" ")),
  r: new Set("k kh g t th d p ph b m s h".split(" ")),
  l: new Set("k g b r s z".split(" ")),
  w: new Set("k kh g c ny t d ts tsh zh z r l sh s h".split(" "))
};
SCHEMES.bo = { group:"", label:"Tibetisch (Wylie)", type:"tibetan",
  map: Object.assign({}, TB_DATA.cons, TB_DATA.vow, TB_DATA.sign, { "/":TB_DATA.shad, "//":TB_DATA.nyis, "+":"(Stapel)" }) };

function tbParseOnset(P) {
  for (let r = 0; r < P.length; r++) {
    const root = P[r], subs = P.slice(r + 1);
    if (!subs.every(s => TB_SUB[s] && TB_SUB[s].has(root))) continue;
    const before = P.slice(0, r);
    if (before.length === 0) return { pre:null, sup:null, root, subs };
    if (before.length === 1) {
      const b = before[0];
      if (TB_SUPER[b] && TB_SUPER[b].has(root)) return { pre:null, sup:b, root, subs };
      if (TB_PREFIX.has(b)) return { pre:b, sup:null, root, subs };
    }
    if (before.length === 2 && TB_PREFIX.has(before[0]) && TB_SUPER[before[1]] && TB_SUPER[before[1]].has(root))
      return { pre:before[0], sup:before[1], root, subs };
  }
  return null;
}

function tbSyllable(s) {
  const t = Array.from(s), toks = [];
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "+") { toks.push({ k:"+", t:"plus" }); i++; continue; }
    if (c === ".") { toks.push({ k:".", t:"dot" }); i++; continue; }
    const v = TB_VK.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    const k = TB_CK.find(k => k.split("").every((ch, n) => t[i + n] === ch));
    if (v && !(k && k.length > v.length)) { toks.push({ k:v, t:"v" }); i += v.length; continue; }
    if (k) { toks.push({ k, t:"c" }); i += k.length; continue; }
    if (TB_DATA.sign[c]) { toks.push({ k:c, t:"s" }); i++; continue; }
    toks.push({ k:c, t:"x" }); i++;
  }
  const base = (k) => TB_DATA.cons[k], sub = (k) => TB_DATA.sub[k];
  if (toks.some(x => x.t === "plus")) {
    let out = "", stack = false;
    for (const x of toks) {
      if (x.t === "plus") { stack = true; continue; }
      if (x.t === "dot") { stack = false; continue; }
      if (x.t === "c") { out += stack ? sub(x.k) : base(x.k); stack = false; }
      else if (x.t === "v") out += TB_DATA.vow[x.k];
      else if (x.t === "s") out += TB_DATA.sign[x.k];
      else out += x.k;
    }
    return out;
  }
  const vi = toks.findIndex(x => x.t === "v");
  const head = vi === -1 ? toks : toks.slice(0, vi);
  const tail = vi === -1 ? [] : toks.slice(vi + 1);
  if (head.some(x => x.t !== "c" && x.t !== "dot")) return toks.map(x => x.t === "c" ? base(x.k) : x.t === "v" ? TB_DATA.vow[x.k] : x.t === "s" ? TB_DATA.sign[x.k] : x.k).join("");
  const P = head.filter(x => x.t === "c").map(x => x.k);
  const horizontal = head.some(x => x.t === "dot");
  let out = "";
  if (P.length === 0) out += base("a");
  else if (horizontal) out += P.map(base).join("");
  else {
    const o = tbParseOnset(P);
    if (o) {
      if (o.pre) out += base(o.pre);
      if (o.sup) out += base(o.sup) + sub(o.root); else out += base(o.root);
      out += o.subs.map(sub).join("");
    } else out += P.map(base).join("");
  }
  if (vi !== -1) out += TB_DATA.vow[toks[vi].k];
  for (const x of tail) {
    if (x.t === "c") out += base(x.k);
    else if (x.t === "s") out += TB_DATA.sign[x.k];
    else if (x.t === "v") out += TB_DATA.vow[x.k];
    else if (x.t !== "dot") out += x.k;
  }
  return out;
}

function convertTibetan(text) {
  const src = text.normalize("NFC").replace(/\\\+/g, "\uE000");
  const parts = src.match(/[A-Za-z'+.]+|\/\/|\/|\s+|[0-9]|[@#_]|[\s\S]/g) || [];
  let out = "", prevSyl = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (/^[A-Za-z'+.]+$/.test(p)) { out += tbSyllable(p); prevSyl = true; continue; }
    if (/^\s+$/.test(p)) {
      const next = parts[i + 1];
      if (prevSyl && next && /^[A-Za-z'+.]+$/.test(next) && !/\n/.test(p)) out += TB_DATA.tsheg;
      else out += p;
      prevSyl = false; continue;
    }
    prevSyl = false;
    if (p === "//") out += TB_DATA.nyis;
    else if (p === "/") out += TB_DATA.shad;
    else if (/^[0-9]$/.test(p)) out += String.fromCharCode(TB_DATA.dig + Number(p));
    else if (TB_DATA.marks[p]) out += TB_DATA.marks[p];
    else if (p === "\uE000") out += "+";
    else if (p === "\\") continue;
    else out += p;
  }
  return out;
}

/* ---------- Singhalesisch ---------- */
const SI_DATA = {"cons": {"k": "ක", "kh": "ඛ", "g": "ග", "gh": "ඝ", "ṅ": "ඞ", "ng": "ඟ", "c": "ච", "ch": "ඡ", "j": "ජ", "jh": "ඣ", "ny": "ඤ", "gn": "ඥ", "nj": "ඦ", "T": "ට", "Th": "ඨ", "D": "ඩ", "Dh": "ඪ", "N": "ණ", "nD": "ඬ", "t": "ත", "th": "ථ", "d": "ද", "dh": "ධ", "n": "න", "nd": "ඳ", "p": "ප", "ph": "ඵ", "b": "බ", "bh": "භ", "m": "ම", "mb": "ඹ", "y": "ය", "r": "ර", "l": "ල", "v": "ව", "w": "ව", "sh": "ශ", "Sh": "ෂ", "s": "ස", "h": "හ", "L": "ළ", "f": "ෆ"}, "ind": {"a": "අ", "aa": "ආ", "ae": "ඇ", "aae": "ඈ", "i": "ඉ", "ii": "ඊ", "u": "උ", "uu": "ඌ", "ru": "ඍ", "ruu": "ඎ", "e": "එ", "ee": "ඒ", "ai": "ඓ", "o": "ඔ", "oo": "ඕ", "au": "ඖ"}, "sign": {"a": "", "aa": "ා", "ae": "ැ", "aae": "ෑ", "i": "ි", "ii": "ී", "u": "ු", "uu": "ූ", "ru": "ෘ", "ruu": "ෲ", "e": "ෙ", "ee": "ේ", "ai": "ෛ", "o": "ො", "oo": "ෝ", "au": "ෞ"}, "hal": "්", "anu": "ං", "vis": "ඃ"};
const SI_CK = Object.keys(SI_DATA.cons).sort(byLen);
const SI_VK = Object.keys(SI_DATA.ind).sort(byLen);
SCHEMES.si = { group:"", label:"Singhalesisch (Sinhala)", type:"sinhala",
  map: Object.assign({}, SI_DATA.cons, SI_DATA.ind, { M:SI_DATA.anu, H:SI_DATA.vis, "+":"\u200D" }) };

function convertSinhala(text) {
  const t = Array.from(text.normalize("NFC"));
  const at = (list, j) => list.find(k => Array.from(k).every((ch, n) => t[j + n] === ch));
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { i++; continue; }
    if (c === "M") { out += SI_DATA.anu; i++; continue; }
    if (c === "H") { out += SI_DATA.vis; i++; continue; }
    const k = at(SI_CK, i);
    if (k) {
      let j = i + Array.from(k).length;
      const v = at(SI_VK, j);
      if (v) { out += SI_DATA.cons[k] + SI_DATA.sign[v]; i = j + v.length; continue; }
      let zwj = false;
      if (t[j] === "+") { zwj = true; j++; }
      const k2 = at(SI_CK, j);
      out += SI_DATA.cons[k] + SI_DATA.hal;
      if (k2 && (zwj || k2 === "r" || k2 === "y")) out += "\u200D";
      i = j;
      continue;
    }
    const v = at(SI_VK, i);
    if (v) { out += SI_DATA.ind[v]; i += v.length; continue; }
    out += c; i++;
  }
  return out;
}

/* ---------- Mongolisch (traditionell), Mandschu, Sibe, Todo und Yi ---------- */
const MNT_MAP = {"a": "ᠠ", "e": "ᠡ", "i": "ᠢ", "o": "ᠣ", "u": "ᠤ", "oe": "ᠥ", "ö": "ᠥ", "ue": "ᠦ", "ü": "ᠦ", "ē": "ᠧ", "n": "ᠨ", "ng": "ᠩ", "b": "ᠪ", "p": "ᠫ", "q": "ᠬ", "x": "ᠬ", "g": "ᠭ", "gh": "ᠭ", "γ": "ᠭ", "m": "ᠮ", "l": "ᠯ", "s": "ᠰ", "sh": "ᠱ", "š": "ᠱ", "t": "ᠲ", "d": "ᠳ", "ch": "ᠴ", "č": "ᠴ", "j": "ᠵ", "y": "ᠶ", "r": "ᠷ", "w": "ᠸ", "f": "ᠹ", "k": "ᠺ", "kh": "ᠻ", "ts": "ᠼ", "z": "ᠽ", "h": "ᠾ", "zr": "ᠿ", "lh": "ᡀ"};
const MNC_MAP = {"a": "ᠠ", "e": "ᡝ", "i": "ᡳ", "o": "ᠣ", "u": "ᡠ", "ū": "ᡡ", "v": "ᡡ", "ï": "ᡟ", "n": "ᠨ", "ng": "ᠩ", "k": "ᡴ", "g": "ᡤ", "h": "ᡥ", "b": "ᠪ", "p": "ᡦ", "s": "ᠰ", "š": "ᡧ", "sh": "ᡧ", "t": "ᡨ", "d": "ᡩ", "l": "ᠯ", "m": "ᠮ", "c": "ᠴ", "j": "ᠵ", "y": "ᠶ", "r": "ᡵ", "f": "ᡶ", "w": "ᠸ", "k'": "ᠺ", "g'": "ᡬ", "h'": "ᡭ", "ts'": "ᡮ", "ts": "ᡮᡟ", "dz": "ᡯ", "ž": "ᡰ", "zh": "ᡰ", "sy": "ᠰᡟ", "c'y": "ᡱᡳ", "jy": "ᡷᡳ"};
const SIB_MAP = {"a": "ᠠ", "e": "ᡝ", "i": "ᡞ", "o": "ᠣ", "u": "ᡠ", "ū": "ᡡ", "v": "ᡡ", "ï": "ᡟ", "n": "ᠨ", "ng": "ᡢ", "k": "ᡣ", "g": "ᡤ", "h": "ᡥ", "b": "ᠪ", "p": "ᡦ", "s": "ᠰ", "š": "ᡧ", "sh": "ᡧ", "t": "ᡨ", "d": "ᡩ", "l": "ᠯ", "m": "ᠮ", "c": "ᡱ", "j": "ᡪ", "y": "ᠶ", "r": "ᡰ", "f": "ᡫ", "w": "ᠸ", "g'": "ᡬ", "h'": "ᡭ", "ts'": "ᡮ", "ts": "ᡮᡟ", "dz": "ᡯ", "ž": "ᡲ", "zh": "ᡲ", "sy": "ᠰᡟ"};
const TOD_MAP = {"a": "ᠠ", "aa": "ᠠᡃ", "e": "ᡄ", "ee": "ᡄᡃ", "i": "ᡅ", "ii": "ᡅᡃ", "o": "ᡆ", "oo": "ᡆᡃ", "u": "ᡇ", "uu": "ᡇᡃ", "oe": "ᡈ", "ö": "ᡈ", "oeoe": "ᡈᡃ", "öö": "ᡈᡃ", "ue": "ᡉ", "ü": "ᡉ", "ueue": "ᡉᡃ", "üü": "ᡉᡃ", "n": "ᠨ", "ng": "ᡊ", "b": "ᡋ", "p": "ᡌ", "q": "ᡍ", "x": "ᡍ", "g": "ᡎ", "gh": "ᡘ", "γ": "ᡘ", "m": "ᡏ", "l": "ᠯ", "s": "ᠰ", "sh": "ᠱ", "š": "ᠱ", "t": "ᡐ", "d": "ᡑ", "ch": "ᡒ", "č": "ᡒ", "j": "ᡓ", "ts": "ᡔ", "y": "ᡕ", "r": "ᠷ", "w": "ᡖ", "k": "ᡗ", "h": "ᡙ", "ji": "ᡚ", "ni": "ᡛ", "dz": "ᡜ"};
const MNT_CTRL = { "~0":"\u180E", "~1":"\u180B", "~2":"\u180C", "~3":"\u180D", "~4":"\u180F", "+":"\u202F", "@":"\u1800", "=":"\u180A", "_":"\u200D" };
const MVERT = [
  ["mnt", "Mongolisch (traditionell, vertikal)", MNT_MAP],
  ["mnc", "Mandschu (traditionell, vertikal)", MNC_MAP],
  ["sib", "Sibe (traditionell, vertikal)", SIB_MAP],
  ["tod", "Todo (Oiratisch, vertikal)", TOD_MAP]
];
for (const [id, label, m] of MVERT) {
  SCHEMES[id] = { group:"", label, type:"mongolian", vertical:true, tmap:m,
    tkeys:Object.keys(m).sort(byLen), map: Object.assign({}, m, MNT_CTRL) };
}
function convertMongolian(text, id) {
  const s = SCHEMES[id];
  let src = text.normalize("NFC").toLowerCase();
  if (id === "mnc" || id === "sib") src = src.replace(/[ʽʻ‘’`]/g, "'");
  const t = Array.from(src);
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { if (t[i + 1] === "+") { out += "+"; i += 2; continue; } i++; continue; }
    if (c === "~" && /[0-4]/.test(t[i + 1] || "")) { out += MNT_CTRL["~" + t[i + 1]]; i += 2; continue; }
    if (MNT_CTRL[c]) { out += MNT_CTRL[c]; i++; continue; }
    if (/[0-9]/.test(c)) { out += String.fromCharCode(0x1810 + Number(c)); i++; continue; }
    const endish = !t[i + 1] || /\s/.test(t[i + 1]);
    if (c === "," && endish) { out += "\u1802"; i++; continue; }
    if (c === "." && endish) { out += "\u1803"; i++; continue; }
    if (c === ":" && endish) { out += "\u1804"; i++; continue; }
    const k = s.tkeys.find(k => Array.from(k).every((ch, n) => t[i + n] === ch));
    if (k) { out += s.tmap[k]; i += Array.from(k).length; continue; }
    out += c; i++;
  }
  return out;
}

const YI_MAP = {"it": "ꀀ", "ix": "ꀁ", "i": "ꀂ", "ip": "ꀃ", "iet": "ꀄ", "iex": "ꀅ", "ie": "ꀆ", "iep": "ꀇ", "at": "ꀈ", "ax": "ꀉ", "a": "ꀊ", "ap": "ꀋ", "uox": "ꀌ", "uo": "ꀍ", "uop": "ꀎ", "ot": "ꀏ", "ox": "ꀐ", "o": "ꀑ", "op": "ꀒ", "ex": "ꀓ", "e": "ꀔ", "wu": "ꀕ", "bit": "ꀖ", "bix": "ꀗ", "bi": "ꀘ", "bip": "ꀙ", "biet": "ꀚ", "biex": "ꀛ", "bie": "ꀜ", "biep": "ꀝ", "bat": "ꀞ", "bax": "ꀟ", "ba": "ꀠ", "bap": "ꀡ", "buox": "ꀢ", "buo": "ꀣ", "buop": "ꀤ", "bot": "ꀥ", "box": "ꀦ", "bo": "ꀧ", "bop": "ꀨ", "bex": "ꀩ", "be": "ꀪ", "bep": "ꀫ", "but": "ꀬ", "bux": "ꀭ", "bu": "ꀮ", "bup": "ꀯ", "burx": "ꀰ", "bur": "ꀱ", "byt": "ꀲ", "byx": "ꀳ", "by": "ꀴ", "byp": "ꀵ", "byrx": "ꀶ", "byr": "ꀷ", "pit": "ꀸ", "pix": "ꀹ", "pi": "ꀺ", "pip": "ꀻ", "piex": "ꀼ", "pie": "ꀽ", "piep": "ꀾ", "pat": "ꀿ", "pax": "ꁀ", "pa": "ꁁ", "pap": "ꁂ", "puox": "ꁃ", "puo": "ꁄ", "puop": "ꁅ", "pot": "ꁆ", "pox": "ꁇ", "po": "ꁈ", "pop": "ꁉ", "put": "ꁊ", "pux": "ꁋ", "pu": "ꁌ", "pup": "ꁍ", "purx": "ꁎ", "pur": "ꁏ", "pyt": "ꁐ", "pyx": "ꁑ", "py": "ꁒ", "pyp": "ꁓ", "pyrx": "ꁔ", "pyr": "ꁕ", "bbit": "ꁖ", "bbix": "ꁗ", "bbi": "ꁘ", "bbip": "ꁙ", "bbiet": "ꁚ", "bbiex": "ꁛ", "bbie": "ꁜ", "bbiep": "ꁝ", "bbat": "ꁞ", "bbax": "ꁟ", "bba": "ꁠ", "bbap": "ꁡ", "bbuox": "ꁢ", "bbuo": "ꁣ", "bbuop": "ꁤ", "bbot": "ꁥ", "bbox": "ꁦ", "bbo": "ꁧ", "bbop": "ꁨ", "bbex": "ꁩ", "bbe": "ꁪ", "bbep": "ꁫ", "bbut": "ꁬ", "bbux": "ꁭ", "bbu": "ꁮ", "bbup": "ꁯ", "bburx": "ꁰ", "bbur": "ꁱ", "bbyt": "ꁲ", "bbyx": "ꁳ", "bby": "ꁴ", "bbyp": "ꁵ", "nbit": "ꁶ", "nbix": "ꁷ", "nbi": "ꁸ", "nbip": "ꁹ", "nbiex": "ꁺ", "nbie": "ꁻ", "nbiep": "ꁼ", "nbat": "ꁽ", "nbax": "ꁾ", "nba": "ꁿ", "nbap": "ꂀ", "nbot": "ꂁ", "nbox": "ꂂ", "nbo": "ꂃ", "nbop": "ꂄ", "nbut": "ꂅ", "nbux": "ꂆ", "nbu": "ꂇ", "nbup": "ꂈ", "nburx": "ꂉ", "nbur": "ꂊ", "nbyt": "ꂋ", "nbyx": "ꂌ", "nby": "ꂍ", "nbyp": "ꂎ", "nbyrx": "ꂏ", "nbyr": "ꂐ", "hmit": "ꂑ", "hmix": "ꂒ", "hmi": "ꂓ", "hmip": "ꂔ", "hmiex": "ꂕ", "hmie": "ꂖ", "hmiep": "ꂗ", "hmat": "ꂘ", "hmax": "ꂙ", "hma": "ꂚ", "hmap": "ꂛ", "hmuox": "ꂜ", "hmuo": "ꂝ", "hmuop": "ꂞ", "hmot": "ꂟ", "hmox": "ꂠ", "hmo": "ꂡ", "hmop": "ꂢ", "hmut": "ꂣ", "hmux": "ꂤ", "hmu": "ꂥ", "hmup": "ꂦ", "hmurx": "ꂧ", "hmur": "ꂨ", "hmyx": "ꂩ", "hmy": "ꂪ", "hmyp": "ꂫ", "hmyrx": "ꂬ", "hmyr": "ꂭ", "mit": "ꂮ", "mix": "ꂯ", "mi": "ꂰ", "mip": "ꂱ", "miex": "ꂲ", "mie": "ꂳ", "miep": "ꂴ", "mat": "ꂵ", "max": "ꂶ", "ma": "ꂷ", "map": "ꂸ", "muot": "ꂹ", "muox": "ꂺ", "muo": "ꂻ", "muop": "ꂼ", "mot": "ꂽ", "mox": "ꂾ", "mo": "ꂿ", "mop": "ꃀ", "mex": "ꃁ", "me": "ꃂ", "mut": "ꃃ", "mux": "ꃄ", "mu": "ꃅ", "mup": "ꃆ", "murx": "ꃇ", "mur": "ꃈ", "myt": "ꃉ", "myx": "ꃊ", "my": "ꃋ", "myp": "ꃌ", "fit": "ꃍ", "fix": "ꃎ", "fi": "ꃏ", "fip": "ꃐ", "fat": "ꃑ", "fax": "ꃒ", "fa": "ꃓ", "fap": "ꃔ", "fox": "ꃕ", "fo": "ꃖ", "fop": "ꃗ", "fut": "ꃘ", "fux": "ꃙ", "fu": "ꃚ", "fup": "ꃛ", "furx": "ꃜ", "fur": "ꃝ", "fyt": "ꃞ", "fyx": "ꃟ", "fy": "ꃠ", "fyp": "ꃡ", "vit": "ꃢ", "vix": "ꃣ", "vi": "ꃤ", "vip": "ꃥ", "viet": "ꃦ", "viex": "ꃧ", "vie": "ꃨ", "viep": "ꃩ", "vat": "ꃪ", "vax": "ꃫ", "va": "ꃬ", "vap": "ꃭ", "vot": "ꃮ", "vox": "ꃯ", "vo": "ꃰ", "vop": "ꃱ", "vex": "ꃲ", "vep": "ꃳ", "vut": "ꃴ", "vux": "ꃵ", "vu": "ꃶ", "vup": "ꃷ", "vurx": "ꃸ", "vur": "ꃹ", "vyt": "ꃺ", "vyx": "ꃻ", "vy": "ꃼ", "vyp": "ꃽ", "vyrx": "ꃾ", "vyr": "ꃿ", "dit": "ꄀ", "dix": "ꄁ", "di": "ꄂ", "dip": "ꄃ", "diex": "ꄄ", "die": "ꄅ", "diep": "ꄆ", "dat": "ꄇ", "dax": "ꄈ", "da": "ꄉ", "dap": "ꄊ", "duox": "ꄋ", "duo": "ꄌ", "dot": "ꄍ", "dox": "ꄎ", "do": "ꄏ", "dop": "ꄐ", "dex": "ꄑ", "de": "ꄒ", "dep": "ꄓ", "dut": "ꄔ", "dux": "ꄕ", "du": "ꄖ", "dup": "ꄗ", "durx": "ꄘ", "dur": "ꄙ", "tit": "ꄚ", "tix": "ꄛ", "ti": "ꄜ", "tip": "ꄝ", "tiex": "ꄞ", "tie": "ꄟ", "tiep": "ꄠ", "tat": "ꄡ", "tax": "ꄢ", "ta": "ꄣ", "tap": "ꄤ", "tuot": "ꄥ", "tuox": "ꄦ", "tuo": "ꄧ", "tuop": "ꄨ", "tot": "ꄩ", "tox": "ꄪ", "to": "ꄫ", "top": "ꄬ", "tex": "ꄭ", "te": "ꄮ", "tep": "ꄯ", "tut": "ꄰ", "tux": "ꄱ", "tu": "ꄲ", "tup": "ꄳ", "turx": "ꄴ", "tur": "ꄵ", "ddit": "ꄶ", "ddix": "ꄷ", "ddi": "ꄸ", "ddip": "ꄹ", "ddiex": "ꄺ", "ddie": "ꄻ", "ddiep": "ꄼ", "ddat": "ꄽ", "ddax": "ꄾ", "dda": "ꄿ", "ddap": "ꅀ", "dduox": "ꅁ", "dduo": "ꅂ", "dduop": "ꅃ", "ddot": "ꅄ", "ddox": "ꅅ", "ddo": "ꅆ", "ddop": "ꅇ", "ddex": "ꅈ", "dde": "ꅉ", "ddep": "ꅊ", "ddut": "ꅋ", "ddux": "ꅌ", "ddu": "ꅍ", "ddup": "ꅎ", "ddurx": "ꅏ", "ddur": "ꅐ", "ndit": "ꅑ", "ndix": "ꅒ", "ndi": "ꅓ", "ndip": "ꅔ", "ndiex": "ꅕ", "ndie": "ꅖ", "ndat": "ꅗ", "ndax": "ꅘ", "nda": "ꅙ", "ndap": "ꅚ", "ndot": "ꅛ", "ndox": "ꅜ", "ndo": "ꅝ", "ndop": "ꅞ", "ndex": "ꅟ", "nde": "ꅠ", "ndep": "ꅡ", "ndut": "ꅢ", "ndux": "ꅣ", "ndu": "ꅤ", "ndup": "ꅥ", "ndurx": "ꅦ", "ndur": "ꅧ", "hnit": "ꅨ", "hnix": "ꅩ", "hni": "ꅪ", "hnip": "ꅫ", "hniet": "ꅬ", "hniex": "ꅭ", "hnie": "ꅮ", "hniep": "ꅯ", "hnat": "ꅰ", "hnax": "ꅱ", "hna": "ꅲ", "hnap": "ꅳ", "hnuox": "ꅴ", "hnuo": "ꅵ", "hnot": "ꅶ", "hnox": "ꅷ", "hnop": "ꅸ", "hnex": "ꅹ", "hne": "ꅺ", "hnep": "ꅻ", "hnut": "ꅼ", "nit": "ꅽ", "nix": "ꅾ", "ni": "ꅿ", "nip": "ꆀ", "niex": "ꆁ", "nie": "ꆂ", "niep": "ꆃ", "nax": "ꆄ", "na": "ꆅ", "nap": "ꆆ", "nuox": "ꆇ", "nuo": "ꆈ", "nuop": "ꆉ", "not": "ꆊ", "nox": "ꆋ", "no": "ꆌ", "nop": "ꆍ", "nex": "ꆎ", "ne": "ꆏ", "nep": "ꆐ", "nut": "ꆑ", "nux": "ꆒ", "nu": "ꆓ", "nup": "ꆔ", "nurx": "ꆕ", "nur": "ꆖ", "hlit": "ꆗ", "hlix": "ꆘ", "hli": "ꆙ", "hlip": "ꆚ", "hliex": "ꆛ", "hlie": "ꆜ", "hliep": "ꆝ", "hlat": "ꆞ", "hlax": "ꆟ", "hla": "ꆠ", "hlap": "ꆡ", "hluox": "ꆢ", "hluo": "ꆣ", "hluop": "ꆤ", "hlox": "ꆥ", "hlo": "ꆦ", "hlop": "ꆧ", "hlex": "ꆨ", "hle": "ꆩ", "hlep": "ꆪ", "hlut": "ꆫ", "hlux": "ꆬ", "hlu": "ꆭ", "hlup": "ꆮ", "hlurx": "ꆯ", "hlur": "ꆰ", "hlyt": "ꆱ", "hlyx": "ꆲ", "hly": "ꆳ", "hlyp": "ꆴ", "hlyrx": "ꆵ", "hlyr": "ꆶ", "lit": "ꆷ", "lix": "ꆸ", "li": "ꆹ", "lip": "ꆺ", "liet": "ꆻ", "liex": "ꆼ", "lie": "ꆽ", "liep": "ꆾ", "lat": "ꆿ", "lax": "ꇀ", "la": "ꇁ", "lap": "ꇂ", "luot": "ꇃ", "luox": "ꇄ", "luo": "ꇅ", "luop": "ꇆ", "lot": "ꇇ", "lox": "ꇈ", "lo": "ꇉ", "lop": "ꇊ", "lex": "ꇋ", "le": "ꇌ", "lep": "ꇍ", "lut": "ꇎ", "lux": "ꇏ", "lu": "ꇐ", "lup": "ꇑ", "lurx": "ꇒ", "lur": "ꇓ", "lyt": "ꇔ", "lyx": "ꇕ", "ly": "ꇖ", "lyp": "ꇗ", "lyrx": "ꇘ", "lyr": "ꇙ", "git": "ꇚ", "gix": "ꇛ", "gi": "ꇜ", "gip": "ꇝ", "giet": "ꇞ", "giex": "ꇟ", "gie": "ꇠ", "giep": "ꇡ", "gat": "ꇢ", "gax": "ꇣ", "ga": "ꇤ", "gap": "ꇥ", "guot": "ꇦ", "guox": "ꇧ", "guo": "ꇨ", "guop": "ꇩ", "got": "ꇪ", "gox": "ꇫ", "go": "ꇬ", "gop": "ꇭ", "get": "ꇮ", "gex": "ꇯ", "ge": "ꇰ", "gep": "ꇱ", "gut": "ꇲ", "gux": "ꇳ", "gu": "ꇴ", "gup": "ꇵ", "gurx": "ꇶ", "gur": "ꇷ", "kit": "ꇸ", "kix": "ꇹ", "ki": "ꇺ", "kip": "ꇻ", "kiex": "ꇼ", "kie": "ꇽ", "kiep": "ꇾ", "kat": "ꇿ", "kax": "ꈀ", "ka": "ꈁ", "kap": "ꈂ", "kuox": "ꈃ", "kuo": "ꈄ", "kuop": "ꈅ", "kot": "ꈆ", "kox": "ꈇ", "ko": "ꈈ", "kop": "ꈉ", "ket": "ꈊ", "kex": "ꈋ", "ke": "ꈌ", "kep": "ꈍ", "kut": "ꈎ", "kux": "ꈏ", "ku": "ꈐ", "kup": "ꈑ", "kurx": "ꈒ", "kur": "ꈓ", "ggit": "ꈔ", "ggix": "ꈕ", "ggi": "ꈖ", "ggiex": "ꈗ", "ggie": "ꈘ", "ggiep": "ꈙ", "ggat": "ꈚ", "ggax": "ꈛ", "gga": "ꈜ", "ggap": "ꈝ", "gguot": "ꈞ", "gguox": "ꈟ", "gguo": "ꈠ", "gguop": "ꈡ", "ggot": "ꈢ", "ggox": "ꈣ", "ggo": "ꈤ", "ggop": "ꈥ", "gget": "ꈦ", "ggex": "ꈧ", "gge": "ꈨ", "ggep": "ꈩ", "ggut": "ꈪ", "ggux": "ꈫ", "ggu": "ꈬ", "ggup": "ꈭ", "ggurx": "ꈮ", "ggur": "ꈯ", "mgiex": "ꈰ", "mgie": "ꈱ", "mgat": "ꈲ", "mgax": "ꈳ", "mga": "ꈴ", "mgap": "ꈵ", "mguox": "ꈶ", "mguo": "ꈷ", "mguop": "ꈸ", "mgot": "ꈹ", "mgox": "ꈺ", "mgo": "ꈻ", "mgop": "ꈼ", "mgex": "ꈽ", "mge": "ꈾ", "mgep": "ꈿ", "mgut": "ꉀ", "mgux": "ꉁ", "mgu": "ꉂ", "mgup": "ꉃ", "mgurx": "ꉄ", "mgur": "ꉅ", "hxit": "ꉆ", "hxix": "ꉇ", "hxi": "ꉈ", "hxip": "ꉉ", "hxiet": "ꉊ", "hxiex": "ꉋ", "hxie": "ꉌ", "hxiep": "ꉍ", "hxat": "ꉎ", "hxax": "ꉏ", "hxa": "ꉐ", "hxap": "ꉑ", "hxuot": "ꉒ", "hxuox": "ꉓ", "hxuo": "ꉔ", "hxuop": "ꉕ", "hxot": "ꉖ", "hxox": "ꉗ", "hxo": "ꉘ", "hxop": "ꉙ", "hxex": "ꉚ", "hxe": "ꉛ", "hxep": "ꉜ", "ngiex": "ꉝ", "ngie": "ꉞ", "ngiep": "ꉟ", "ngat": "ꉠ", "ngax": "ꉡ", "nga": "ꉢ", "ngap": "ꉣ", "nguot": "ꉤ", "nguox": "ꉥ", "nguo": "ꉦ", "ngot": "ꉧ", "ngox": "ꉨ", "ngo": "ꉩ", "ngop": "ꉪ", "ngex": "ꉫ", "nge": "ꉬ", "ngep": "ꉭ", "hit": "ꉮ", "hiex": "ꉯ", "hie": "ꉰ", "hat": "ꉱ", "hax": "ꉲ", "ha": "ꉳ", "hap": "ꉴ", "huot": "ꉵ", "huox": "ꉶ", "huo": "ꉷ", "huop": "ꉸ", "hot": "ꉹ", "hox": "ꉺ", "ho": "ꉻ", "hop": "ꉼ", "hex": "ꉽ", "he": "ꉾ", "hep": "ꉿ", "wat": "ꊀ", "wax": "ꊁ", "wa": "ꊂ", "wap": "ꊃ", "wuox": "ꊄ", "wuo": "ꊅ", "wuop": "ꊆ", "wox": "ꊇ", "wo": "ꊈ", "wop": "ꊉ", "wex": "ꊊ", "we": "ꊋ", "wep": "ꊌ", "zit": "ꊍ", "zix": "ꊎ", "zi": "ꊏ", "zip": "ꊐ", "ziex": "ꊑ", "zie": "ꊒ", "ziep": "ꊓ", "zat": "ꊔ", "zax": "ꊕ", "za": "ꊖ", "zap": "ꊗ", "zuox": "ꊘ", "zuo": "ꊙ", "zuop": "ꊚ", "zot": "ꊛ", "zox": "ꊜ", "zo": "ꊝ", "zop": "ꊞ", "zex": "ꊟ", "ze": "ꊠ", "zep": "ꊡ", "zut": "ꊢ", "zux": "ꊣ", "zu": "ꊤ", "zup": "ꊥ", "zurx": "ꊦ", "zur": "ꊧ", "zyt": "ꊨ", "zyx": "ꊩ", "zy": "ꊪ", "zyp": "ꊫ", "zyrx": "ꊬ", "zyr": "ꊭ", "cit": "ꊮ", "cix": "ꊯ", "ci": "ꊰ", "cip": "ꊱ", "ciet": "ꊲ", "ciex": "ꊳ", "cie": "ꊴ", "ciep": "ꊵ", "cat": "ꊶ", "cax": "ꊷ", "ca": "ꊸ", "cap": "ꊹ", "cuox": "ꊺ", "cuo": "ꊻ", "cuop": "ꊼ", "cot": "ꊽ", "cox": "ꊾ", "co": "ꊿ", "cop": "ꋀ", "cex": "ꋁ", "ce": "ꋂ", "cep": "ꋃ", "cut": "ꋄ", "cux": "ꋅ", "cu": "ꋆ", "cup": "ꋇ", "curx": "ꋈ", "cur": "ꋉ", "cyt": "ꋊ", "cyx": "ꋋ", "cy": "ꋌ", "cyp": "ꋍ", "cyrx": "ꋎ", "cyr": "ꋏ", "zzit": "ꋐ", "zzix": "ꋑ", "zzi": "ꋒ", "zzip": "ꋓ", "zziet": "ꋔ", "zziex": "ꋕ", "zzie": "ꋖ", "zziep": "ꋗ", "zzat": "ꋘ", "zzax": "ꋙ", "zza": "ꋚ", "zzap": "ꋛ", "zzox": "ꋜ", "zzo": "ꋝ", "zzop": "ꋞ", "zzex": "ꋟ", "zze": "ꋠ", "zzep": "ꋡ", "zzux": "ꋢ", "zzu": "ꋣ", "zzup": "ꋤ", "zzurx": "ꋥ", "zzur": "ꋦ", "zzyt": "ꋧ", "zzyx": "ꋨ", "zzy": "ꋩ", "zzyp": "ꋪ", "zzyrx": "ꋫ", "zzyr": "ꋬ", "nzit": "ꋭ", "nzix": "ꋮ", "nzi": "ꋯ", "nzip": "ꋰ", "nziex": "ꋱ", "nzie": "ꋲ", "nziep": "ꋳ", "nzat": "ꋴ", "nzax": "ꋵ", "nza": "ꋶ", "nzap": "ꋷ", "nzuox": "ꋸ", "nzuo": "ꋹ", "nzox": "ꋺ", "nzop": "ꋻ", "nzex": "ꋼ", "nze": "ꋽ", "nzux": "ꋾ", "nzu": "ꋿ", "nzup": "ꌀ", "nzurx": "ꌁ", "nzur": "ꌂ", "nzyt": "ꌃ", "nzyx": "ꌄ", "nzy": "ꌅ", "nzyp": "ꌆ", "nzyrx": "ꌇ", "nzyr": "ꌈ", "sit": "ꌉ", "six": "ꌊ", "si": "ꌋ", "sip": "ꌌ", "siex": "ꌍ", "sie": "ꌎ", "siep": "ꌏ", "sat": "ꌐ", "sax": "ꌑ", "sa": "ꌒ", "sap": "ꌓ", "suox": "ꌔ", "suo": "ꌕ", "suop": "ꌖ", "sot": "ꌗ", "sox": "ꌘ", "so": "ꌙ", "sop": "ꌚ", "sex": "ꌛ", "se": "ꌜ", "sep": "ꌝ", "sut": "ꌞ", "sux": "ꌟ", "su": "ꌠ", "sup": "ꌡ", "surx": "ꌢ", "sur": "ꌣ", "syt": "ꌤ", "syx": "ꌥ", "sy": "ꌦ", "syp": "ꌧ", "syrx": "ꌨ", "syr": "ꌩ", "ssit": "ꌪ", "ssix": "ꌫ", "ssi": "ꌬ", "ssip": "ꌭ", "ssiex": "ꌮ", "ssie": "ꌯ", "ssiep": "ꌰ", "ssat": "ꌱ", "ssax": "ꌲ", "ssa": "ꌳ", "ssap": "ꌴ", "ssot": "ꌵ", "ssox": "ꌶ", "sso": "ꌷ", "ssop": "ꌸ", "ssex": "ꌹ", "sse": "ꌺ", "ssep": "ꌻ", "ssut": "ꌼ", "ssux": "ꌽ", "ssu": "ꌾ", "ssup": "ꌿ", "ssyt": "ꍀ", "ssyx": "ꍁ", "ssy": "ꍂ", "ssyp": "ꍃ", "ssyrx": "ꍄ", "ssyr": "ꍅ", "zhat": "ꍆ", "zhax": "ꍇ", "zha": "ꍈ", "zhap": "ꍉ", "zhuox": "ꍊ", "zhuo": "ꍋ", "zhuop": "ꍌ", "zhot": "ꍍ", "zhox": "ꍎ", "zho": "ꍏ", "zhop": "ꍐ", "zhet": "ꍑ", "zhex": "ꍒ", "zhe": "ꍓ", "zhep": "ꍔ", "zhut": "ꍕ", "zhux": "ꍖ", "zhu": "ꍗ", "zhup": "ꍘ", "zhurx": "ꍙ", "zhur": "ꍚ", "zhyt": "ꍛ", "zhyx": "ꍜ", "zhy": "ꍝ", "zhyp": "ꍞ", "zhyrx": "ꍟ", "zhyr": "ꍠ", "chat": "ꍡ", "chax": "ꍢ", "cha": "ꍣ", "chap": "ꍤ", "chuot": "ꍥ", "chuox": "ꍦ", "chuo": "ꍧ", "chuop": "ꍨ", "chot": "ꍩ", "chox": "ꍪ", "cho": "ꍫ", "chop": "ꍬ", "chet": "ꍭ", "chex": "ꍮ", "che": "ꍯ", "chep": "ꍰ", "chux": "ꍱ", "chu": "ꍲ", "chup": "ꍳ", "churx": "ꍴ", "chur": "ꍵ", "chyt": "ꍶ", "chyx": "ꍷ", "chy": "ꍸ", "chyp": "ꍹ", "chyrx": "ꍺ", "chyr": "ꍻ", "rrax": "ꍼ", "rra": "ꍽ", "rruox": "ꍾ", "rruo": "ꍿ", "rrot": "ꎀ", "rrox": "ꎁ", "rro": "ꎂ", "rrop": "ꎃ", "rret": "ꎄ", "rrex": "ꎅ", "rre": "ꎆ", "rrep": "ꎇ", "rrut": "ꎈ", "rrux": "ꎉ", "rru": "ꎊ", "rrup": "ꎋ", "rrurx": "ꎌ", "rrur": "ꎍ", "rryt": "ꎎ", "rryx": "ꎏ", "rry": "ꎐ", "rryp": "ꎑ", "rryrx": "ꎒ", "rryr": "ꎓ", "nrat": "ꎔ", "nrax": "ꎕ", "nra": "ꎖ", "nrap": "ꎗ", "nrox": "ꎘ", "nro": "ꎙ", "nrop": "ꎚ", "nret": "ꎛ", "nrex": "ꎜ", "nre": "ꎝ", "nrep": "ꎞ", "nrut": "ꎟ", "nrux": "ꎠ", "nru": "ꎡ", "nrup": "ꎢ", "nrurx": "ꎣ", "nrur": "ꎤ", "nryt": "ꎥ", "nryx": "ꎦ", "nry": "ꎧ", "nryp": "ꎨ", "nryrx": "ꎩ", "nryr": "ꎪ", "shat": "ꎫ", "shax": "ꎬ", "sha": "ꎭ", "shap": "ꎮ", "shuox": "ꎯ", "shuo": "ꎰ", "shuop": "ꎱ", "shot": "ꎲ", "shox": "ꎳ", "sho": "ꎴ", "shop": "ꎵ", "shet": "ꎶ", "shex": "ꎷ", "she": "ꎸ", "shep": "ꎹ", "shut": "ꎺ", "shux": "ꎻ", "shu": "ꎼ", "shup": "ꎽ", "shurx": "ꎾ", "shur": "ꎿ", "shyt": "ꏀ", "shyx": "ꏁ", "shy": "ꏂ", "shyp": "ꏃ", "shyrx": "ꏄ", "shyr": "ꏅ", "rat": "ꏆ", "rax": "ꏇ", "ra": "ꏈ", "rap": "ꏉ", "ruox": "ꏊ", "ruo": "ꏋ", "ruop": "ꏌ", "rot": "ꏍ", "rox": "ꏎ", "ro": "ꏏ", "rop": "ꏐ", "rex": "ꏑ", "re": "ꏒ", "rep": "ꏓ", "rut": "ꏔ", "rux": "ꏕ", "ru": "ꏖ", "rup": "ꏗ", "rurx": "ꏘ", "rur": "ꏙ", "ryt": "ꏚ", "ryx": "ꏛ", "ry": "ꏜ", "ryp": "ꏝ", "ryrx": "ꏞ", "ryr": "ꏟ", "jit": "ꏠ", "jix": "ꏡ", "ji": "ꏢ", "jip": "ꏣ", "jiet": "ꏤ", "jiex": "ꏥ", "jie": "ꏦ", "jiep": "ꏧ", "juot": "ꏨ", "juox": "ꏩ", "juo": "ꏪ", "juop": "ꏫ", "jot": "ꏬ", "jox": "ꏭ", "jo": "ꏮ", "jop": "ꏯ", "jut": "ꏰ", "jux": "ꏱ", "ju": "ꏲ", "jup": "ꏳ", "jurx": "ꏴ", "jur": "ꏵ", "jyt": "ꏶ", "jyx": "ꏷ", "jy": "ꏸ", "jyp": "ꏹ", "jyrx": "ꏺ", "jyr": "ꏻ", "qit": "ꏼ", "qix": "ꏽ", "qi": "ꏾ", "qip": "ꏿ", "qiet": "ꐀ", "qiex": "ꐁ", "qie": "ꐂ", "qiep": "ꐃ", "quot": "ꐄ", "quox": "ꐅ", "quo": "ꐆ", "quop": "ꐇ", "qot": "ꐈ", "qox": "ꐉ", "qo": "ꐊ", "qop": "ꐋ", "qut": "ꐌ", "qux": "ꐍ", "qu": "ꐎ", "qup": "ꐏ", "qurx": "ꐐ", "qur": "ꐑ", "qyt": "ꐒ", "qyx": "ꐓ", "qy": "ꐔ", "qyp": "ꐕ", "qyrx": "ꐖ", "qyr": "ꐗ", "jjit": "ꐘ", "jjix": "ꐙ", "jji": "ꐚ", "jjip": "ꐛ", "jjiet": "ꐜ", "jjiex": "ꐝ", "jjie": "ꐞ", "jjiep": "ꐟ", "jjuox": "ꐠ", "jjuo": "ꐡ", "jjuop": "ꐢ", "jjot": "ꐣ", "jjox": "ꐤ", "jjo": "ꐥ", "jjop": "ꐦ", "jjut": "ꐧ", "jjux": "ꐨ", "jju": "ꐩ", "jjup": "ꐪ", "jjurx": "ꐫ", "jjur": "ꐬ", "jjyt": "ꐭ", "jjyx": "ꐮ", "jjy": "ꐯ", "jjyp": "ꐰ", "njit": "ꐱ", "njix": "ꐲ", "nji": "ꐳ", "njip": "ꐴ", "njiet": "ꐵ", "njiex": "ꐶ", "njie": "ꐷ", "njiep": "ꐸ", "njuox": "ꐹ", "njuo": "ꐺ", "njot": "ꐻ", "njox": "ꐼ", "njo": "ꐽ", "njop": "ꐾ", "njux": "ꐿ", "nju": "ꑀ", "njup": "ꑁ", "njurx": "ꑂ", "njur": "ꑃ", "njyt": "ꑄ", "njyx": "ꑅ", "njy": "ꑆ", "njyp": "ꑇ", "njyrx": "ꑈ", "njyr": "ꑉ", "nyit": "ꑊ", "nyix": "ꑋ", "nyi": "ꑌ", "nyip": "ꑍ", "nyiet": "ꑎ", "nyiex": "ꑏ", "nyie": "ꑐ", "nyiep": "ꑑ", "nyuox": "ꑒ", "nyuo": "ꑓ", "nyuop": "ꑔ", "nyot": "ꑕ", "nyox": "ꑖ", "nyo": "ꑗ", "nyop": "ꑘ", "nyut": "ꑙ", "nyux": "ꑚ", "nyu": "ꑛ", "nyup": "ꑜ", "xit": "ꑝ", "xix": "ꑞ", "xi": "ꑟ", "xip": "ꑠ", "xiet": "ꑡ", "xiex": "ꑢ", "xie": "ꑣ", "xiep": "ꑤ", "xuox": "ꑥ", "xuo": "ꑦ", "xot": "ꑧ", "xox": "ꑨ", "xo": "ꑩ", "xop": "ꑪ", "xyt": "ꑫ", "xyx": "ꑬ", "xy": "ꑭ", "xyp": "ꑮ", "xyrx": "ꑯ", "xyr": "ꑰ", "yit": "ꑱ", "yix": "ꑲ", "yi": "ꑳ", "yip": "ꑴ", "yiet": "ꑵ", "yiex": "ꑶ", "yie": "ꑷ", "yiep": "ꑸ", "yuot": "ꑹ", "yuox": "ꑺ", "yuo": "ꑻ", "yuop": "ꑼ", "yot": "ꑽ", "yox": "ꑾ", "yo": "ꑿ", "yop": "ꒀ", "yut": "ꒁ", "yux": "ꒂ", "yu": "ꒃ", "yup": "ꒄ", "yurx": "ꒅ", "yur": "ꒆ", "yyt": "ꒇ", "yyx": "ꒈ", "yy": "ꒉ", "yyp": "ꒊ", "yyrx": "ꒋ", "yyr": "ꒌ"};
const YI_KEYS = Object.keys(YI_MAP).sort(byLen);
SCHEMES.ii = { group:"", label:"Yi (Nuosu)", type:"yi", map: YI_MAP };
function convertYi(text) {
  const t = text.normalize("NFC").toLowerCase();
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\" || c === "'") { i++; continue; }
    const k = YI_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += YI_MAP[k]; i += k.length; continue; }
    if (c === "," ) { out += "\uFF0C"; i++; continue; }
    if (c === "." && (!t[i + 1] || /\s/.test(t[i + 1]))) { out += "\u3002"; i++; continue; }
    out += c; i++;
  }
  return out;
}


/* ---------- Persisch, Urdu, Paschto, Sorani (Arabisch-Varianten) ---------- */
const PERSO = {"fa": {"cons": {"b": "ب", "p": "پ", "t": "ت", "ṯ": "ث", "ḥ": "ح", "kh": "خ", "x": "خ", "ḫ": "خ", "d": "د", "ẕ": "ذ", "r": "ر", "z": "ز", "zh": "ژ", "ž": "ژ", "s": "س", "sh": "ش", "š": "ش", "ṣ": "ص", "ḍ": "ض", "ṭ": "ط", "ẓ": "ظ", "`": "ع", "ʿ": "ع", "gh": "غ", "ġ": "غ", "f": "ف", "q": "ق", "k": "ک", "g": "گ", "l": "ل", "m": "م", "n": "ن", "v": "و", "w": "و", "h": "ه", "y": "ی", "'": "ء", "ʼ": "ء", "ch": "چ", "č": "چ", "j": "ج", "th": "ث", "dh": "ذ"}, "upper": {"s": "ص", "t": "ط", "d": "ض", "z": "ظ", "h": "ح"}, "vow": {"â": ["آ", "ا", "ا"], "ā": ["آ", "ا", "ا"], "aa": ["آ", "ا", "ا"], "a": ["ا", "", "ه"], "e": ["ا", "", "ه"], "o": ["ا", "", "و"], "i": ["ای", "ی", "ی"], "ī": ["ای", "ی", "ی"], "î": ["ای", "ی", "ی"], "ii": ["ای", "ی", "ی"], "ee": ["ای", "ی", "ی"], "u": ["او", "و", "و"], "ū": ["او", "و", "و"], "û": ["او", "و", "و"], "uu": ["او", "و", "و"], "oo": ["او", "و", "و"]}, "dig": "۰۱۲۳۴۵۶۷۸۹"}, "ur": {"cons": {"b": "ب", "p": "پ", "t": "ت", "ṯ": "ث", "ḥ": "ح", "kh": "خ", "x": "خ", "ḫ": "خ", "d": "د", "ẕ": "ذ", "r": "ر", "z": "ز", "zh": "ژ", "ž": "ژ", "s": "س", "sh": "ش", "š": "ش", "ṣ": "ص", "ḍ": "ڈ", "ṭ": "ٹ", "ẓ": "ظ", "`": "ع", "ʿ": "ع", "gh": "غ", "ġ": "غ", "f": "ف", "q": "ق", "k": "ک", "g": "گ", "l": "ل", "m": "م", "n": "ن", "v": "و", "w": "و", "h": "ہ", "y": "ی", "'": "ء", "ʼ": "ء", "ch": "چ", "č": "چ", "j": "ج", "ṛ": "ڑ", "ñ": "ں", "ʰ": "ھ", "bh": "بھ", "ph": "پھ", "th": "تھ", "ṭh": "ٹھ", "jh": "جھ", "chh": "چھ", "dh": "دھ", "ḍh": "ڈھ", "ṛh": "ڑھ", "lh": "لھ", "mh": "مھ", "nh": "نھ"}, "upper": {"s": "ص", "t": "ط", "d": "ض", "z": "ظ", "h": "ح"}, "vow": {"â": ["آ", "ا", "ا"], "ā": ["آ", "ا", "ا"], "aa": ["آ", "ا", "ا"], "a": ["ا", "", "ا"], "i": ["ا", "", "ی"], "u": ["ا", "", "و"], "ī": ["ای", "ی", "ی"], "î": ["ای", "ی", "ی"], "ii": ["ای", "ی", "ی"], "ee": ["ای", "ی", "ی"], "ū": ["او", "و", "و"], "û": ["او", "و", "و"], "uu": ["او", "و", "و"], "oo": ["او", "و", "و"], "e": ["ای", "ی", "ے"], "ai": ["ای", "ی", "ے"], "o": ["او", "و", "و"], "au": ["او", "و", "و"]}, "dig": "۰۱۲۳۴۵۶۷۸۹"}, "ps": {"cons": {"b": "ب", "p": "پ", "t": "ت", "ṯ": "ث", "ḥ": "ح", "kh": "خ", "x": "ښ", "ḫ": "خ", "d": "د", "ẕ": "ذ", "r": "ر", "z": "ز", "zh": "ژ", "ž": "ژ", "s": "س", "sh": "ش", "š": "ش", "ṣ": "ص", "ḍ": "ډ", "ṭ": "ټ", "ẓ": "ظ", "`": "ع", "ʿ": "ع", "gh": "غ", "ġ": "غ", "f": "ف", "q": "ق", "k": "ک", "g": "ګ", "l": "ل", "m": "م", "n": "ن", "v": "و", "w": "و", "h": "ه", "y": "ی", "'": "ء", "ʼ": "ء", "ch": "چ", "č": "چ", "j": "ج", "ṛ": "ړ", "ṇ": "ڼ", "ts": "څ", "dz": "ځ", "ǵ": "ږ", "tt": "ټ", "dd": "ډ", "rr": "ړ", "nn": "ڼ"}, "upper": {"s": "ص", "t": "ط", "d": "ض", "z": "ظ", "h": "ح"}, "vow": {"â": ["آ", "ا", "ا"], "ā": ["آ", "ا", "ا"], "aa": ["آ", "ا", "ا"], "a": ["ا", "", "ه"], "ə": ["ا", "", "ه"], "e": ["اې", "ې", "ې"], "ey": ["ۍ", "ۍ", "ۍ"], "i": ["ا", "", "ی"], "ī": ["ای", "ی", "ی"], "î": ["ای", "ی", "ی"], "ii": ["ای", "ی", "ی"], "ee": ["ای", "ی", "ی"], "u": ["ا", "", "و"], "ū": ["او", "و", "و"], "û": ["او", "و", "و"], "uu": ["او", "و", "و"], "oo": ["او", "و", "و"], "o": ["او", "و", "و"]}, "dig": "۰۱۲۳۴۵۶۷۸۹"}, "ckb": {"cons": {"b": "ب", "p": "پ", "t": "ت", "c": "ج", "ç": "چ", "ch": "چ", "ḥ": "ح", "x": "خ", "kh": "خ", "d": "د", "r": "ر", "ř": "ڕ", "rr": "ڕ", "z": "ز", "j": "ژ", "zh": "ژ", "s": "س", "ş": "ش", "sh": "ش", "ṣ": "ص", "ḍ": "ض", "ṭ": "ط", "ẓ": "ظ", "`": "ع", "ʿ": "ع", "ẍ": "غ", "gh": "غ", "f": "ف", "v": "ڤ", "q": "ق", "k": "ک", "g": "گ", "l": "ل", "ł": "ڵ", "ll": "ڵ", "m": "م", "n": "ن", "h": "ه", "w": "و", "y": "ی", "'": "ئ", "ʼ": "ئ"}, "upper": {"s": "ص", "t": "ط", "d": "ض", "z": "ظ", "h": "ح"}, "vow": {"a": ["ئا", "ا", "ا"], "â": ["ئا", "ا", "ا"], "e": ["ئە", "ە", "ە"], "ê": ["ئێ", "ێ", "ێ"], "i": ["ئ", "", "ی"], "î": ["ئی", "ی", "ی"], "ii": ["ئی", "ی", "ی"], "o": ["ئۆ", "ۆ", "ۆ"], "u": ["ئو", "و", "و"], "û": ["ئوو", "وو", "وو"], "uu": ["ئوو", "وو", "وو"]}, "dig": "٠١٢٣٤٥٦٧٨٩"}};
const PERSO_LABEL = { fa:"Persisch (Farsi)", ur:"Urdu", ps:"Paschto", ckb:"Kurdisch (Sorani)" };
for (const id in PERSO) {
  const D = PERSO[id];
  D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
  const map = Object.assign({}, D.cons);
  for (const k in D.upper) map[k.toUpperCase()] = D.upper[k];
  for (const k in D.vow) { const f = D.vow[k]; map[k] = [...new Set([f[0], f[1] || "∅", f[2]])].join(" · "); }
  SCHEMES[id] = { group:"", label:PERSO_LABEL[id], type:"perso", rtl:true, noCase:true, map };
}
function persoWord(w, D, az) {
  const toks = [];
  for (let i = 0; i < w.length;) {
    if (w[i] === "\\") { toks.push({ sep:true }); i++; continue; }
    let k = null;
    for (const key of D.keys) if (w.substr(i, key.length).toLowerCase() === key) { k = key; break; }
    if (!k) { toks.push({ lit:w[i] }); i++; continue; }
    toks.push({ k, up: w[i] !== w[i].toLowerCase() });
    i += k.length;
  }
  const real = toks.filter(t => !t.sep);
  let out = "", idx = 0;
  for (const t of toks) {
    if (t.sep) continue;
    const first = idx === 0, last = idx === real.length - 1;
    idx++;
    if (t.lit !== undefined) { out += az && /^[0-9]$/.test(t.lit) ? D.dig[+t.lit] : t.lit; continue; }
    const v = D.vow[t.k];
    if (v) { out += first ? v[0] : last ? v[2] : v[1]; continue; }
    out += (t.up && D.upper[t.k]) || D.cons[t.k];
  }
  return out;
}
const AZ_OLD = new Set(["sd", "pnb"]);
function convertPerso(text, id) {
  const D = PERSO[id];
  let src = text.normalize("NFC");
  if (id === "fa") src = src.replace(/-e(?![\p{L}'`\\])/gu, "").replace(/-ye(?![\p{L}'`\\])/gu, "ی");
  const az = AZ_OLD.has(id);
  const parts = src.split(az ? /([\p{L}\p{M}\p{N}'`\\]+)/u : /([\p{L}\p{M}'`\\]+)/u);
  const PUNCT = { ",":"،", ";":"؛", "?":"؟" };
  return parts.map((p, n) => n % 2 && !(az && /^\p{N}+$/u.test(p)) ? persoWord(p, D, az)
    : p.replace(/[0-9]/g, d => D.dig[+d]).replace(/[,;?]/g, c => PUNCT[c])).join("");
}

/* ---------- Sindhi und Shahmukhi (Panjabi): weitere Arabisch-Varianten, gleiche Technik wie fa/ur/ps/ckb ---------- */
Object.assign(PERSO, {
  sd: { cons: {
      'b': 'ب', 'b\u0324': 'ٻ', 'bb': 'ٻ', 'bh': 'ڀ', 'p': 'پ', 'ph': 'ڦ',
      't': 'ت', 'th': 'ٿ', 'ṭ': 'ٽ', 'tt': 'ٽ', 'ṭh': 'ٺ', 'thh': 'ٺ',
      'ṯ': 'ث', 'j': 'ج', 'jh': 'جھ', 'j\u0308': 'ڄ', 'jj': 'ڄ', 'ñ': 'ڃ',
      'njn': 'ڃ', 'c': 'چ', 'ch': 'چ', 'č': 'چ', 'chh': 'ڇ', 'ḥ': 'ح',
      'x': 'خ', 'ḵ': 'خ', 'd': 'د', 'dh': 'ڌ', 'd\u0324': 'ڏ', 'dd': 'ڏ',
      'ḍ': 'ڊ', "d'": 'ڊ', 'ḍh': 'ڍ', 'dhh': 'ڍ', 'ẕ': 'ذ', 'r': 'ر',
      'ṛ': 'ڙ', 'rr': 'ڙ', 'z': 'ز', 's': 'س', 'sh': 'ش', 'š': 'ش',
      'ṣ': 'ص', 'ẓ': 'ض', 'z\u0324': 'ظ', 't\u0324': 'ط', 'ʿ': 'ع', '`': 'ع',
      'ġ': 'غ', "g'": 'غ', 'ghh': 'غ', 'f': 'ف', 'q': 'ق', 'k': 'ڪ',
      'kh': 'ک', 'khh': 'ک', 'kk': 'ک', 'g': 'گ', 'gh': 'گھ', 'gg': 'ڳ',
      'g\u0308': 'ڳ', 'ṅ': 'ڱ', 'ngn': 'ڱ', 'l': 'ل', 'lh': 'لھ', 'm': 'م',
      'mh': 'مھ', 'n': 'ن', 'nh': 'نھ', 'ṇ': 'ڻ', 'nn': 'ڻ', 'v': 'و',
      'w': 'و', 'h': 'ه', 'ʰ': 'ھ', 'y': 'ي', "'": 'ء', 'ʼ': 'ء'
    },
    upper: { s: 'ص', t: 'ط', d: 'ض', z: 'ظ', h: 'ح' },
    vow: {
      'â': ['آ', 'ا', 'ا'], 'ā': ['آ', 'ا', 'ا'], 'aa': ['آ', 'ا', 'ا'], 'a': ['ا', '', 'ا'],
      'i': ['ا', '', 'ي'], 'u': ['ا', '', 'و'], 'ī': ['اي', 'ي', 'ي'], 'î': ['اي', 'ي', 'ي'],
      'ii': ['اي', 'ي', 'ي'], 'ee': ['اي', 'ي', 'ي'], 'ū': ['او', 'و', 'و'], 'û': ['او', 'و', 'و'],
      'uu': ['او', 'و', 'و'], 'oo': ['او', 'و', 'و'], 'e': ['اي', 'ي', 'ي'], 'ai': ['اي', 'ي', 'ي'],
      'o': ['او', 'و', 'و'], 'au': ['او', 'و', 'و']
    },
    dig: '۰۱۲۳۴۵۶۷۸۹' },
  pnb: { cons: {
      'b': 'ب', 'bh': 'بھ', 'p': 'پ', 'ph': 'پھ', 't': 'ت', 'th': 'تھ',
      'ṭ': 'ٹ', 'ṭh': 'ٹھ', 'ṯ': 'ث', 'j': 'ج', 'jh': 'جھ', 'c': 'چ',
      'ch': 'چ', 'č': 'چ', 'chh': 'چھ', 'ḥ': 'ح', 'x': 'خ', 'ḫ': 'خ',
      'kh': 'کھ', 'd': 'د', 'dh': 'دھ', 'ḍ': 'ڈ', 'ḍh': 'ڈھ', 'ẕ': 'ذ',
      'r': 'ر', 'ṛ': 'ڑ', 'ṛh': 'ڑھ', 'z': 'ز', 'zh': 'ژ', 'ž': 'ژ',
      's': 'س', 'sh': 'ش', 'š': 'ش', 'ṣ': 'ص', 'ẓ': 'ض', 't\u0324': 'ط',
      'z\u0324': 'ظ', 'ʿ': 'ع', '`': 'ع', 'ġ': 'غ', 'gh': 'گھ', 'f': 'ف',
      'q': 'ق', 'k': 'ک', 'g': 'گ', 'l': 'ل', 'lh': 'لھ', 'ḷ': 'ࣇ',
      'm': 'م', 'mh': 'مھ', 'n': 'ن', 'nh': 'نھ', 'ṇ': 'ݨ', 'ñ': 'ں',
      'ʰ': 'ھ', 'v': 'و', 'w': 'و', 'h': 'ہ', 'y': 'ی', "'": 'ء',
      'ʼ': 'ء'
    },
    upper: { s: 'ص', t: 'ط', d: 'ض', z: 'ظ', h: 'ح' },
    vow: {
      'â': ['آ', 'ا', 'ا'], 'ā': ['آ', 'ا', 'ا'], 'aa': ['آ', 'ا', 'ا'], 'a': ['ا', '', 'ا'],
      'i': ['ا', '', 'ی'], 'u': ['ا', '', 'و'], 'ī': ['ای', 'ی', 'ی'], 'î': ['ای', 'ی', 'ی'],
      'ii': ['ای', 'ی', 'ی'], 'ee': ['ای', 'ی', 'ی'], 'ū': ['او', 'و', 'و'], 'û': ['او', 'و', 'و'],
      'uu': ['او', 'و', 'و'], 'oo': ['او', 'و', 'و'], 'e': ['اے', 'ی', 'ے'], 'ai': ['اے', 'ی', 'ے'],
      'o': ['او', 'و', 'و'], 'au': ['او', 'و', 'و']
    },
    dig: '۰۱۲۳۴۵۶۷۸۹' }
});
Object.assign(PERSO_LABEL, { sd: 'Sindhi (Arabische Schrift)', pnb: 'Shahmukhi (Punjabi)' });
for (const id of ['sd', 'pnb']) {
  const D = PERSO[id];
  D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
  const map = Object.assign({}, D.cons);
  for (const k in D.upper) map[k.toUpperCase()] = D.upper[k];
  for (const k in D.vow) { const f = D.vow[k]; map[k] = [...new Set([f[0], f[1] || '\u2205', f[2]])].join(' \u00B7 '); }
  SCHEMES[id] = { group: '', label: PERSO_LABEL[id], type: 'perso', rtl: true, noCase: true, map };
}

/* ---------- Bosnisch in Arebica (Čauševićs Matufovica, historisch) ---------- */
Object.assign(PERSO, {
  bsar: { cons: {
      'b': 'ب', 'c': 'ڄ', 'č': 'چ', 'ch': 'چ', 'ć': 'ڃ', 'd': 'د', 'dž': 'ج',
      'dzh': 'ج', 'đ': 'ݗ', 'dj': 'ݗ', 'f': 'ف', 'g': 'غ', 'h': 'ح', 'j': 'ي',
      'k': 'ق', 'l': 'ل', 'lj': 'ڵ', 'm': 'م', 'n': 'ن', 'nj': 'ݩ', 'p': 'پ',
      'r': 'ر', 's': 'س', 'š': 'ش', 'sh': 'ش', 't': 'ت', 'v': 'و', 'z': 'ز',
      'ž': 'ژ', 'zh': 'ژ'
    },
    upper: {},
    vow: {
      'a': ['آ', 'ا', 'ا'], 'e': ['ە', 'ە', 'ە'],
      'i': ['ا\u0656ى', 'ا\u0656ى', 'ا\u0656ى'], 'o': ['ۉ', 'ۉ', 'ۉ'],
      'u': ['ۆ', 'ۆ', 'ۆ']
    },
    dig: '٠١٢٣٤٥٦٧٨٩' }
});
Object.assign(PERSO_LABEL, { bsar: 'Bosnisch-Arabisch (Arebica)' });
for (const id of ['bsar']) {
  const D = PERSO[id];
  D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
  const map = Object.assign({}, D.cons);
  for (const k in D.upper) map[k.toUpperCase()] = D.upper[k];
  for (const k in D.vow) { const f = D.vow[k]; map[k] = [...new Set([f[0], f[1] || '\u2205', f[2]])].join(' \u00B7 '); }
  SCHEMES[id] = { group: '', label: PERSO_LABEL[id], type: 'perso', rtl: true, noCase: true, map };
}

/* ---------- Belarussisch in arabischer Schrift (Kitab, Arabica): Eingabe in der Łacinka ---------- */
const KT_PLAIN = { b: 'ب', p: 'پ', f: 'ف', m: 'م', l: 'ل', 'ł': 'ل', n: 'ن', 'ń': 'ن', r: 'ر', h: 'ه', g: 'غ', ch: 'ح',
  'č': 'چ', 'š': 'ش', 'ž': 'ژ', 'dž': 'ج', d: 'د', dz: 'ࢮ', 'dź': 'ࢮ', v: 'و', w: 'و', 'ŭ': 'و',
  'ś': 'ث', 'ź': 'ز', 'ć': 'س', tj: 'ت', kj: 'ك', j: 'ی', y: 'ی', o: 'و', u: 'و', "'": 'ع', '\u2019': 'ع' };
const KT_PAIR = { z: ['ض', 'ز'], s: ['ص', 'ث'], t: ['ط', 'ت'], c: ['ࢯ', 'س'], k: ['ق', 'ك'] };
const KT_DIGRAPHS = ['dž', 'dź', 'dz', 'ch', 'tj', 'kj'];
const KT_VOWELS = 'aeiouy';
function ktUnits(w) {
  const us = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const two = w.substr(i, 2);
    const u = KT_DIGRAPHS.includes(two) ? two : w[i];
    us.push({ u, sep }); sep = false; i += u.length;
  }
  return us;
}
function ktWord(w) {
  const us = ktUnits(w);
  let out = '';
  us.forEach((x, k) => {
    const u = x.u, prev = us[k - 1], next = us[k + 1];
    const nextU = next && !next.sep ? next.u : '';
    if (u === 'a' || u === 'e') { out += (k === 0 || x.sep) ? 'ا' : ''; return; }
    if (u === 'i') {
      const soft = prev && !x.sep && !KT_VOWELS.includes(prev.u) && prev.u !== 'j' && prev.u !== "'" && nextU !== '' && 'aeou'.includes(nextU);
      out += soft ? '' : 'ی'; return;
    }
    if (Object.prototype.hasOwnProperty.call(KT_PAIR, u)) { out += KT_PAIR[u][nextU === 'i' ? 1 : 0]; return; }
    out += Object.prototype.hasOwnProperty.call(KT_PLAIN, u) ? KT_PLAIN[u] : u;
  });
  return out;
}
function convertKitab(text) {
  const DIG = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';
  const PUNCT = { ',': '\u060C', ';': '\u061B', '?': '\u061F' };
  const parts = text.normalize('NFC').split(/([\p{L}\p{M}'\u2019`\\]+)/u);
  return parts.map((p, n) => n % 2 ? ktWord(p.toLowerCase())
    : p.replace(/[0-9]/g, d => DIG[+d]).replace(/[,;?]/g, c => PUNCT[c])).join('');
}
const KT_KEYS = ['b', 'p', 'v', 'f', 'm', 'l', 'ł', 'n', 'ń', 'r', 'h', 'g', 'ch', 'č', 'š', 'ž', 'dž', 'd', 'dz', 'dź',
  'z', 'ź', 's', 'ś', 't', 'tj', 'c', 'ć', 'k', 'kj', 'j', 'ŭ', "'", 'a', 'e', 'i', 'o', 'u', 'y', 'ja', 'je', 'ju', 'jo'];
SCHEMES.bear = { group: '', label: 'Belarussisch-Arabisch (Kitab)', type: 'kitab', rtl: true, noCase: true,
  map: Object.fromEntries(KT_KEYS.map(k => [k, ktWord(k)])) };

/* ---------- Vokalzeichen (Harakat) für Persisch, Urdu, Paschto und Sorani ----------
   Mit marks (Option vowels) setzt der Konverter Fatha, Kasra und Damma für kurze Vokale, Schadda bei
   doppeltem Konsonanten und Sukun bei Konsonant vor Konsonant (nicht am Wortanfang).
   Ab 1.4.0 gelten auch ohne marks: Tanwin mit Markierung (+an, +in, +un am Wortende), Madda und
   Hamza-Träger (أ إ ؤ ئ) für den Apostroph in Persisch, Urdu und Paschto (nicht Sorani). Ohne marks
   entfallen Fatha, Kasra, Damma, Schadda, Sukun und das Sukun auf dem Hamza-Träger.
   Hamza am Wortanfang: أ bei a und u, إ bei i. In der Wortmitte und am Wortende gilt der stärkere
   Vokal von Hamza und vorangehendem Vokal (Kasra vor Damma vor Fatha): ئ, ؤ, أ; ohne Vokal steht ء.
   Madda آ steht, wenn auf den Apostroph langes â/ā/aa folgt und kein Kasra oder Damma davorsteht. */
const convertPersoVowels = (() => {
  const FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SHADDA = "\u0651", SUKUN = "\u0652";
  const TANWIN = { an: "\u064B", in: "\u064D", un: "\u064C" };
  const SHORT = {
    fa: { a: FATHA, e: KASRA, o: DAMMA },
    ur: { a: FATHA, i: KASRA, u: DAMMA },
    ps: { a: FATHA, i: KASRA, u: DAMMA },
    ckb: { i: KASRA }
  };
  const NO_SUKUN = new Set(["\u0621", "\u0626"]);
  const AZ_IDS = new Set(["fa", "ur", "ps", "ckb"]);
  const APOS = new Set(["'", "\u02BC"]);
  const MADDA = new Set(["â", "ā", "aa"]);
  const WORD_FA = /([\p{L}\p{M}\p{N}'`\\]+(?:\+(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\\]))?)/iu;
  const WORD = /([\p{L}\p{M}'`\\]+(?:\+(?:an|in|un)(?![\p{L}\p{M}'`\\]))?)/iu;
  const kind = (k) => /^[ieîīê]/.test(k) ? "i" : /^[uoûū]/.test(k) ? "u" : "a";
  const RANK = { a: 1, u: 2, i: 3 };
  const rank = (k) => (k ? RANK[k] : 0);
  const CARRIER = { a: "\u0623", u: "\u0624", i: "\u0626" };

  function ezafe(c, z, id, marks) {
    const b = c[0], zer = marks ? KASRA : "";
    if (id === "ur") {
      if (b === "\u06D2") return "\u06D3";
      if (b === "\u0627" || b === "\u0648") return c + "\u0626\u06D2";
      if (b === "\u06C1" && z === "\uE001") return "\u06C2" + c.slice(1);
      return c + zer;
    }
    if (z === "\uE001") return b === "\u0647" ? c + "\u0654" : c + "\u06CC" + zer;
    return c + zer;
  }

  function addTanwin(s, t) {
    if (t === "an") {
      const last = s[s.length - 1];
      if (last === "\u0627" || last === "\u0629" || last === "\u0621") return s + TANWIN.an;
      return s + TANWIN.an + "\u0627";
    }
    return s + TANWIN[t];
  }

  function word(w, D, id, marks) {
    let tan = null;
    const m = /\+(an|in|un)$/i.exec(w);
    if (m && m.index > 0) { tan = m[1].toLowerCase(); w = w.slice(0, m.index); }
    const hamza = id !== "ckb";
    const toks = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "\\") { toks.push({ sep: true }); i++; continue; }
      let k = null;
      for (const key of D.keys) if (w.substr(i, key.length).toLowerCase() === key) { k = key; break; }
      if (!k) { toks.push({ lit: w[i] }); i++; continue; }
      toks.push({ k, up: w[i] !== w[i].toLowerCase() });
      i += k.length;
    }
    const real = toks.filter((t) => !t.sep), short = SHORT[id] || {};
    const pieces = [];
    let prevShort = null;
    for (let j = 0; j < real.length; j++) {
      const t = real[j], first = j === 0, last = j === real.length - 1;
      if (t.lit !== undefined) { pieces.push({ kind: "lit", text: AZ_IDS.has(id) && /^[0-9]$/.test(t.lit) ? D.dig[+t.lit] : t.lit }); prevShort = null; continue; }
      const v = D.vow[t.k];
      if (v) {
        let s = first ? v[0] : last ? v[2] : v[1];
        prevShort = null;
        if (short[t.k] && (first || !last)) { if (marks) s += short[t.k]; prevShort = t.k; }
        pieces.push({ kind: "v", text: s });
        continue;
      }
      if (hamza && APOS.has(t.k)) {
        const nx = real[j + 1], nv = nx && nx.k && D.vow[nx.k] ? nx.k : null;
        const pk = prevShort ? kind(prevShort) : null, nk = nv ? kind(nv) : null;
        if (nv && MADDA.has(nv) && (!pk || pk === "a")) { pieces.push({ kind: "h", text: "\u0622" }); j++; prevShort = null; continue; }
        let text = "\u0621", sukun = false;
        if (first) { if (nv) text = nk === "i" ? "\u0625" : "\u0623"; }
        else {
          const best = rank(pk) >= rank(nk) ? pk : nk;
          if (best) text = CARRIER[best];
          sukun = !nv && !!nx && nx.k !== undefined;
        }
        pieces.push({ kind: "h", text, sukun });
        prevShort = null;
        continue;
      }
      prevShort = null;
      pieces.push({ kind: "c", k: t.k, text: (t.up && D.upper[t.k]) || D.cons[t.k] });
    }
    const out = [];
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i], nx = pieces[i + 1];
      if (p.kind === "h" && p.sukun && marks && p.text !== "\u0621") { out.push(p.text + SUKUN); continue; }
      if (p.kind !== "c" || !marks) { out.push(p.text); continue; }
      let s = p.text;
      if (nx && nx.kind === "c" && nx.k === p.k) { s += SHADDA; i++; }
      else if (i > 0 && nx && (nx.kind === "c" || nx.kind === "h") && !NO_SUKUN.has(p.text)) s += SUKUN;
      out.push(s);
    }
    const res = out.join("");
    return tan ? addTanwin(res, tan) : res;
  }

  return function (text, id, marks = true) {
    const D = PERSO[id];
    let src = text.normalize("NFC");
    if (id === "fa" || id === "ur") {
      src = src.replace(/-e(?![\p{L}'`\\])/gu, "\uE000").replace(/-ye(?![\p{L}'`\\])/gu, "\uE001");
    }
    const parts = src.split(AZ_IDS.has(id) ? WORD_FA : WORD);
    const PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
    return parts.map((p, n) => n % 2 && !(AZ_IDS.has(id) && /^\p{N}+$/u.test(p)) ? word(p, D, id, marks)
      : p.replace(/[0-9]/g, (d) => D.dig[+d]).replace(/[,;?]/g, (c) => PUNCT[c])).join("")
      .replace(/([^\uE000\uE001][\u064B-\u0652]*)([\uE000\uE001])/gu, (m, c, z) => ezafe(c, z, id, marks)).replace(/[\uE000\uE001]/g, "");
  };
})();

/* Arabizi in Persisch, Urdu, Paschto, Sorani, Sindhi und Shahmukhi (docs/urs/persisch/persisch.md, P1 bis P3; docs/urs/sindhi-shahmukhi/sindhi-shahmukhi.md, S1): Ziffern im Wort sind Buchstaben */
(() => {
  const AZ = { "2": "\u0621", "3": "\u0639", "3'": "\u063A", "5": "\u062E", "6": "\u0637", "6'": "\u0638", "7": "\u062D", "9": "\u0635", "9'": "\u0636" };
  for (const id of ["fa", "ur", "ps", "ckb", "sd", "pnb"]) {
    const D = PERSO[id];
    Object.assign(D.cons, AZ);
    D.keys = Object.keys(Object.assign({}, D.cons, D.vow)).sort(byLen);
    Object.assign(SCHEMES[id].map, AZ);
  }
})();
/* ---------- Arabisch B: Hocharabisch aus gängiger Umschrift (DIN 31635 mit ASCII-Ersatz und Arabizi) ---------- */
/* Eingabe: ā ī ū (oder aa ii uu, ee oo), ṯ ǧ ḥ ḫ ḏ š ṣ ḍ ṭ ẓ ʿ ġ ʾ sowie th j kh dh sh gh; S T D Z H = ص ط ض ظ ح.
   Kurze Vokale stehen nur mit der Option vowels (Fatha, Kasra, Damma, Sukun, Schadda); Doppelkonsonant = ein Buchstabe.
   Vokal am Wortanfang = Hamza-Träger (أ إ), ʾā = آ. Artikel al- (ال), ash-shams: Schadda auf dem Sonnenbuchstaben.
   Wortende: â á ý y_ = ى, ẗ t_ ah = ة. Arabizi: 2 ء, 3 ع, 3' غ, 5 خ, 6 ط, 6' ظ, 7 ح, 8 ق, 9 ص, 9' ض (nur im Wort). */
const convertArabicB = (() => {
  const nf = (s) => s.normalize("NFC");
  const FATHA = "\u064E", KASRA = "\u0650", DAMMA = "\u064F", SHADDA = "\u0651", SUKUN = "\u0652";
  const TANWIN = { an: "\u064B", in: "\u064D", un: "\u064C" };
  const KIND = { [FATHA]: "a", [KASRA]: "i", [DAMMA]: "u" };
  const RANK = { a: 1, u: 2, i: 3 };
  const SEAT = { a: "\u0623", u: "\u0624", i: "\u0626" };
  const SUN = new Set([..."\u062A\u062B\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0644\u0646"]);
  const CONS = {
    "b": "\u0628", "t": "\u062A", "\u1E6F": "\u062B", "th": "\u062B", "\u01E7": "\u062C", "j": "\u062C", "\u1E25": "\u062D",
    "\u1E2B": "\u062E", "kh": "\u062E", "x": "\u062E", "d": "\u062F", "\u1E0F": "\u0630", "dh": "\u0630", "r": "\u0631", "z": "\u0632",
    "s": "\u0633", "\u0161": "\u0634", "sh": "\u0634", "\u1E63": "\u0635", "\u1E0D": "\u0636", "\u1E6D": "\u0637", "\u1E93": "\u0638",
    "\u02BF": "\u0639", "`": "\u0639", "\u02BB": "\u0639", "\u0121": "\u063A", "gh": "\u063A", "f": "\u0641", "q": "\u0642", "k": "\u0643",
    "l": "\u0644", "m": "\u0645", "n": "\u0646", "h": "\u0647", "w": "\u0648", "y": "\u064A",
    "3": "\u0639", "3'": "\u063A", "5": "\u062E", "6": "\u0637", "6'": "\u0638", "7": "\u062D", "8": "\u0642", "9": "\u0635", "9'": "\u0636"
  };
  const HAMZA = new Set(["'", "\u02BC", "\u02BE", "2"]);
  const UPPER = { s: "\u0635", t: "\u0637", d: "\u0636", z: "\u0638", h: "\u062D" };
  const LONG = { "\u0101": "a", "aa": "a", "\u012B": "i", "ii": "i", "ee": "i", "\u016B": "u", "uu": "u", "oo": "u" };
  const SHORT = { a: FATHA, i: KASRA, u: DAMMA, e: KASRA, o: DAMMA };
  const MAQ = new Set(["\u00E2", "\u00E1", "\u00FD", "y_"]);
  const MARB = new Set(["\u1E97", "t_"]);
  const KEYS = [...Object.keys(CONS), ...HAMZA, ...Object.keys(LONG), ...Object.keys(SHORT), ...MAQ, ...MARB]
    .map(nf).sort((a, b) => b.length - a.length);
  const DIG = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
  const PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
  const WORD = /([\p{L}\p{M}\p{N}'`\u02BB\u02BC\u02BE\u02BF\\_\-]+(?:\+(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\\_\-]))?)/iu;
  const ALLAH = new Set(["all\u0101h", "allah", "allaah"]);

  function tokens(w) {
    const out = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "\\") { out.push({ sep: true }); i++; continue; }
      let k = null;
      for (const key of KEYS) if (w.substr(i, key.length).toLowerCase() === key) { k = key; break; }
      if (!k) { out.push({ lit: w[i], at: i }); i++; continue; }
      out.push({ k, up: w[i] !== w[i].toLowerCase(), at: i, end: i + k.length === w.length });
      i += k.length;
    }
    return out.filter((t) => !t.sep);
  }

  const takes = (p) => p && (p.kind === "c" || p.kind === "h") && !p.mark;

  function build(seg, pieces) {
    const toks = tokens(seg);
    for (let n = 0; n < toks.length; n++) {
      const t = toks[n];
      if (t.lit !== undefined) { pieces.push({ kind: "x", text: t.lit }); continue; }
      const k = t.k, last = pieces[pieces.length - 1];
      if (k === "a" && seg.slice(t.at).toLowerCase() === "ah" && takes(last) && last.kind === "c") {
        last.mark = FATHA; pieces.push({ kind: "c", text: "\u0629", k: "\u0629" }); n++; continue;
      }
      if (MARB.has(k)) { pieces.push({ kind: "c", text: "\u0629", k: "\u0629" }); continue; }
      if (MAQ.has(k) && (t.end || k === "\u00FD" || k === "y_")) {
        if (takes(last)) last.mark = FATHA;
        pieces.push({ kind: "m", text: "\u0649", vk: "a" }); continue;
      }
      if (HAMZA.has(k)) { pieces.push({ kind: "h", text: null, init: pieces.length === 0 }); continue; }
      if (LONG[k] || MAQ.has(k)) {
        const vk = LONG[k] || "a", mark = vk === "a" ? FATHA : vk === "i" ? KASRA : DAMMA;
        const letter = vk === "a" ? "\u0627" : vk === "i" ? "\u064A" : "\u0648";
        if (!pieces.length) {
          if (vk === "a") { pieces.push({ kind: "m", text: "\u0622", vk: "a", madda: true }); continue; }
          pieces.push({ kind: "h", text: vk === "i" ? "\u0625" : "\u0623", init: true, mark });
        } else if (takes(last)) last.mark = mark;
        pieces.push({ kind: "m", text: letter, vk });
        continue;
      }
      if (SHORT[k]) {
        if (!pieces.length) pieces.push({ kind: "h", text: SHORT[k] === KASRA ? "\u0625" : "\u0623", init: true, mark: SHORT[k] });
        else if (takes(last)) last.mark = SHORT[k];
        continue;
      }
      const ch = (t.up && UPPER[k] && k.length === 1) ? UPPER[k] : CONS[k];
      if (last && last.kind === "c" && !last.mark && last.k === ch && ch !== "\u0629") { last.shadda = true; continue; }
      pieces.push({ kind: "c", text: ch, k: ch });
    }
  }

  function resolveHamza(pieces) {
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.kind !== "h" || p.text) continue;
      const nx = pieces[i + 1], pv = pieces[i - 1];
      const nk = p.mark ? KIND[p.mark] : null;
      if (p.init) {
        if (nx && nx.kind === "m" && nx.vk === "a" && nk === "a") { p.text = "\u0622"; p.mark = ""; p.madda = true; nx.skip = true; }
        else p.text = nk === "i" ? "\u0625" : nk ? "\u0623" : "\u0621";
        continue;
      }
      if (nx && nx.kind === "m" && nx.vk === "a" && nk === "a" && !(pv && pv.kind === "m")) {
        const pk = pv && pv.mark ? KIND[pv.mark] : null;
        if (!pk || pk === "a") { p.text = "\u0622"; p.mark = ""; nx.skip = true; continue; }
      }
      if (pv && pv.kind === "m") { p.text = nk === "i" ? "\u0626" : "\u0621"; continue; }
      const pk = pv && pv.mark ? KIND[pv.mark] : null;
      const best = (RANK[pk] || 0) >= (RANK[nk] || 0) ? pk : nk;
      p.text = best ? SEAT[best] : "\u0621";
    }
  }

  function word(w, marks) {
    let tan = null;
    const m = /\+(an|in|un)$/i.exec(w);
    if (m && m.index > 0) { tan = m[1].toLowerCase(); w = w.slice(0, m.index); }
    const parts = w.split("-");
    if (parts.length === 1 && ALLAH.has(w.toLowerCase())) {
      const r = marks ? "\u0627\u0644\u0644\u0651\u064E\u0647" : "\u0627\u0644\u0644\u0647";
      return tan ? addTanwin(r, tan) : r;
    }
    const pieces = [];
    for (let j = 0; j < parts.length; j++) {
      const part = nf(parts[j]), low = part.toLowerCase();
      if (!part) { if (j > 0 && j < parts.length - 1) pieces.push({ kind: "x", text: "-" }); continue; }
      if (/^\p{N}+$/u.test(part)) { pieces.push({ kind: "x", text: part.replace(/[0-9]/g, (d) => DIG[+d]) }); continue; }
      const nextPart = parts[j + 1] ? nf(parts[j + 1]) : "";
      let art = null;
      if (nextPart) {
        if (low === "al" || low === "l") art = { sun: null };
        else if (/^a./.test(low) && low.length <= 4) {
          const key = low.slice(1), nl = nextPart.toLowerCase();
          if (CONS[key] && SUN.has(CONS[key]) && nl.startsWith(key)) art = { sun: true };
        }
      }
      if (art) {
        const prev = parts[j - 1] ? nf(parts[j - 1]).toLowerCase() : "";
        if (!(prev === "li")) pieces.push({ kind: "m", text: "\u0627", vk: "w", art: true });
        pieces.push({ kind: "c", text: "\u0644", k: "\u0644", art: true });
        continue;
      }
      build(part, pieces);
    }
    resolveHamza(pieces);
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.art && p.kind === "c") {
        const nx = pieces.slice(i + 1).find((q) => !q.skip);
        p.noSukun = true;
        if (nx && nx.kind !== "x" && SUN.has(nx.text && nx.text[0])) nx.shadda = true; else p.mark = SUKUN;
      }
    }
    const live = pieces.filter((p) => !p.skip);
    let out = "";
    for (let i = 0; i < live.length; i++) {
      const p = live[i], nx = live[i + 1];
      out += p.text;
      if (!marks) continue;
      if (p.shadda) out += SHADDA;
      if (p.mark) out += p.mark;
      else if (!p.shadda && (p.kind === "c" || p.kind === "h") && i > 0 && nx && (nx.kind === "c" || nx.kind === "h") && !p.noSukun && p.text !== "\u0621" && p.text !== "\u0626" && p.text !== "\u0629" && p.text !== "\u0622") out += SUKUN;
    }
    return tan ? addTanwin(out, tan) : out;
  }

  function addTanwin(s, t) {
    if (t === "an") {
      const last = s[s.length - 1];
      if ("\u0627\u0629\u0621\u0649".includes(last)) return s + TANWIN.an;
      return s + TANWIN.an + "\u0627";
    }
    return s + TANWIN[t];
  }

  const fn = function (text, marks = false) {
    const parts = nf(text).split(WORD);
    return parts.map((p, n) => n % 2 ? (/^[-_\\]+$/.test(p) ? p : word(p, marks))
      : p.replace(/[0-9]/g, (d) => DIG[+d]).replace(/[,;?]/g, (c) => PUNCT[c])).join("");
  };
  const map = {};
  for (const k in CONS) map[k] = CONS[k];
  for (const k in UPPER) map[k.toUpperCase()] = UPPER[k];
  for (const k of HAMZA) map[k] = "\u0621";
  for (const k in LONG) map[k] = LONG[k] === "a" ? "\u0627" : LONG[k] === "i" ? "\u064A" : "\u0648";
  for (const k of ["a", "i", "u", "e", "o"]) map[k] = "\u25CC" + SHORT[k];
  for (const k of MAQ) map[k] = "\u0649";
  for (const k of MARB) map[k] = "\u0629";
  map["ah"] = "\u0629"; map["al-"] = "\u0627\u0644";
  for (const t in TANWIN) map["+" + t] = TANWIN[t];
  fn.map = map;
  return fn;
})();
SCHEMES.ar = { group: "", label: "Arabisch, Umschrift (DIN 31635)", type: "arabb", rtl: true, noCase: true, map: convertArabicB.map };
/* ---------- Historisches Europa ---------- */
SCHEMES.run  = { group:"", label:"Runen (Älteres Futhark)", noCase:true, map: {"f": "ᚠ", "u": "ᚢ", "th": "ᚦ", "þ": "ᚦ", "a": "ᚨ", "r": "ᚱ", "k": "ᚲ", "c": "ᚲ", "q": "ᚲ", "g": "ᚷ", "w": "ᚹ", "v": "ᚹ", "h": "ᚺ", "n": "ᚾ", "i": "ᛁ", "j": "ᛃ", "y": "ᛃ", "ï": "ᛇ", "p": "ᛈ", "z": "ᛉ", "s": "ᛊ", "t": "ᛏ", "b": "ᛒ", "e": "ᛖ", "m": "ᛗ", "l": "ᛚ", "ng": "ᛜ", "d": "ᛞ", "o": "ᛟ", ".": "᛫", ":": "᛬", "x": "ᚲᛊ"} };
SCHEMES.run2 = { group:"", label:"Runen (Jüngeres Futhark)", noCase:true, map: {"f": "ᚠ", "u": "ᚢ", "v": "ᚢ", "w": "ᚢ", "y": "ᚢ", "th": "ᚦ", "þ": "ᚦ", "ð": "ᚦ", "o": "ᚬ", "ǫ": "ᚬ", "ą": "ᚬ", "r": "ᚱ", "ʀ": "ᛦ", "ŕ": "ᛦ", "k": "ᚴ", "g": "ᚴ", "c": "ᚴ", "q": "ᚴ", "h": "ᚼ", "n": "ᚾ", "i": "ᛁ", "e": "ᛁ", "j": "ᛁ", "a": "ᛅ", "æ": "ᛅ", "ä": "ᛅ", "s": "ᛋ", "z": "ᛋ", "t": "ᛏ", "d": "ᛏ", "b": "ᛒ", "p": "ᛒ", "m": "ᛘ", "l": "ᛚ", ".": "᛫", ":": "᛬", "x": "ᚴᛋ", "ng": "ᚾᚴ"} };
SCHEMES.fuh  = { group:"", label:"Runen (Angelsächsisches Futhorc)", noCase:true, map: {"f": "ᚠ", "u": "ᚢ", "th": "ᚦ", "þ": "ᚦ", "ð": "ᚦ", "o": "ᚩ", "r": "ᚱ", "c": "ᚳ", "k": "ᛣ", "g": "ᚷ", "w": "ᚹ", "h": "ᚻ", "n": "ᚾ", "i": "ᛁ", "j": "ᛄ", "eo": "ᛇ", "p": "ᛈ", "x": "ᛉ", "s": "ᛋ", "t": "ᛏ", "b": "ᛒ", "e": "ᛖ", "m": "ᛗ", "l": "ᛚ", "ng": "ᛝ", "oe": "ᛟ", "œ": "ᛟ", "d": "ᛞ", "a": "ᚪ", "æ": "ᚫ", "ae": "ᚫ", "y": "ᚣ", "ea": "ᛠ", "io": "ᛡ", "q": "ᛢ", "st": "ᛥ", ".": "᛫", ":": "᛬"} };
SCHEMES.ogam = { group:"", label:"Ogham", noCase:true, map: {"b": "ᚁ", "l": "ᚂ", "f": "ᚃ", "v": "ᚃ", "s": "ᚄ", "n": "ᚅ", "h": "ᚆ", "d": "ᚇ", "t": "ᚈ", "c": "ᚉ", "k": "ᚉ", "q": "ᚊ", "m": "ᚋ", "g": "ᚌ", "ng": "ᚍ", "z": "ᚎ", "r": "ᚏ", "a": "ᚐ", "o": "ᚑ", "u": "ᚒ", "w": "ᚒ", "e": "ᚓ", "i": "ᚔ", "y": "ᚔ", "j": "ᚔ", "ea": "ᚕ", "oi": "ᚖ", "ui": "ᚗ", "ia": "ᚘ", "ae": "ᚙ", "p": "ᚚ", "<": "᚛", ">": "᚜"} };
SCHEMES.got  = { group:"", label:"Gotisch", noCase:true, map: {"a": "𐌰", "b": "𐌱", "g": "𐌲", "d": "𐌳", "e": "𐌴", "q": "𐌵", "z": "𐌶", "h": "𐌷", "th": "𐌸", "þ": "𐌸", "i": "𐌹", "k": "𐌺", "l": "𐌻", "m": "𐌼", "n": "𐌽", "j": "𐌾", "u": "𐌿", "p": "𐍀", "r": "𐍂", "s": "𐍃", "t": "𐍄", "w": "𐍅", "f": "𐍆", "x": "𐍇", "hw": "𐍈", "ƕ": "𐍈", "o": "𐍉"} };
SCHEMES.ital = { group:"", label:"Alt-Italisch (Etruskisch)", noCase:true, map: {"a": "𐌀", "b": "𐌁", "c": "𐌂", "g": "𐌂", "d": "𐌃", "e": "𐌄", "v": "𐌅", "w": "𐌅", "z": "𐌆", "h": "𐌇", "th": "𐌈", "θ": "𐌈", "i": "𐌉", "y": "𐌉", "k": "𐌊", "l": "𐌋", "m": "𐌌", "n": "𐌍", "ś": "𐌎", "o": "𐌏", "p": "𐌐", "sh": "𐌑", "š": "𐌑", "q": "𐌒", "r": "𐌓", "s": "𐌔", "t": "𐌕", "u": "𐌖", "x": "𐌗", "ph": "𐌘", "φ": "𐌘", "kh": "𐌙", "χ": "𐌙", "f": "𐌚"} };
SCHEMES.glag = { group:"", label:"Glagolitisch", map: {"a": "ⰰ", "b": "ⰱ", "v": "ⰲ", "g": "ⰳ", "d": "ⰴ", "e": "ⰵ", "ž": "ⰶ", "zh": "ⰶ", "dz": "ⰷ", "z": "ⰸ", "i": "ⰹ", "ï": "ⰻ", "đ": "ⰼ", "dj": "ⰼ", "k": "ⰽ", "l": "ⰾ", "m": "ⰿ", "n": "ⱀ", "o": "ⱁ", "p": "ⱂ", "r": "ⱃ", "s": "ⱄ", "t": "ⱅ", "u": "ⱆ", "f": "ⱇ", "h": "ⱈ", "ô": "ⱉ", "c": "ⱌ", "č": "ⱍ", "ch": "ⱍ", "š": "ⱎ", "sh": "ⱎ", "št": "ⱋ", "sht": "ⱋ", "ŭ": "ⱏ", "ĭ": "ⱐ", "ě": "ⱑ", "ju": "ⱓ", "yu": "ⱓ", "ę": "ⱔ", "ǫ": "ⱘ", "ję": "ⱗ", "jǫ": "ⱙ", "th": "ⱚ", "θ": "ⱚ", "ý": "ⱛ", "y": "ⱏⰹ"} };
const LB_MAP = {"a": "𐀀", "e": "𐀁", "i": "𐀂", "o": "𐀃", "u": "𐀄", "da": "𐀅", "de": "𐀆", "di": "𐀇", "do": "𐀈", "du": "𐀉", "ja": "𐀊", "je": "𐀋", "jo": "𐀍", "ju": "𐀎", "ka": "𐀏", "ke": "𐀐", "ki": "𐀑", "ko": "𐀒", "ku": "𐀓", "ma": "𐀔", "me": "𐀕", "mi": "𐀖", "mo": "𐀗", "mu": "𐀘", "na": "𐀙", "ne": "𐀚", "ni": "𐀛", "no": "𐀜", "nu": "𐀝", "pa": "𐀞", "pe": "𐀟", "pi": "𐀠", "po": "𐀡", "pu": "𐀢", "qa": "𐀣", "qe": "𐀤", "qi": "𐀥", "qo": "𐀦", "ra": "𐀨", "re": "𐀩", "ri": "𐀪", "ro": "𐀫", "ru": "𐀬", "sa": "𐀭", "se": "𐀮", "si": "𐀯", "so": "𐀰", "su": "𐀱", "ta": "𐀲", "te": "𐀳", "ti": "𐀴", "to": "𐀵", "tu": "𐀶", "wa": "𐀷", "we": "𐀸", "wi": "𐀹", "wo": "𐀺", "za": "𐀼", "ze": "𐀽", "zo": "𐀿", "a2": "𐁀", "a3": "𐁁", "au": "𐁂", "dwe": "𐁃", "dwo": "𐁄", "nwa": "𐁅", "pu2": "𐁆", "pte": "𐁇", "ra2": "𐁈", "ra3": "𐁉", "ro2": "𐁊", "ta2": "𐁋", "twe": "𐁌", "two": "𐁍"};
const LB_KEYS = Object.keys(LB_MAP).sort(byLen);
SCHEMES.linb = { group:"", label:"Linear B (Mykenisch)", type:"linb", map: LB_MAP };
function convertLinB(text) {
  const t = text.normalize("NFC").toLowerCase();
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "-" || c === "\\") { i++; continue; }
    const k = LB_KEYS.find(k => t.startsWith(k, i));
    if (k) { out += LB_MAP[k]; i += k.length; continue; }
    if (c === "|") { out += "\u{10101}"; i++; continue; }
    out += t[i]; i++;
  }
  return out;
}
const PH_MAP = {"k": "ꡀ", "kh": "ꡁ", "g": "ꡂ", "ng": "ꡃ", "c": "ꡄ", "ch": "ꡅ", "j": "ꡆ", "ny": "ꡇ", "t": "ꡈ", "th": "ꡉ", "d": "ꡊ", "n": "ꡋ", "p": "ꡌ", "ph": "ꡍ", "b": "ꡎ", "m": "ꡏ", "ts": "ꡐ", "tsh": "ꡑ", "dz": "ꡒ", "w": "ꡓ", "zh": "ꡔ", "z": "ꡕ", "'": "ꡖ", "y": "ꡗ", "r": "ꡘ", "l": "ꡙ", "sh": "ꡚ", "s": "ꡛ", "h": "ꡜ", "a": "ꡝ", "i": "ꡞ", "u": "ꡟ", "e": "ꡠ", "o": "ꡡ", "q": "ꡢ", "x": "ꡣ", "f": "ꡤ", "gg": "ꡥ", "ee": "ꡦ", "tt": "ꡩ", "tth": "ꡪ", "dd": "ꡫ", "nn": "ꡬ", "|": "꡶", "||": "꡷"};
const PH_KEYS = Object.keys(PH_MAP).sort(byLen);
const PH_VOWELS = new Set(["a", "i", "u", "e", "o", "ee"]);
SCHEMES.phags = { group:"", label:"Phags-pa (tibetische Umschrift)", type:"phags", noCase:true, map: PH_MAP };
function convertPhags(text) {
  const t = text.normalize("NFC").toLowerCase();
  let out = "", i = 0, afterCons = false;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { afterCons = false; i++; continue; }
    const k = PH_KEYS.find(k => t.startsWith(k, i));
    if (k) {
      if (k === "a" && afterCons) { i++; afterCons = false; continue; }
      out += PH_MAP[k];
      afterCons = !PH_VOWELS.has(k) && k !== "|" && k !== "||";
      i += k.length; continue;
    }
    out += t[i]; afterCons = false; i++;
  }
  return out;
}
SCHEMES.olck = { group:"", label:"Ol Chiki (Santali)", noCase:true, map: {"a": "ᱚ", "t": "ᱛ", "g": "ᱜ", "ng": "ᱝ", "ŋ": "ᱝ", "l": "ᱞ", "aa": "ᱟ", "ā": "ᱟ", "k": "ᱠ", "j": "ᱡ", "m": "ᱢ", "w": "ᱣ", "i": "ᱤ", "s": "ᱥ", "h": "ᱦ", "ny": "ᱧ", "ñ": "ᱧ", "r": "ᱨ", "u": "ᱩ", "c": "ᱪ", "d": "ᱫ", "nn": "ᱬ", "ṇ": "ᱬ", "y": "ᱭ", "e": "ᱮ", "p": "ᱯ", "dd": "ᱰ", "ḍ": "ᱰ", "n": "ᱱ", "rr": "ᱲ", "ṛ": "ᱲ", "o": "ᱳ", "tt": "ᱴ", "ṭ": "ᱴ", "b": "ᱵ", "v": "ᱶ", "x": "ᱷ", "|": "᱾", "||": "᱿", "0": "᱐", "1": "᱑", "2": "᱒", "3": "᱓", "4": "᱔", "5": "᱕", "6": "᱖", "7": "᱗", "8": "᱘", "9": "᱙"} };
SCHEMES.dsrt = { group:"", label:"Deseret", noCase:true, upper: {"ee": "𐐀", "ei": "𐐁", "ah": "𐐂", "aw": "𐐃", "oh": "𐐄", "oo": "𐐅", "i": "𐐆", "e": "𐐇", "a": "𐐈", "o": "𐐉", "u": "𐐊", "ü": "𐐋", "ai": "𐐌", "ow": "𐐍", "w": "𐐎", "y": "𐐏", "h": "𐐐", "p": "𐐑", "b": "𐐒", "t": "𐐓", "d": "𐐔", "ch": "𐐕", "j": "𐐖", "k": "𐐗", "c": "𐐗", "g": "𐐘", "f": "𐐙", "v": "𐐚", "th": "𐐛", "dh": "𐐜", "s": "𐐝", "z": "𐐞", "sh": "𐐟", "zh": "𐐠", "r": "𐐡", "l": "𐐢", "m": "𐐣", "n": "𐐤", "ng": "𐐥", "oi": "𐐦", "ew": "𐐧"}, map: {"ee": "𐐨", "ei": "𐐩", "ah": "𐐪", "aw": "𐐫", "oh": "𐐬", "oo": "𐐭", "i": "𐐮", "e": "𐐯", "a": "𐐰", "o": "𐐱", "u": "𐐲", "ü": "𐐳", "ai": "𐐴", "ow": "𐐵", "w": "𐐶", "y": "𐐷", "h": "𐐸", "p": "𐐹", "b": "𐐺", "t": "𐐻", "d": "𐐼", "ch": "𐐽", "j": "𐐾", "k": "𐐿", "c": "𐐿", "g": "𐑀", "f": "𐑁", "v": "𐑂", "th": "𐑃", "dh": "𐑄", "s": "𐑅", "z": "𐑆", "sh": "𐑇", "zh": "𐑈", "r": "𐑉", "l": "𐑊", "m": "𐑋", "n": "𐑌", "ng": "𐑍", "oi": "𐑎", "ew": "𐑏"} };

/* ---------- Bopomofo (Zhuyin) aus Pinyin und Lisu ---------- */
const BP_INIT = { b:"ㄅ", p:"ㄆ", m:"ㄇ", f:"ㄈ", d:"ㄉ", t:"ㄊ", n:"ㄋ", l:"ㄌ", g:"ㄍ", k:"ㄎ", h:"ㄏ",
  j:"ㄐ", q:"ㄑ", x:"ㄒ", zh:"ㄓ", ch:"ㄔ", sh:"ㄕ", r:"ㄖ", z:"ㄗ", c:"ㄘ", s:"ㄙ" };
const BP_FIN = { a:"ㄚ", o:"ㄛ", e:"ㄜ", "ê":"ㄝ", ai:"ㄞ", ei:"ㄟ", ao:"ㄠ", ou:"ㄡ", an:"ㄢ", en:"ㄣ", ang:"ㄤ", eng:"ㄥ", er:"ㄦ",
  i:"ㄧ", ia:"ㄧㄚ", io:"ㄧㄛ", ie:"ㄧㄝ", iai:"\u3127\u311e", iao:"ㄧㄠ", iu:"ㄧㄡ", iou:"ㄧㄡ", ian:"ㄧㄢ", in:"ㄧㄣ", iang:"ㄧㄤ", ing:"ㄧㄥ", iong:"ㄩㄥ",
  u:"ㄨ", ua:"ㄨㄚ", uo:"ㄨㄛ", uai:"ㄨㄞ", ui:"ㄨㄟ", uei:"ㄨㄟ", uan:"ㄨㄢ", un:"ㄨㄣ", uen:"ㄨㄣ", uang:"ㄨㄤ", ong:"ㄨㄥ", ueng:"ㄨㄥ",
  "ü":"ㄩ", "üe":"ㄩㄝ", "üan":"ㄩㄢ", "ün":"ㄩㄣ" };
const BP_TONE = { 2:"ˊ", 3:"ˇ", 4:"ˋ" };
function bpSyllable(s) {
  let ini = "", fin = "";
  if (/^y/.test(s)) { const r = s.slice(1); if (/^i/.test(r)) fin = r; else if (/^[uü]/.test(r)) fin = "ü" + r.slice(1); else fin = "i" + r; }
  else if (/^w/.test(s)) { const r = s.slice(1); fin = /^u/.test(r) ? r : "u" + r; }
  else {
    const m = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/.exec(s);
    if (m) ini = m[1];
    fin = s.slice(ini.length);
    if (fin === "i" && /^(zh|ch|sh|r|z|c|s)$/.test(ini)) return BP_INIT[ini];
    if (ini === "j" || ini === "q" || ini === "x") fin = fin.replace(/^u/, "ü");
    if (fin === "ue" && (ini === "n" || ini === "l")) return null;
    if (ini && !fin) return BP_INIT[ini];
  }
  if (fin === "ueng") fin = "ong";
  if (!BP_FIN[fin]) return null;
  if (ini && fin === "er") return null;
  return (ini ? BP_INIT[ini] : "") + BP_FIN[fin];
}
function convertBopomofo(text) {
  const src = text.normalize("NFD");
  const TM = { "\u0304":1, "\u0301":2, "\u030C":3, "\u0300":4 };
  let out = "", i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/[A-Za-z]/.test(ch)) {
      let w = ""; const tones = [];
      while (i < src.length) {
        const c = src[i];
        if (/[A-Za-z]/.test(c)) w += c.toLowerCase();
        else if (TM[c]) tones.push({ pos:w.length, t:TM[c] });
        else if (c === "\u0308") w = w.replace(/u$/, "ü");
        else if (c === "\u0302") w = w.replace(/e$/, "ê");
        else if (c === ":" && /u$/.test(w) && /^[A-Za-z]/.test(src[i + 1] || "") === false) w = w.replace(/u$/, "ü");
        else break;
        i++;
      }
      if (/[0-5]/.test(src[i] || "")) { tones.push({ pos:w.length, t:Number(src[i]) }); i++; }
      w = w.replace(/v/g, "ü");
      let start = 0, res = "";
      while (start < w.length) {
        let hit = null;
        for (let n = Math.min(w.length - start, 6); n >= 1; n--) { const p = bpSyllable(w.slice(start, start + n)); if (p) { hit = [n, p]; break; } }
        if (!hit) { res += w.slice(start); break; }
        const tn = tones.find(x => x.pos > start && x.pos <= start + hit[0]);
        const t = tn ? tn.t : 0;
        res += (t === 5 ? "˙" : "") + hit[1] + (BP_TONE[t] || "");
        start += hit[0];
      }
      out += res; continue;
    }
    if (ch === "'" || ch === "\\") { i++; continue; }
    out += ch; i++;
  }
  return out.normalize("NFC").replace(/,(?=\s|$)/g, "，").replace(/\.(?=\s|$)/g, "。").replace(/\?(?=\s|$)/g, "？").replace(/!(?=\s|$)/g, "！").replace(/;(?=\s|$)/g, "；");
}
SCHEMES.bopo = { group:"", label:"Bopomofo (Zhuyin, aus Pinyin)", type:"bopomofo", map: Object.assign({}, BP_INIT, BP_FIN) };
SCHEMES.lisu = { group:"", label:"Lisu (Fraser)", noCase:true, map: {"b": "ꓐ", "p": "ꓑ", "ph": "ꓒ", "d": "ꓓ", "t": "ꓔ", "th": "ꓕ", "g": "ꓖ", "k": "ꓗ", "kh": "ꓘ", "j": "ꓙ", "c": "ꓚ", "ch": "ꓛ", "dz": "ꓜ", "ts": "ꓝ", "tsh": "ꓞ", "m": "ꓟ", "n": "ꓠ", "l": "ꓡ", "s": "ꓢ", "zh": "ꓣ", "z": "ꓤ", "ng": "ꓥ", "h": "ꓦ", "x": "ꓧ", "hh": "ꓨ", "f": "ꓩ", "w": "ꓪ", "sh": "ꓫ", "y": "ꓬ", "gh": "ꓭ", "a": "ꓮ", "ae": "ꓯ", "e": "ꓰ", "eu": "ꓱ", "i": "ꓲ", "o": "ꓳ", "u": "ꓴ", "ue": "ꓵ", "uh": "ꓶ", "oe": "ꓷ", "^1": "ꓸ", "^2": "ꓹ", "^3": "ꓺ", "^4": "ꓻ", "^5": "ꓼ", "^6": "ꓽ", ",": "꓾", ".": "꓿"} };

SCHEMES.ko = { group:"", label:"Hangul (Koreanisch)", type:"hangul", map: Object.assign({}, HG_VOWEL_JAMO, HG_JAMO) };

/* ---------- Weitere kyrillische Schriften (v55 bis v59); Mingrelisch und Swanisch: 32a-kartvelian.js ---------- */
Object.assign(SCHEMES, {
  /* Montenegrinisch: Serbisch plus ś → с́ und ź → з́ (c mit kombinierendem Akut U+0301) */
  cnr: { group:"", label:"Montenegrinisch", map: Object.assign({}, SCHEMES.sr.map, {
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


/* ---------- Mingrelisch und Swanisch (Mchedruli) ---------- */
Object.assign(SCHEMES, {
  /* Mingrelisch und Swanisch: Georgisch (Mchedruli) plus ჲ ჷ ჸ; Swanisch auch ჶ ჴ ჱ, უ̂ und Umlaut-/Längenzeichen */
  xmf: { group:"", label:"Mingrelisch (Mchedruli)", noCase:true, upper: SCHEMES.ka.upper,
    map: Object.assign({}, SCHEMES.ka.map, { y:"ჲ","ə":"ჷ","ʔ":"ჸ","ɔ":"ჸ" }) },
  sva: { group:"", label:"Swanisch (Mchedruli)", noCase:true, upper: SCHEMES.ka.upper,
    map: Object.assign({}, SCHEMES.ka.map, { y:"ჲ","ə":"ჷ","ʔ":"ჸ","ɔ":"ჸ",f:"ჶ",qh:"ჴ","ē":"ჱ",
      w:"უ\u0302",
      "ä":"ა\u0308","ö":"ო\u0308","ü":"უ\u0308",
      "ā":"ა\u0304","ī":"ი\u0304","ō":"ო\u0304","ū":"უ\u0304",
      "ǟ":"ა\u0304\u0308","ȫ":"ო\u0304\u0308","ǖ":"უ\u0304\u0308",
      /* ASCII-Ersatz ohne Doppelpunkt und ohne Buchstabenpaare: _ = Länge, ~ = Umlaut */
      "ə_":"ჷ\u0304","a_":"ა\u0304","e_":"ე\u0304","i_":"ი\u0304","o_":"ო\u0304","u_":"უ\u0304",
      "a~":"ა\u0308","o~":"ო\u0308","u~":"უ\u0308" }) }
});
/* Montenegrinisch (cnr): Ergaenzungen der Karte nach docs/urs/montenegrinisch/montenegrinisch.md (M6, M11, M12).
   Die Karte in 32-cyrillic-kartvelian.js bleibt unveraendert; diese Datei ergaenzt sie vor dem Aufbau der
   Schluesselliste (43-keysof.js). Nur ASCII, Zeichen als Codepoints. */
Object.assign(SCHEMES.cnr.map, {
  sj: "\u0441\u0301", zj: "\u0437\u0301", tj: "\u045b", cj: "\u045b",
  qu: "\u043a\u0432", q: "\u043a\u0432", w: "\u0432", x: "\u043a\u0441",
  y: "\u0438", ya: "\u0458\u0430", ye: "\u0458\u0435", yi: "\u0458\u0438", yo: "\u0458\u043e", yu: "\u0458\u0443"
});
SCHEMES.cnr.type = "cnr";
/* ---------- Weitere südasiatische Sprachen (Devanagari-Familie und Assamesisch) ---------- */
const DEVA_LANGS = {
  mr: "Marathi", ne: "Nepalesisch", sa: "Sanskrit (Devanagari)", mai: "Maithili", doi: "Dogri (Devanagari)",
  hne: "Chhattisgarhi", anp: "Angika"
};
for (const id in DEVA_LANGS) SCHEMES[id] = Object.assign({}, SCHEMES.hi, { label: DEVA_LANGS[id] });
SCHEMES.as = buildIndic({ group:"", label:"Assamesisch", off:0x80,
  cons:{ v:"ब", w:"ब", L:"ल", y:nk("य"), Y:"य" }, conjAlt:{ y:"य" },
  extra:{ ".t":"\u09CE", r:"\u09F0", v:"\u09F1", w:"\u09F1" } });
/* ---------- Schriften aus v65 (bis v67 im Merge-Block, jetzt regulaer eingetragen) ---------- */
Object.assign(SCHEMES, {
  "tkr": { group:"", label:"Tsachurisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"гь","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","|":"ӏ","gh":"гъ","q":"къ","kj":"кь","xq":"хъ","xj":"хь","dj":"дж"} },
  "ddo": { group:"", label:"Tsesisch (Dido)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"гь","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"'","\"":"ъ","ye":"е","je":"йе","c":"ц","|":"ӏ","gh":"гъ","q":"къ","kj":"кь","xq":"хъ","xj":"хь","lq":"лъ","ā":"а̄"} },
  "kjj": { group:"", label:"Chinalugisch (Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"кх","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","|":"ӏ","gh":"гъ","q":"къ","kj":"кь","xq":"хъ","xj":"хь","lq":"лъ","dj":"дж","dz":"дз","ae":"аь","ä":"аь","oe":"оь","ö":"оь","ue":"уь","ü":"уь","ə":"ә","w":"в"} },
  "ani": { group:"", label:"Andisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"гь","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","|":"ӏ","gh":"гъ","q":"къ","kj":"кь","xq":"хъ","xj":"хь","lq":"лъ","lj":"ль","zq":"жъ"} },
  "udi": { group:"", label:"Udisch (Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"гь","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","|":"ӏ","gh":"гъ","q":"къ","kg":"ҝ","xq":"хъ","dj":"дж","ae":"аь","ä":"аь","oe":"оь","ö":"оь","ue":"уь","ü":"уь","`":"'"} },
  "ttt": { group:"", label:"Tatisch und Juhuri (Dagestan-Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"гь","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","gh":"гъ","|":"ӏ","xj":"хь","ue":"уь","ü":"уь"} },
  "yrk": { group:"", label:"Nenzisch (Tundra)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ng":"ӈ","ñ":"ӈ","`":"ʼ","``":"ˮ"} },
  "kca": { group:"", label:"Chantisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ng":"ӈ","ñ":"ӈ","oe":"ө","ö":"ө","ue":"ў","ü":"ў","ê":"є","tj":"ᲊ","ă":"ӑ","ə":"ә","lj":"љ","nj":"њ","lh":"ԓ"} },
  "mns": { group:"", label:"Mansisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ng":"ӈ","ñ":"ӈ","ā":"а̄","a_":"а̄","ē":"е̄","e_":"е̄","ī":"ӣ","i_":"ӣ","ō":"о̄","o_":"о̄","ū":"ӯ","u_":"ӯ","y_":"ы̄","eh_":"э̄","yu_":"ю̄","ya_":"я̄","yo_":"ё̄"} },
  "sel": { group:"", label:"Selkupisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ng":"ң","ñ":"ӈ","oe":"ӧ","ö":"ӧ"} },
  "eve": { group:"", label:"Ewenisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"э","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ng":"ӈ","ñ":"ӈ","oe":"ө","ö":"ө","ō":"о\u0304","aa":"а\u0304","ee":"э\u0304","ii":"и\u0304","oo":"о\u0304","uu":"у\u0304","yy":"ы\u0304","yaa":"я\u0304","jaa":"я\u0304","yee":"е\u0304","jee":"е\u0304","yuu":"ю\u0304","juu":"ю\u0304","yoo":"ё\u0304","joo":"ё\u0304","öö":"ө\u0304","oeoe":"ө\u0304"} },
  "gld": { group:"", label:"Nanaisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","c":"ц","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"кс","zh":"ж","kh":"х","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","yje":"ые","yye":"ые"} },
  "itl": { group:"", label:"Itelmenisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"ҳ","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ă":"ӑ","ŏ":"о̆","w":"ў","q":"ӄ","ng":"ӈ","ñ":"ӈ","lh":"ӆ","lj":"љ","nj":"њ","ə":"ә","`":"ʼ"} },
  "dlg": { group:"", label:"Dolganisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"э","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"һ","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"йо","ju":"йу","ja":"йа","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"йе","c":"ц","ng":"ӈ","ñ":"ӈ","oe":"ө","ö":"ө","ue":"ү","ü":"ү"} },
  "kpy": { group:"", label:"Korjakisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","q":"ӄ","ng":"ӈ","ñ":"ӈ","`":"ʼ"} },
  "alr": { group:"", label:"Alutorisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ə":"ә","gh":"ғ","q":"ӄ","ng":"ӈ","ñ":"ӈ","`":"ʼ"} },
  "niv": { group:"", label:"Niwchisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","gq":"ӷ","ghq":"ӻ","gh":"ғ","q":"ӄ","ng":"ӈ","ñ":"ӈ","`":"ʼ","r^":"р̌","xh":"ӽ","xq":"ӿ"} },
  "neg": { group:"", label:"Negidalisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","gh":"ғ","nj":"њ"} },
  "ude": { group:"", label:"Udegeisch (Petersburger Alphabet)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","dz":"ӡ","ng":"ӈ","ñ":"ӈ","nj":"њ","ə":"ә","w":"ԝ"} },
  "tof": { group:"", label:"Tofalarisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"һ","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","gh":"ғ","ə":"ә","ï":"і","i_":"і","q":"қ","ng":"ң","ñ":"ң","oe":"ө","ö":"ө","ue":"ү","ü":"ү","dj":"ҷ"} },
  "ess": { group:"", label:"Zentralsibirisches Yupik (Tschaplino)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","gq":"ӷ","q":"ӄ","lq":"лъ","nq":"нъ","ng":"ӈ","ñ":"ӈ","w":"ў","xh":"ӽ"} },
  "krl": { group:"", label:"Karelisch (Kyrillisch, 1938)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ä":"ӓ","ae":"ӓ","ö":"ӧ","oe":"ӧ","ü":"ӱ","ue":"ӱ"} },
  "sjd": { group:"", label:"Kildin-Samisch", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"һ","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ä":"ӓ","ae":"ӓ","ā":"а̄","ǟ":"ӓ̄","ē":"е̄","ī":"ӣ","ō":"о̄","ū":"ӯ","ë":"ӭ","lh":"ӆ","mh":"ӎ","nh":"ӊ","ng":"ӈ","ñ":"ӈ","rh":"ҏ","jh":"ј"} },
  "gag": { group:"", label:"Gagausisch (Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"й","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","ä":"ӓ","ae":"ӓ","ö":"ӧ","oe":"ӧ","ü":"ӱ","ue":"ӱ","dj":"ӂ","dzh":"ӂ","ç":"ч","ş":"ш"} },
  "wbl": { group:"", label:"Wachi (Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"ҳ","i":"и","j":"ҷ","y":"ы","x":"х","zh":"ж","kh":"х","ts":"ц","ch":"ч","sh":"ш","shch":"щ","sch":"щ","yo":"ё","yu":"ю","ya":"я","jo":"ё","ju":"ю","ja":"я","eh":"э","'":"ь","\"":"ъ","ye":"е","je":"е","c":"ц","w":"в̌","g^":"г̌","d^":"д̌","t^":"т̌","x^":"х̌","d~":"д̣","t~":"т̣","zh~":"ж̣","ch~":"ч̣","j~":"ҷ̣","sh~":"ш̣","gh":"ғ","q":"қ","yj":"й","dz":"ҙ","ə":"ә"} },
  "bs": { group:"", label:"Bosnisch (Kyrillisch)", map: {"a":"а","b":"б","v":"в","d":"д","e":"е","z":"з","k":"к","l":"л","m":"м","n":"н","o":"о","p":"п","r":"р","s":"с","t":"т","u":"у","f":"ф","g":"г","h":"х","i":"и","j":"ј","c":"ц","č":"ч","ć":"ћ","š":"ш","ž":"ж","đ":"ђ","ch":"ч","sh":"ш","zh":"ж","dj":"ђ","dž":"џ","dzh":"џ","lj":"љ","nj":"њ"} }
});

/* Serbisch, Bosnisch und Makedonisch (sr, bs, mk): Ergaenzungen der Karten nach docs/urs/serbisch/serbisch.md (S6, S9)
   und makedonisch.md (K5, K6). Die Datei laeuft nach 33a (dort entsteht bs) und vor dem Aufbau der
   Schluesselliste (43-keysof.js). Die Karte von cnr (32-cyrillic-kartvelian.js) ist eine Kopie und bleibt unveraendert.
   Nur ASCII, Zeichen als Codepoints. */
const SLAV_QWXY = {
  qu: "\u043a\u0432", q: "\u043a\u0432", w: "\u0432", x: "\u043a\u0441",
  y: "\u0438", ya: "\u0458\u0430", ye: "\u0458\u0435", yi: "\u0458\u0438", yo: "\u0458\u043e", yu: "\u0458\u0443"
};
Object.assign(SCHEMES.sr.map, SLAV_QWXY, { tj: "\u045b", cj: "\u045b" });
Object.assign(SCHEMES.bs.map, SLAV_QWXY, { tj: "\u045b", cj: "\u045b" });
Object.assign(SCHEMES.mk.map, SLAV_QWXY, { "\u01f5": "\u0453", "\u1e31": "\u045c" });
SCHEMES.sr.type = "slavsr";
SCHEMES.bs.type = "slavsr";
SCHEMES.mk.type = "slavmk";
/* ---------- Regionen ---------- */
const REGIONS = [
  { name:"Osteuropa",              ids:["ru","be","uk","rue","rsk","mol","crh","krl","sjd","gag"] },
  { name:"Wolga und Ural",         ids:["tt","ba","cv","xal","kv","udm","mhr","mrj","myv","mdf"] },
  { name:"Balkan und Südeuropa",   ids:["bg","sr","cnr","mk","el","bs"] },
  { name:"Historisches Europa",    ids:["run","run2","fuh","ogam","got","ital","glag","cu","linb","bsar","bear"] },
  { name:"Kaukasus",               ids:["ka","xmf","sva","hy","ab","abq","ady","kbd","ce","inh","av","dar","lbe","lez","agx","rut","tab","nog","os","krc","kum","kmr","az","tkr","ddo","kjj","ani","udi","ttt"] },
  { name:"Naher Osten",            ids:["ar","fa","ur","ps","ckb","he","syr","thaa","sam","man","phn","uga","peo"] },
  { name:"Sibirien",               ids:["sah","bua","tyv","alt","kjh","cjs","evn","ckt","yrk","kca","mns","sel","eve","gld","itl","dlg","kpy","alr","niv","neg","ude","tof","ess"] },
  { name:"Zentralasien",           ids:["uz","kk","ky","tg","tk","kaa","ug","dng","mn","wbl"] },
  { name:"Ostasien",               ids:["ko","hira","kata","bopo","mnt","mnc","sib","tod","phags","lisu","ii"] },
  { name:"Südasien",               ids:["hi","bn","pa","gu","or","ta","te","kn","ml","si","bo","olck","mr","ne","sa","mai","doi","hne","anp","as","sd","pnb"] },
  { name:"Südostasien",            ids:["th","lo","my","km","tth","ntl","vi","jv","ban","sun","rej","bug","bay","hnn","buh","tbw"] },
  { name:"Afrika",                 ids:["tfng","gez","cop","egy","mrc","mrh","nko","adlm","vai","bam","osm","bass","gara","mnd","med"] },
  { name:"Nordamerika",            ids:["chr","cr","oj","iu","dsrt"] }
];
REGIONS.forEach(r => r.ids.forEach(id => { SCHEMES[id].group = r.name; }));

/* Zweite Ansicht der Sprachauswahl: Gruppierung nach Schriftsystem */
const SCRIPTGROUPS = [
  { name:"Kyrillisch", ids:["ru", "be", "uk", "bg", "sr", "mk", "tt", "ba", "cv", "xal", "kv", "udm", "mhr", "ab", "ady", "kbd", "ce", "av", "os", "az", "sah", "bua", "tyv", "alt", "kjh", "uz", "kk", "ky", "tg", "tk", "kaa", "ug", "mn", "cnr", "cu", "rue", "rsk", "lez", "dar", "lbe", "agx", "rut", "tab", "nog", "crh", "cjs", "inh", "abq", "krc", "kum", "dng", "evn", "mrj", "myv", "mdf", "ckt", "kmr", "mol", "tkr", "ddo", "kjj", "ani", "udi", "ttt", "yrk", "kca", "mns", "sel", "eve", "gld", "itl", "dlg", "kpy", "alr", "niv", "neg", "ude", "tof", "ess", "krl", "sjd", "gag", "wbl", "bs"] },
  { name:"Griechisch", ids:["el"] },
  { name:"Georgisch und Armenisch", ids:["ka", "xmf", "sva", "hy"] },
  { name:"Arabische Schrift", ids:["ar", "fa", "ur", "ps", "ckb", "sd", "pnb", "bsar", "bear"] },
  { name:"Hebräisch, Syrisch und Verwandte", ids:["he", "syr", "sam", "man"] },
  { name:"Altorientalische Schriften", ids:["phn", "uga", "peo"] },
  { name:"Indische Schriften (Brahmi)", ids:["hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "si", "bo", "mr", "ne", "sa", "mai", "doi", "hne", "anp", "as"] },
  { name:"Festlandsüdostasien", ids:["th", "lo", "my", "km", "tth", "ntl"] },
  { name:"Indonesische Schriften", ids:["jv", "ban", "sun", "rej", "bug"] },
  { name:"Philippinische Schriften", ids:["bay", "hnn", "buh", "tbw"] },
  { name:"Koreanisch und Japanisch", ids:["ko", "hira", "kata"] },
  { name:"Mongolisch und Phags-pa", ids:["mnt", "mnc", "sib", "tod", "phags"] },
  { name:"Bopomofo, Yi und Lisu", ids:["bopo", "ii", "lisu"] },
  { name:"Nordafrika und Äthiopien", ids:["tfng", "gez"] },
  { name:"Ägypten und Nubien", ids:["cop", "egy", "mrc", "mrh"] },
  { name:"Neuere afrikanische Schriften", ids:["nko", "adlm", "vai", "bam", "osm", "bass", "gara", "mnd", "med"] },
  { name:"Silbenschriften Nordamerikas", ids:["chr", "cr", "oj", "iu"] },
  { name:"Runen und Ogham", ids:["run", "run2", "fuh", "ogam"] },
  { name:"Antike und frühe Alphabete", ids:["got", "ital", "glag", "linb"] },
  { name:"Weitere Schriften", ids:["thaa", "olck", "dsrt", "vi"] }
];
const SCRIPT_OF = {};
SCRIPTGROUPS.forEach(g => g.ids.forEach(id => { SCRIPT_OF[id] = g.name; }));

/* ---------- IPA aus X-SAMPA: Eingabe in X-SAMPA (J. C. Wells), Ausgabe in IPA ---------- */
const XS_BASE = {
  a: 'a', b: 'b', 'b_<': 'ɓ', c: 'c', d: 'd', 'd`': 'ɖ', 'd_<': 'ɗ', e: 'e', f: 'f', g: 'ɡ', 'g_<': 'ɠ', h: 'h', 'h\\': 'ɦ',
  i: 'i', j: 'j', 'j\\': 'ʝ', k: 'k', l: 'l', 'l`': 'ɭ', 'l\\': 'ɺ', m: 'm', n: 'n', 'n`': 'ɳ', o: 'o', p: 'p', 'p\\': 'ɸ',
  q: 'q', r: 'r', 'r`': 'ɽ', 'r\\': 'ɹ', 'r\\`': 'ɻ', s: 's', 's`': 'ʂ', 's\\': 'ɕ', t: 't', 't`': 'ʈ', u: 'u', v: 'v',
  'v\\': 'ʋ', w: 'w', x: 'x', 'x\\': 'ɧ', y: 'y', z: 'z', 'z`': 'ʐ', 'z\\': 'ʑ',
  A: 'ɑ', B: 'β', 'B\\': 'ʙ', C: 'ç', D: 'ð', E: 'ɛ', F: 'ɱ', G: 'ɣ', 'G\\': 'ɢ', 'G\\_<': 'ʛ', H: 'ɥ', 'H\\': 'ʜ',
  I: 'ɪ', 'I\\': 'ᵻ', J: 'ɲ', 'J\\': 'ɟ', 'J\\_<': 'ʄ', K: 'ɬ', 'K\\': 'ɮ', L: 'ʎ', 'L\\': 'ʟ', M: 'ɯ', 'M\\': 'ɰ',
  N: 'ŋ', 'N\\': 'ɴ', O: 'ɔ', 'O\\': 'ʘ', P: 'ʋ', Q: 'ɒ', R: 'ʁ', 'R\\': 'ʀ', S: 'ʃ', T: 'θ', U: 'ʊ', 'U\\': 'ᵿ',
  V: 'ʌ', W: 'ʍ', X: 'χ', 'X\\': 'ħ', Y: 'ʏ', Z: 'ʒ',
  '.': '.', '"': 'ˈ', '%': 'ˌ', "'": 'ʲ', ':': 'ː', ':\\': 'ˑ', '@': 'ə', '@\\': 'ɘ', '@`': 'ɚ',
  '{': 'æ', '}': 'ʉ', '1': 'ɨ', '2': 'ø', '3': 'ɜ', '3\\': 'ɞ', '4': 'ɾ', '5': 'ɫ', '6': 'ɐ', '7': 'ɤ', '8': 'ɵ', '9': 'œ',
  '&': 'ɶ', '?': 'ʔ', '?\\': 'ʕ', '<\\': 'ʢ', '>\\': 'ʡ', '^': 'ꜛ', '!': 'ꜜ', '!\\': 'ǃ',
  '|': '|', '|\\': 'ǀ', '||': '‖', '|\\|\\': 'ǁ', '=\\': 'ǂ', '-\\': '‿'
};
const XS_DIAC = {
  '_"': '\u0308', '_+': '\u031F', '_-': '\u0320', '_/': '\u030C', '_R': '\u030C', '_0': '\u0325', '=': '\u0329', '_=': '\u0329',
  '_>': '\u02BC', '_?\\': '\u02E4', '_\\': '\u0302', '_F': '\u0302', '_^': '\u032F', '_}': '\u031A', '`': '\u02DE',
  '~': '\u0303', '_~': '\u0303', '_A': '\u0318', '_a': '\u033A', '_B': '\u030F', '_B_L': '\u1DC5', '_c': '\u031C',
  '_d': '\u032A', '_e': '\u0334', '_G': '\u02E0', '_H': '\u0301', '_H_T': '\u1DC4', '_h': '\u02B0', '_j': '\u02B2',
  '_k': '\u0330', '_L': '\u0300', '_l': '\u02E1', '_M': '\u0304', '_m': '\u033B', '_N': '\u033C', '_n': '\u207F',
  '_O': '\u0339', '_o': '\u031E', '_q': '\u0319', '_r': '\u031D', '_R_F': '\u1DC8', '_T': '\u030B', '_t': '\u0324',
  '_v': '\u032C', '_w': '\u02B7', '_X': '\u0306', '_x': '\u033D'
};
const XS_TONELETTER = { T: '\u02E5', H: '\u02E6', M: '\u02E7', L: '\u02E8', B: '\u02E9' };
const XS_PROSODY = { '<R>': '\u2197', '</>': '\u2197', '<F>': '\u2198', '<\\>': '\u2198', '<^>': 'ꜛ', '<!>': 'ꜜ' };
const XS_ALL = Object.assign({ '-': '' }, XS_BASE, XS_DIAC, XS_PROSODY);
const XS_KEYS = Object.keys(XS_ALL).sort((a, b) => b.length - a.length);
function convertXsampa(text) {
  let out = '', i = 0;
  while (i < text.length) {
    if (text[i] === '<') {
      const m = /^<([TMHLB]+)>/.exec(text.slice(i, i + 40));
      if (m) { out += Array.from(m[1], (c) => XS_TONELETTER[c]).join(''); i += m[0].length; continue; }
    }
    let hit = null;
    for (const k of XS_KEYS) if (text.startsWith(k, i)) { hit = k; break; }
    if (hit !== null) { out += XS_ALL[hit]; i += hit.length; continue; }
    if (text[i] === '_' && /[1-6]/.test(text[i + 1] || '')) { out += text.substr(i, 2); i += 2; continue; }
    if (text[i] === '_' && /[A-Za-z]/.test(text[i + 1] || '')) { out += '\u0361'; i++; continue; }
    out += text[i++];
  }
  return out;
}
const XS_MAP = {};
(() => {
  const show = (v) => /\p{M}/u.test(v) ? '\u25CC' + v : v;
  for (const src of [XS_BASE, XS_DIAC, XS_PROSODY]) for (const k of Object.keys(src)) XS_MAP[k] = show(src[k]);
  for (const k of Object.keys(XS_TONELETTER)) XS_MAP['<' + k + '>'] = XS_TONELETTER[k];
})();
SCHEMES.xs = { group: '', label: 'IPA (Eingabe in X-SAMPA)', type: 'xsampa', noCase: true, latinOut: true, map: XS_MAP };
REGIONS.push({ name: 'Phonetik', ids: ['xs'] });
SCHEMES.xs.group = 'Phonetik';
SCRIPTGROUPS.find((g) => g.name === 'Weitere Schriften').ids.push('xs');
SCRIPT_OF.xs = 'Weitere Schriften';

/* ---------- Westarmenisch (Eingabe nach der Aussprache, BGN/PCGN-Westarmenisch) ---------- */
SCHEMES.hyw = { group: '', label: 'Westarmenisch', map: {
  a: 'ա', b: 'պ', p: 'բ', "p'": 'փ', ph: 'փ', d: 'տ', t: 'դ', "t'": 'թ', th: 'թ',
  g: 'կ', k: 'գ', "k'": 'ք', q: 'ք', z: 'զ', zh: 'ժ', i: 'ի', l: 'լ', kh: 'խ', x: 'խ',
  dz: 'ծ', ts: 'ձ', "ts'": 'ց', c: 'ց', ch: 'ջ', "ch'": 'չ', j: 'ճ', gh: 'ղ', h: 'հ',
  m: 'մ', y: 'յ', n: 'ն', sh: 'շ', o: 'ո', oh: 'օ', 'ô': 'օ', e: 'ե', ye: 'ե', eh: 'է', 'ē': 'է',
  "e'": 'ը', 'ë': 'ը', 'ə': 'ը', r: 'ր', rr: 'ռ', s: 'ս', v: 'վ', w: 'ւ', f: 'ֆ', u: 'ու', '&': 'և',
  '\u00f6': '\u0567\u0585', '\u00fc': '\u056b\u0582'
} };
REGIONS.find((r) => r.name === 'Kaukasus').ids.push('hyw');
SCHEMES.hyw.group = 'Kaukasus';
SCRIPTGROUPS.find((g) => g.name === 'Georgisch und Armenisch').ids.push('hyw');
SCRIPT_OF.hyw = 'Georgisch und Armenisch';

/* ---------- Ottomanisches Türkisch: Umschrift (ota) und modernes Türkisch (otm) ---------- */
const OT_CONS = {
  b: 'ب', p: 'پ', t: 'ت', 'ṡ': 'ث', 's_': 'ث', c: 'ج', 'ç': 'چ', 'ḥ': 'ح', 'h.': 'ح', 'ḫ': 'خ', x: 'خ',
  d: 'د', 'ẕ': 'ذ', 'z_': 'ذ', r: 'ر', z: 'ز', j: 'ژ', s: 'س', 'ş': 'ش', 'ṣ': 'ص', 's.': 'ص',
  'ḍ': 'ض', 'ż': 'ض', 'd.': 'ض', 'ṭ': 'ط', 't.': 'ط', 'ẓ': 'ظ', 'z.': 'ظ', 'ʿ': 'ع', '`': 'ع',
  'ġ': 'غ', 'ğ': 'غ', f: 'ف', 'ḳ': 'ق', 'k.': 'ق', q: 'ق', k: 'ك', g: 'گ', 'ñ': 'ڭ', 'n~': 'ڭ',
  l: 'ل', m: 'م', n: 'ن', v: 'و', w: 'و', h: 'ه', y: 'ي', "'": 'ء', 'ʾ': 'ء'
};
const OT_VOWEL = { a: 'a', e: 'a', 'ı': 'a', i: 'a', 'ā': 'A', 'â': 'A', 'ī': 'I', 'î': 'I', 'ū': 'U', 'û': 'U', o: 'u', 'ö': 'u', u: 'u', 'ü': 'u' };
const OT_KEYS = Object.keys(OT_CONS).concat(Object.keys(OT_VOWEL)).sort((a, b) => b.length - a.length);
const OT_DIG = '٠١٢٣٤٥٦٧٨٩', OT_PUNCT = { ',': '،', ';': '؛', '?': '؟' };
function otWord(w, modern) {
  const units = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const k = sep ? null : OT_KEYS.find((x) => w.startsWith(x, i));
    const u = k || w[i];
    units.push(u); i += u.length; sep = false;
  }
  let out = '';
  units.forEach((u, n) => {
    const first = n === 0, last = n === units.length - 1;
    if (Object.prototype.hasOwnProperty.call(OT_CONS, u)) { out += OT_CONS[u]; return; }
    if (!Object.prototype.hasOwnProperty.call(OT_VOWEL, u)) { out += u; return; }
    const v = OT_VOWEL[u];
    if (v === 'a') out += first ? 'ا' : (modern && last ? ('ae'.includes(u) ? 'ه' : 'ي') : '');
    else if (v === 'A') out += first ? 'آ' : 'ا';
    else if (v === 'I') out += 'ي';
    else if (v === 'U') out += 'و';
    else out += first ? 'او' : 'و';
  });
  return out;
}
function convertOttoman(text, id) {
  const modern = id === 'otm';
  const s = String(text).normalize('NFC').replace(/İ/g, 'i').replace(/I/g, 'ı').replace(/[ʻ‘]/g, 'ʿ').replace(/[ʼ’]/g, "'").toLowerCase().normalize('NFC');
  const L = (c) => !!c && /[\p{L}\p{M}]/u.test(c);
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c) || ("`'ʿʾ".includes(c) && L(s[i + 1]))) {
      let j = i;
      while (j < s.length) {
        const d = s[j];
        if (L(d) || d === '\\') { j++; continue; }
        if ("`'ʿʾ".includes(d) && L(s[j + 1])) { j++; continue; }
        if ((d === '_' || d === '~') && j > i && L(s[j - 1])) { j++; continue; }
        if (d === '.' && j > i && L(s[j - 1]) && L(s[j + 1])) { j++; continue; }
        break;
      }
      out += otWord(s.slice(i, j), modern); i = j; continue;
    }
    out += /[0-9]/.test(c) ? OT_DIG[+c] : (OT_PUNCT[c] || c); i++;
  }
  return out;
}
const OT_MAP = Object.assign({}, OT_CONS, { a: 'ا', e: 'ا', 'ı': 'ا', i: 'ا', 'ā': 'ا', 'â': 'ا', 'ī': 'ي', 'î': 'ي', 'ū': 'و', 'û': 'و', o: 'و', 'ö': 'و', u: 'و', 'ü': 'و' });
SCHEMES.ota = { group: '', label: 'Ottomanisch (Umschrift)', type: 'ottoman', rtl: true, noCase: true, map: Object.assign({}, OT_MAP) };
SCHEMES.otm = { label: 'Ottomanisch (modernes Türkisch)', group: '', type: 'ottoman', rtl: true, noCase: true, map: Object.assign({}, OT_MAP) };
REGIONS.find((r) => r.name === 'Naher Osten').ids.push('ota', 'otm');
SCHEMES.ota.group = 'Naher Osten'; SCHEMES.otm.group = 'Naher Osten';
SCRIPTGROUPS.find((g) => g.name === 'Arabische Schrift').ids.push('ota', 'otm');
SCRIPT_OF.ota = 'Arabische Schrift'; SCRIPT_OF.otm = 'Arabische Schrift';

/* ---------- Tsakonisch: Digraphen (tsa) und Costakis (tsc), Eingabe wie Neugriechisch ---------- */
const TSA_DIGRAPH = { sh: 'σχ', tsh: 'τσχ', "t'": 'τθ', "k'": 'κχ', "p'": 'πφ', "tz'": 'τζ' };
const TSA_COSTAKIS = { sh: 'σ\u030C', tsh: 'σ\u0313', "t'": 'τ\u0314', "k'": 'κ\u0314', "p'": 'π\u0314', "tz'": 'τζ\u030C', nn: 'ν\u0307', ll: 'λ\u0323' };
SCHEMES.tsa = { group: '', label: 'Tsakonisch (Digraphen)', type: 'tsakonian', map: Object.assign({}, SCHEMES.el.map, TSA_DIGRAPH) };
SCHEMES.tsc = { group: '', label: 'Tsakonisch (Costakis)', type: 'tsakonian', map: Object.assign({}, SCHEMES.el.map, TSA_COSTAKIS) };
REGIONS.find((r) => r.name === 'Balkan und Südeuropa').ids.push('tsa', 'tsc');
SCHEMES.tsa.group = 'Balkan und Südeuropa'; SCHEMES.tsc.group = 'Balkan und Südeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('tsa', 'tsc');
SCRIPT_OF.tsa = 'Griechisch'; SCRIPT_OF.tsc = 'Griechisch';

/* ---------- Jawi (Malaiisch) und Pegon (Javanisch, Sundanesisch) ---------- */
const JP_ARAB = { 's_': 'ث', 'ṡ': 'ث', 'ẕ': 'ذ', 'z_': 'ذ', 'ḥ': 'ح', 'h.': 'ح', 'kh': 'خ', 'ṣ': 'ص', 's.': 'ص',
  'ḍ': 'ض', 'd.': 'ض', 'ṭ': 'ط', 't.': 'ط', 'ẓ': 'ظ', 'z.': 'ظ', 'ʿ': 'ع', '`': 'ع', 'gh': 'غ', 'ġ': 'غ',
  'q': 'ق', "'": 'ء', 'ʾ': 'ء', 'sy': 'ش', 'š': 'ش' };
const JP_DEF = {
  jawi: {
    cons: Object.assign({ b: 'ب', p: 'ڤ', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ک', g: 'ݢ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ڽ' }, JP_ARAB),
    digits: '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669', punct: { ',': '\u060C', ';': '\u061B', '?': '\u061F' }
  },
  pegj: {
    cons: Object.assign({ b: 'ب', p: 'ڤ', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ك', g: 'ڮ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ۑ', dh: 'ڎ', th: 'ڟ' }, JP_ARAB),
    digits: '٠١٢٣٤٥٦٧٨٩', punct: { ',': '،', ';': '؛', '?': '؟' }
  },
  pegs: {
    cons: Object.assign({ b: 'ب', p: 'ف', t: 'ت', c: 'چ', j: 'ج', d: 'د', r: 'ر', z: 'ز', s: 'س', f: 'ف', k: 'ك', g: 'ڮ',
      l: 'ل', m: 'م', n: 'ن', w: 'و', h: 'ه', y: 'ي', v: 'ۏ', ng: 'ڠ', ny: 'ۑ' }, JP_ARAB),
    digits: '٠١٢٣٤٥٦٧٨٩', punct: { ',': '،', ';': '؛', '?': '؟' }
  }
};
const JP_VOWELS = ['ai', 'au', 'oi', 'eu', 'é', 'è', 'ê', 'a', 'e', 'i', 'o', 'u'];
const JP_KEYS = {};
for (const id in JP_DEF) JP_KEYS[id] = Object.keys(JP_DEF[id].cons).concat(JP_VOWELS).sort((a, b) => b.length - a.length);
const JW_EXC = { ada: 'اد', di: 'د', dia: 'دي', dan: 'دان', ia: 'اي', jika: 'جک', juga: 'جوݢ', lima: 'ليم', ke: 'ک',
  kita: 'کيت', mereka: 'مريک', ini: 'اين', itu: 'ايت', pada: 'ڤد', suka: 'سوک', tiga: 'تيݢ' };
const JW_LAST_A = new Set(['b', 't', 'p', 's', 'g', 'n', 'ny', 'c', 'k', 'j', 'm', 'y']);

function jpUnits(w, id) {
  const D = JP_DEF[id], keys = JP_KEYS[id], units = []; let sep = false;
  for (let i = 0; i < w.length;) {
    if (w[i] === '\\') { sep = true; i++; continue; }
    const k = sep ? null : keys.find((x) => w.startsWith(x, i));
    const u = k || w[i];
    units.push({ u, v: JP_VOWELS.includes(u), c: Object.prototype.hasOwnProperty.call(D.cons, u) });
    i += u.length; sep = false;
  }
  return units;
}

function jawiWord(w) {
  if (Object.prototype.hasOwnProperty.call(JW_EXC, w)) return JW_EXC[w];
  if (/^[ks]e[aeiouéè]/.test(w)) {
    const r = jawiWord(w.slice(2)), c = w[0] === 'k' ? 'ک' : 'س';
    if (r.startsWith('اي')) return c + 'ئ' + r.slice(2);
    if (r[0] === 'ا' && r[1] !== 'ء') return c + 'ئ' + r.slice(1);
  }
  const D = JP_DEF.jawi, U = jpUnits(w, 'jawi'), n = U.length;
  const nv = U.filter((x) => x.v).length;
  const open = (i) => !U[i + 1] ? false : U[i + 1].v ? true : (U[i + 1].c && !!U[i + 2] && U[i + 2].v);
  let out = '';
  U.forEach((x, i) => {
    const first = i === 0, last = i === n - 1;
    if (!x.v) { out += x.c ? D.cons[x.u] : x.u; return; }
    switch (x.u) {
      case 'a': {
        if (first) { out += 'ا'; break; }
        if (U[i - 1].u === 'a') { out += 'ء' + (!last && open(i) ? 'ا' : ''); break; }
        if (last) {
          const two = nv === 2 && n === 4 && U[0].c && U[1].u === 'a' && U[2].c;
          out += two && JW_LAST_A.has(U[2].u) ? '' : 'ا'; break;
        }
        const keep = open(i) ||
          (U[0].u === 'w' && nv === 1) ||
          (i >= 3 && U[i - 1].u === 'w' && ['e', 'é', 'è', 'ê'].includes(U[i - 2].u) && nv === 2);
        out += keep ? 'ا' : ''; break;
      }
      case 'e': out += first ? 'ا' : last ? 'ى' : ''; break;
      case 'é': case 'è': out += first ? 'اي' : 'ي'; break;
      case 'ê': case 'eu': out += first ? 'ا' : last ? 'ى' : ''; break;
      case 'i': out += first ? 'اي' : (i > 0 && U[i - 1].u === 'u' ? 'ءي' : 'ي'); break;
      case 'o': case 'u': out += first ? 'او' : 'و'; break;
      case 'ai': out += first ? 'اءي' : last ? 'اي' : open(i) ? 'اي' : 'اءي'; break;
      case 'au': out += first ? 'اءو' : last ? 'او' : open(i) ? 'او' : 'اءو'; break;
      case 'oi': out += first ? 'اوي' : last ? 'وي' : open(i) ? 'وي' : 'وءي'; break;
    }
  });
  return out;
}

function pegonWord(w, id) {
  const D = JP_DEF[id], U = jpUnits(w, id), n = U.length;
  const nasal = new Set(['m', 'n', 'ng', 'ny']);
  const stop = new Set(['b', 'd', 'g', 'j', 'p', 't', 'k', 'c', 'dh', 'th']);
  let out = '', skipPepet = -1;
  if (n > 1 && U[0].c && U[1].c) {
    if (nasal.has(U[0].u) && stop.has(U[1].u)) out += 'اَ';
    else skipPepet = 0;
  }
  U.forEach((x, i) => {
    const first = i === 0;
    if (x.c) { out += D.cons[x.u]; if (i === skipPepet) out += 'ۤ'; return; }
    if (!x.v) { out += x.u; return; }
    const prev = i > 0 ? U[i - 1].u : '';
    switch (x.u) {
      case 'a': out += first ? 'أ' : (prev === 'i' ? 'يا' : prev === 'u' ? 'وا' : 'ا'); break;
      case 'i': out += first ? 'إ' : (prev === 'é' || prev === 'è' || prev === 'o' ? 'ِ' : 'ي'); break;
      case 'u': out += first ? 'أو' : 'و'; break;
      case 'é': out += first ? 'إي' : 'َي'; break;
      case 'è': out += first ? 'أي' : prev === 'a' ? 'ٰي' : 'َي'; break;
      case 'o': out += first ? 'او' : 'َو'; break;
      case 'e': case 'ê': case 'eu': out += first ? 'اۤ' : 'ۤ'; break;
      case 'ai': out += first ? 'أي' : 'اي'; break;
      case 'au': out += first ? 'أو' : 'او'; break;
      case 'oi': out += first ? 'اوِ' : 'َوِ'; break;
    }
  });
  return out;
}

function convertJawiPegon(text, id) {
  const D = JP_DEF[id];
  const s = String(text).normalize('NFC').replace(/[ʻ‘]/g, 'ʿ').replace(/[ʼ’]/g, "'").toLowerCase().normalize('NFC');
  const L = (c) => !!c && /[\p{L}\p{M}]/u.test(c);
  const wordFn = id === 'jawi' ? jawiWord : (w) => pegonWord(w, id);
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c) || ("`'ʿʾ".includes(c) && L(s[i + 1]))) {
      let j = i;
      while (j < s.length) {
        const d = s[j];
        if (L(d) || d === '\\') { j++; continue; }
        if ("`'ʿʾ".includes(d) && L(s[j + 1])) { j++; continue; }
        if (d === '_' && j > i && L(s[j - 1])) { j++; continue; }
        if (d === '.' && j > i && L(s[j - 1]) && L(s[j + 1])) { j++; continue; }
        break;
      }
      out += wordFn(s.slice(i, j)); i = j; continue;
    }
    if (c === '2' && i > 0 && L(s[i - 1])) { out += '٢'; i++; continue; }
    out += /[0-9]/.test(c) ? D.digits[+c] : (D.punct[c] || c); i++;
  }
  return out;
}

const JP_MAP = {
  jawi: Object.assign({}, JP_DEF.jawi.cons, { a: 'ا', e: 'ا', 'é': 'ي', i: 'ي', o: 'و', u: 'و' }),
  pegj: Object.assign({}, JP_DEF.pegj.cons, { a: 'ا', e: 'ۤ', 'é': 'َي', i: 'ي', o: 'َو', u: 'و' }),
  pegs: Object.assign({}, JP_DEF.pegs.cons, { a: 'ا', e: 'ۤ', 'é': 'َي', i: 'ي', o: 'َو', u: 'و' })
};
const JP_LABEL = { jawi: 'Jawi (Malaiisch)', pegj: 'Pegon (Javanisch)', pegs: 'Pegon (Sundanesisch)' };
for (const id of ['jawi', 'pegj', 'pegs']) {
  SCHEMES[id] = { group: 'Südostasien', label: JP_LABEL[id], type: 'jawipegon', rtl: true, noCase: true, map: Object.assign({}, JP_MAP[id]) };
  REGIONS.find((r) => r.name === 'Südostasien').ids.push(id);
  SCRIPTGROUPS.find((g) => g.name === 'Arabische Schrift').ids.push(id);
  SCRIPT_OF[id] = 'Arabische Schrift';
}
/* ---------- Wolofal (Wolof in arabischer Schrift) ---------- */
const WO_CONS = { b: "ب", c: "ݖ", d: "د", f: "ف", g: "گ", h: "ه", j: "ج", k: "ک", l: "ل", m: "م", n: "ن", "ñ": "ݧ", "ŋ": "ݝ", p: "ݒ", q: "ق", r: "ر", s: "س", t: "ت", w: "و", x: "خ", y: "ي" };
const WO_VOW = { a: "\u064E", "à": "\u08F5", e: "\u08F9", "é": "\u08FA", "ë": "\u08F4", i: "\u0650", o: "\u08F7", "ó": "\u08F8", u: "\u064F" };
const WO_LONG = { a: "ا", "à": "ا", e: "ي", "é": "ي", "ë": "ع", i: "ي", o: "و", "ó": "و", u: "و" };
const WO_NASAL = new Set(["m", "n", "ñ", "ŋ"]);
const WO_STOP = new Set(["b", "d", "g", "j", "p", "c", "k", "q"]);
const WO_PUNCT = { ",": "،", ";": "؛", "?": "؟" };
const WO_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const WO_SHADDA = "\u0651", WO_SUKUN = "\u0652";

function woLongTail(k) { return k === "ë" ? "ع" + WO_VOW[k] : WO_LONG[k]; }

function woWord(w) {
  const U = [], ch = Array.from(w);
  for (let i = 0; i < ch.length; i++) {
    const c = ch[i];
    if (c === "\\") { U.push({ t: "s" }); continue; }
    if (WO_VOW[c]) { const long = ch[i + 1] === c; if (long) i++; U.push({ t: "v", k: c, long }); continue; }
    if (WO_CONS[c]) { const gem = ch[i + 1] === c; if (gem) i++; U.push({ t: "c", k: c, gem }); continue; }
    U.push({ t: "x", k: c });
  }
  let out = "";
  U.forEach((u, i) => {
    const prev = U[i - 1], next = U[i + 1];
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "v") {
      if (prev && prev.t === "c") out += WO_VOW[u.k] + (u.long ? woLongTail(u.k) : "");
      else if (u.long && u.k === "a") out += "آ";
      else out += "ا" + WO_VOW[u.k] + (u.long ? woLongTail(u.k) : "");
      return;
    }
    if (u.t !== "c") return;
    out += WO_CONS[u.k] + (u.gem ? WO_SHADDA : "");
    if (next && next.t === "v") return;
    if (u.gem) return;
    if (WO_NASAL.has(u.k) && next && next.t === "c" && WO_STOP.has(next.k)) return;
    out += WO_SUKUN;
  });
  return out;
}

function convertWolofal(text) {
  const s = String(text).normalize("NFC").toLowerCase().normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += woWord(s.slice(i, j)); i = j; continue; }
    out += /[0-9]/.test(c) ? WO_DIGITS[+c] : (WO_PUNCT[c] || c); i++;
  }
  return out;
}

SCHEMES.wol = { group: "Afrika", label: "Wolofal (Wolof)", type: "wolofal", rtl: true, noCase: true, map: Object.assign({}, WO_CONS, WO_VOW) };
REGIONS.find((r) => r.name === "Afrika").ids.push("wol");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("wol");
SCRIPT_OF.wol = "Arabische Schrift";
/* ---------- Hausa Ajami (Warsh, Kano-Stil) ---------- */
const HA_CONS = { b: "ب", "ɓ": "ݑ", t: "ت", d: "د", "ɗ": "ط", c: "ث", j: "ج", k: "ک", "ƙ": "ࢼ", g: "غ", "ʼ": "ع", f: "ࢻ", s: "س", z: "ز", h: "ح", m: "م", n: "ࢽ", w: "و", r: "ر", l: "ل", y: "ی", "ƴ": "ۑ", sh: "ش", ts: "ڟ", kw: "ݣ", gw: "ࣃ", "ƙw": "ࣄ" };
const HA_KEYS = Object.keys(HA_CONS).sort((a, b) => b.length - a.length);
const HA_VOW = { a: "\u064E", e: "\u065C", i: "\u0650", o: "\u064F", u: "\u064F" };
const HA_LONG = { a: "ا", e: "ی", i: "ی", o: "و", u: "و" };
const HA_PUNCT = { ",": "،", ";": "؛", "?": "؟" };
const HA_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const HA_SHADDA = "\u0651", HA_SUKUN = "\u0652";

function haWord(w) {
  const U = [], ch = Array.from(w);
  for (let i = 0; i < ch.length;) {
    const c = ch[i];
    if (c === "\\") { U.push({ t: "s" }); i++; continue; }
    if (HA_VOW[c]) {
      if (c === "a" && (ch[i + 1] === "i" || ch[i + 1] === "u") && ch[i + 2] !== ch[i + 1]) { U.push({ t: "d", k: ch[i + 1] === "i" ? "ی" : "و" }); i += 2; continue; }
      const long = ch[i + 1] === c; U.push({ t: "v", k: c, long }); i += long ? 2 : 1; continue;
    }
    const key = HA_KEYS.find((k) => k.split("").every((x, n) => ch[i + n] === x));
    if (key) {
      i += key.length;
      const gem = key.split("").every((x, n) => ch[i + n] === x);
      if (gem) i += key.length;
      U.push({ t: "c", k: key, gem }); continue;
    }
    U.push({ t: "x", k: c }); i++;
  }
  let out = "";
  U.forEach((u, i) => {
    const prev = U[i - 1], next = U[i + 1], after = prev && prev.t === "c";
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "d") { out += (after ? "" : "ا") + HA_VOW.a + u.k + HA_SUKUN; return; }
    if (u.t === "v") { out += (after ? "" : "ا") + HA_VOW[u.k] + (u.long ? HA_LONG[u.k] : ""); return; }
    if (u.t !== "c") return;
    out += HA_CONS[u.k] + (u.gem ? HA_SHADDA : "");
    if (next && (next.t === "v" || next.t === "d")) return;
    if (!u.gem) out += HA_SUKUN;
  });
  return out;
}

function convertHausa(text) {
  const s = String(text).normalize("NFC").toLowerCase()
    .replace(/([bdk])['ʼ’]/g, (m, c) => ({ b: "ɓ", d: "ɗ", k: "ƙ" })[c])
    .replace(/['ʼ’]y/g, "ƴ").replace(/['ʼ’]/g, "ʼ").normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\ʼ]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += haWord(s.slice(i, j)); i = j; continue; }
    out += /[0-9]/.test(c) ? HA_DIGITS[+c] : (HA_PUNCT[c] || c); i++;
  }
  return out;
}

SCHEMES.hau = { group: "Afrika", label: "Hausa Ajami", type: "hausa", rtl: true, noCase: true, map: Object.assign({}, HA_CONS, HA_VOW) };
REGIONS.find((r) => r.name === "Afrika").ids.push("hau");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("hau");
SCRIPT_OF.hau = "Arabische Schrift";
/* ---------- Meetei Mayek (Manipuri) ---------- */
const mtPoints = (start, keys) => { const o = {}; keys.forEach((k, i) => { if (k) o[k] = String.fromCodePoint(start + i); }); return o; };
const MT_CONS = Object.assign(
  mtPoints(0xABC0, ["k", "s", "l", "m", "p", "n", "c", "t", "kh", "ng", "th", "w", "y", "h", null, null, "ph", null, "g", "jh", "r", "b", "j", "d", "gh", "dh", "bh"]),
  { ch: "\uABC6" },
  mtPoints(0xAAE2, ["ç", "ñ", "ṭ", "ṭh", "ḍ", "ḍh", "ṇ", "ś", "ṣ"]));
const MT_LONSUM = { k: "\uABDB", l: "\uABDC", m: "\uABDD", p: "\uABDE", n: "\uABDF", t: "\uABE0", ng: "\uABE1" };
const MT_SIGN = { aa: "\uABE5", i: "\uABE4", u: "\uABE8", e: "\uABE6", o: "\uABE3", ou: "\uABE7", ei: "\uABE9",
  ai: "\uABE5\uABCF", aai: "\uABE5\uABCF", au: "\uABE5\uABCE", aau: "\uABE5\uABCE",
  "+ii": "\uAAEB", "+uu": "\uAAEC", "+aai": "\uAAED", "+au": "\uAAEE", "+aau": "\uAAEF", "ṅ": "\uABEA" };
const MT_LETTER = { "+e": "\uAAE0", "+o": "\uAAE1" };
const MT_INDEP = { a: "\uABD1", i: "\uABCF", u: "\uABCE" };
const MT_VKEYS = ["+aau", "+aai", "+au", "+ii", "+uu", "+e", "+o", "aau", "aai", "aa", "ai", "au", "ou", "ei", "ṅ", "a", "i", "u", "e", "o"];
const MT_CKEYS = Object.keys(MT_CONS).sort((a, b) => b.length - a.length);
const MT_KILLER = "\uABED", MT_STOP = "\uABEB";

function mtWord(w) {
  const t = w.normalize("NFC"), U = []; let i = 0;
  while (i < t.length) {
    if (t[i] === "\\") { U.push({ t: "s" }); i++; continue; }
    const v = MT_VKEYS.find((k) => t.startsWith(k, i));
    if (v) { U.push({ t: "v", k: v }); i += v.length; continue; }
    const c = MT_CKEYS.find((k) => t.startsWith(k, i));
    if (c) { U.push({ t: "c", k: c }); i += c.length; continue; }
    U.push({ t: "x", k: t[i] }); i++;
  }
  let out = "";
  U.forEach((u, n) => {
    const prev = U[n - 1], next = U[n + 1];
    if (u.t === "x") { out += u.k; return; }
    if (u.t === "c") {
      if (next && next.t === "v") { out += MT_CONS[u.k]; return; }
      out += MT_LONSUM[u.k] || (MT_CONS[u.k] + MT_KILLER); return;
    }
    if (u.t !== "v") return;
    if (MT_LETTER[u.k]) { out += MT_LETTER[u.k]; return; }
    if (u.k === "ṅ") { out += (prev && prev.t !== "s" ? "" : MT_INDEP.a) + MT_SIGN["ṅ"]; return; }
    const after = prev && prev.t === "c";
    if (u.k === "a") { out += after ? "" : MT_INDEP.a; return; }
    if (after) { out += MT_SIGN[u.k] || ""; return; }
    out += MT_INDEP[u.k] || (MT_INDEP.a + MT_SIGN[u.k]);
  });
  return out;
}

function convertMeetei(text) {
  const s = String(text).normalize("NFC").toLowerCase().normalize("NFC");
  const L = (c) => !!c && /[\p{L}\p{M}\\+]/u.test(c);
  let out = "", i = 0;
  while (i < s.length) {
    const c = s[i];
    if (L(c)) { let j = i; while (j < s.length && L(s[j])) j++; out += mtWord(s.slice(i, j)); i = j; continue; }
    if (/[0-9]/.test(c)) out += String.fromCodePoint(0xABF0 + +c);
    else if (c === "." && (!s[i + 1] || /\s/.test(s[i + 1]))) out += MT_STOP;
    else out += c;
    i++;
  }
  return out;
}

SCHEMES.mni = { group: "Südasien", label: "Meetei Mayek (Manipuri)", type: "meetei", rtl: false, noCase: true, map: Object.assign({}, MT_CONS, { a: MT_INDEP.a, i: MT_INDEP.i, u: MT_INDEP.u }, MT_LETTER) };
REGIONS.find((r) => r.name === "Südasien").ids.push("mni");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("mni");
SCRIPT_OF.mni = "Indische Schriften (Brahmi)";
/* ---------- Shavian (Shaw-Alphabet für Englisch) ---------- */
/* Eingabe nach Lautwert in Latein (wie bei Deseret), 48 Buchstaben U+10450 bis U+1047F; keine Groß- und Kleinschreibung.
   Die Tabelle steht mit Unicode-Escapes, damit kein Zeichen beim Kopieren verloren geht. */
SCHEMES.shaw = { group: "Historisches Europa", label: "Shavian (Shaw-Alphabet, Englisch)", noCase: true, map: {
  "p": "\ud801\udc50", "t": "\ud801\udc51", "k": "\ud801\udc52", "c": "\ud801\udc52", "f": "\ud801\udc53",
  "th": "\ud801\udc54", "s": "\ud801\udc55", "sh": "\ud801\udc56", "ch": "\ud801\udc57", "y": "\ud801\udc58",
  "ng": "\ud801\udc59", "b": "\ud801\udc5a", "d": "\ud801\udc5b", "g": "\ud801\udc5c", "v": "\ud801\udc5d",
  "dh": "\ud801\udc5e", "z": "\ud801\udc5f", "zh": "\ud801\udc60", "j": "\ud801\udc61", "w": "\ud801\udc62",
  "h": "\ud801\udc63", "l": "\ud801\udc64", "m": "\ud801\udc65", "r": "\ud801\udc6e", "n": "\ud801\udc6f",
  "i": "\ud801\udc66", "e": "\ud801\udc67", "a": "\ud801\udc68", "\u0259": "\ud801\udc69",
  "ax": "\ud801\udc69", "o": "\ud801\udc6a", "\u00fc": "\ud801\udc6b", "ow": "\ud801\udc6c",
  "ah": "\ud801\udc6d", "ee": "\ud801\udc70", "ei": "\ud801\udc71", "ai": "\ud801\udc72", "u": "\ud801\udc73",
  "oh": "\ud801\udc74", "oo": "\ud801\udc75", "oi": "\ud801\udc76", "aw": "\ud801\udc77", "ar": "\ud801\udc78",
  "or": "\ud801\udc79", "air": "\ud801\udc7a", "er": "\ud801\udc7b", "\u0259r": "\ud801\udc7c",
  "axr": "\ud801\udc7c", "ear": "\ud801\udc7d", "ia": "\ud801\udc7e", "ew": "\ud801\udc7f"
} };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("shaw");
SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.push("shaw");
SCRIPT_OF.shaw = "Weitere Schriften";
/* ---------- Altungarisch (Rovás, Szekler-ungarische Runen) ---------- */
/* Eingabe in ungarischer Schreibung, Ausgabe von rechts nach links. Ö und Ü: Nikolsburger Formen, Ű: Rudimenta-Form
   (Unicode-Tabelle Old Hungarian). Ligaturen, q w x y und Zahlzeichen: siehe 35l-hungarian-extra.js.
   Die Tabellen stehen mit Unicode-Escapes, damit kein Zeichen beim Kopieren verloren geht. */
SCHEMES.hung = { group: "Historisches Europa", label: "Altungarisch (Rovás)", rtl: true, noCase: true,
  upper: {
    "a": "\ud803\udc80", "\u00e1": "\ud803\udc81", "aa": "\ud803\udc81", "b": "\ud803\udc82",
    "c": "\ud803\udc84", "cs": "\ud803\udc86", "d": "\ud803\udc87", "e": "\ud803\udc89",
    "\u00e9": "\ud803\udc8b", "ee": "\ud803\udc8b", "\u00eb": "\ud803\udc8a", "f": "\ud803\udc8c",
    "g": "\ud803\udc8d", "gy": "\ud803\udc8e", "h": "\ud803\udc8f", "i": "\ud803\udc90",
    "\u00ed": "\ud803\udc91", "ii": "\ud803\udc91", "j": "\ud803\udc92", "k": "\ud803\udc93",
    "l": "\ud803\udc96", "ly": "\ud803\udc97", "m": "\ud803\udc98", "n": "\ud803\udc99", "ny": "\ud803\udc9a",
    "o": "\ud803\udc9b", "\u00f3": "\ud803\udc9c", "oo": "\ud803\udc9c", "\u00f6": "\ud803\udc9d",
    "oe": "\ud803\udc9d", "\u0151": "\ud803\udc9f", "p": "\ud803\udca0", "r": "\ud803\udca2",
    "s": "\ud803\udca4", "sz": "\ud803\udca5", "t": "\ud803\udca6", "ty": "\ud803\udca8", "u": "\ud803\udcaa",
    "\u00fa": "\ud803\udcab", "uu": "\ud803\udcab", "\u00fc": "\ud803\udcac", "ue": "\ud803\udcac",
    "\u0171": "\ud803\udcad", "v": "\ud803\udcae", "z": "\ud803\udcaf", "zs": "\ud803\udcb0"
},
  map: {
    "a": "\ud803\udcc0", "\u00e1": "\ud803\udcc1", "aa": "\ud803\udcc1", "b": "\ud803\udcc2",
    "c": "\ud803\udcc4", "cs": "\ud803\udcc6", "d": "\ud803\udcc7", "e": "\ud803\udcc9",
    "\u00e9": "\ud803\udccb", "ee": "\ud803\udccb", "\u00eb": "\ud803\udcca", "f": "\ud803\udccc",
    "g": "\ud803\udccd", "gy": "\ud803\udcce", "h": "\ud803\udccf", "i": "\ud803\udcd0",
    "\u00ed": "\ud803\udcd1", "ii": "\ud803\udcd1", "j": "\ud803\udcd2", "k": "\ud803\udcd3",
    "l": "\ud803\udcd6", "ly": "\ud803\udcd7", "m": "\ud803\udcd8", "n": "\ud803\udcd9", "ny": "\ud803\udcda",
    "o": "\ud803\udcdb", "\u00f3": "\ud803\udcdc", "oo": "\ud803\udcdc", "\u00f6": "\ud803\udcdd",
    "oe": "\ud803\udcdd", "\u0151": "\ud803\udcdf", "p": "\ud803\udce0", "r": "\ud803\udce2",
    "s": "\ud803\udce4", "sz": "\ud803\udce5", "t": "\ud803\udce6", "ty": "\ud803\udce8", "u": "\ud803\udcea",
    "\u00fa": "\ud803\udceb", "uu": "\ud803\udceb", "\u00fc": "\ud803\udcec", "ue": "\ud803\udcec",
    "\u0171": "\ud803\udced", "v": "\ud803\udcee", "z": "\ud803\udcef", "zs": "\ud803\udcf0"
} };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("hung");
SCRIPTGROUPS.find((g) => g.name === "Runen und Ogham").ids.push("hung");
SCRIPT_OF.hung = "Runen und Ogham";
/* ---------- Osage ---------- */
/* Eingabe in der lateinischen Osage-Schreibung. Die Schlüssel stehen in der Zerlegung (NFD): Das Nasalzeichen (Ogonek,
   U+0328) wird zum Nasalpunkt U+0358, Längen- und Tonzeichen bleiben als Kombinationszeichen stehen. Die Tabellen
   stehen mit Unicode-Escapes, weil die Schlüssel Kombinationszeichen enthalten. */
SCHEMES.osge = { group: "Nordamerika", label: "Osage", type: "osage", noCase: true,
  upper: {
    "a": "\ud801\udcb0", "ai": "\ud801\udcb1", "ai\u0328": "\ud801\udcb2", "\u0259": "\ud801\udcb3",
    "e": "\ud801\udcb7", "ei\u0328": "\ud801\udcb8", "i": "\ud801\udcbb", "o": "\ud801\udcc2",
    "oi\u0328": "\ud801\udcc3", "u": "\ud801\udcce", "br": "\ud801\udcb4", "c\u030c": "\ud801\udcb5",
    "hc\u030c": "\ud801\udcb6", "h": "\ud801\udcb9", "hy": "\ud801\udcba", "k": "\ud801\udcbc",
    "hk": "\ud801\udcbd", "ky": "\ud801\udcbe", "l": "\ud801\udcbf", "m": "\ud801\udcc0", "n": "\ud801\udcc1",
    "p": "\ud801\udcc4", "hp": "\ud801\udcc5", "s": "\ud801\udcc6", "s\u030c": "\ud801\udcc7",
    "sh": "\ud801\udcc7", "t": "\ud801\udcc8", "ht": "\ud801\udcc9", "c": "\ud801\udcca", "hc": "\ud801\udccb",
    "ch": "\ud801\udccc", "\u00f0": "\ud801\udccd", "dh": "\ud801\udccd", "w": "\ud801\udccf",
    "x": "\ud801\udcd0", "\u0263": "\ud801\udcd1", "gh": "\ud801\udcd1", "z": "\ud801\udcd2",
    "z\u030c": "\ud801\udcd3", "zh": "\ud801\udcd3", "a\u0328": "\ud801\udcb0\u0358",
    "\u0259\u0328": "\ud801\udcb3\u0358", "i\u0328": "\ud801\udcbb\u0358", "o\u0328": "\ud801\udcc2\u0358"
},
  map: {
    "a": "\ud801\udcd8", "ai": "\ud801\udcd9", "ai\u0328": "\ud801\udcda", "\u0259": "\ud801\udcdb",
    "e": "\ud801\udcdf", "ei\u0328": "\ud801\udce0", "i": "\ud801\udce3", "o": "\ud801\udcea",
    "oi\u0328": "\ud801\udceb", "u": "\ud801\udcf6", "br": "\ud801\udcdc", "c\u030c": "\ud801\udcdd",
    "hc\u030c": "\ud801\udcde", "h": "\ud801\udce1", "hy": "\ud801\udce2", "k": "\ud801\udce4",
    "hk": "\ud801\udce5", "ky": "\ud801\udce6", "l": "\ud801\udce7", "m": "\ud801\udce8", "n": "\ud801\udce9",
    "p": "\ud801\udcec", "hp": "\ud801\udced", "s": "\ud801\udcee", "s\u030c": "\ud801\udcef",
    "sh": "\ud801\udcef", "t": "\ud801\udcf0", "ht": "\ud801\udcf1", "c": "\ud801\udcf2", "hc": "\ud801\udcf3",
    "ch": "\ud801\udcf4", "\u00f0": "\ud801\udcf5", "dh": "\ud801\udcf5", "w": "\ud801\udcf7",
    "x": "\ud801\udcf8", "\u0263": "\ud801\udcf9", "gh": "\ud801\udcf9", "z": "\ud801\udcfa",
    "z\u030c": "\ud801\udcfb", "zh": "\ud801\udcfb", "a\u0328": "\ud801\udcd8\u0358",
    "\u0259\u0328": "\ud801\udcdb\u0358", "i\u0328": "\ud801\udce3\u0358", "o\u0328": "\ud801\udcea\u0358"
} };
REGIONS.find((r) => r.name === "Nordamerika").ids.push("osge");
SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.push("osge");
SCRIPT_OF.osge = "Weitere Schriften";

function convertOsage(text, id) {
  const out = convertGeneric(String(text).normalize("NFD"), id);
  return out.replace(/([\u{104B0}-\u{104FB}]\u0358?)'/gu, "$1\u02BC").normalize("NFC");
}
/* ---------- Altungarisch: q w x y, Ligaturen und Zahlzeichen (ab 1.7.0) ---------- */
/* Ergänzt SCHEMES.hung aus 35j-old-hungarian.js. q = k, w = v, x = k + sz, y = i (ohne die Sonderformen Q, W, X, Y der
   Szekler-Rovás-Schriftgemeinschaft, die Unicode nicht kodiert). Die Ligaturen AMB, ENC, AND, AK, UNK, EMP, ENT, ECH (= ch)
   und US sind eigene Unicode-Zeichen und gelten automatisch; ein Backslash trennt (a\k, u\s). Zahlzeichen nur mit Vorsatzzeichen #:
   1 5 10 50 100 1000 (U+10CFA bis U+10CFF), Einer und Zehner additiv, ab 2 Hundertern und Tausendern mit dem Faktor davor. */
const hungExtra = (() => {
  const CAP = (cp) => String.fromCodePoint(cp), SM = (cp) => String.fromCodePoint(cp + 0x40);
  const S = SCHEMES.hung;
  const LIG = { amb: 0x10C83, enc: 0x10C85, and: 0x10C88, ak: 0x10C94, unk: 0x10C95, emp: 0x10CA1, ent: 0x10CA7, ch: 0x10CA9, us: 0x10CB2 };
  for (const k in LIG) { S.map[k] = SM(LIG[k]); S.upper[k] = CAP(LIG[k]); }
  S.map.q = SM(0x10C93); S.upper.q = CAP(0x10C93);
  S.map.w = SM(0x10CAE); S.upper.w = CAP(0x10CAE);
  S.map.x = SM(0x10C93) + SM(0x10CA5); S.upper.x = CAP(0x10C93) + SM(0x10CA5);
  S.map.y = SM(0x10C90); S.upper.y = CAP(0x10C90);
  S.type = "hungarian";

  const ONE = "\u{10CFA}", FIVE = "\u{10CFB}", TEN = "\u{10CFC}", FIFTY = "\u{10CFD}", HUNDRED = "\u{10CFE}", THOUSAND = "\u{10CFF}";
  const digit = (d, one, five) => (d >= 5 ? five + one.repeat(d - 5) : one.repeat(d));
  function number(n) {
    if (n >= 1000) {
      const t = Math.floor(n / 1000);
      return (t === 1 ? "" : number(t)) + THOUSAND + number(n % 1000);
    }
    const h = Math.floor(n / 100);
    return (h ? (h === 1 ? "" : digit(h, ONE, FIVE)) + HUNDRED : "") + digit(Math.floor(n / 10) % 10, TEN, FIFTY) + digit(n % 10, ONE, FIVE);
  }
  function prepare(text) {
    return text
      .replace(/#(\d+)/g, (m, d) => { const n = parseInt(d, 10); return n >= 1 && n <= 999999 ? number(n) : m; })
      .replace(/(u)(s)(?=z)/gi, "$1\\$2")
      .replace(/(en)(t)(?=y)/gi, "$1\\$2")
      .replace(/(en)(c)(?=s)/gi, "$1\\$2");
  }
  return { prepare, number };
})();
/* ---------- Xiao'erjing: Pinyin in arabischer Schrift (Moschee-System, Linxia) ---------- */
/* Quelle: Wikipedia (Xiao'erjing, Pinyin-Silbentabelle nach Sobieroj 2019). */
const XEJ_TABLE = `a اَ · ai اَیْ · an اً · ang اَنْ · ao اَوْ · e عَ · er عَر · o عِو · ou عِوْ
ba بَا · bai بَیْ · ban بًا · bang بَانْ · bao بَوْ · bei بُوِ · ben بٌ · beng بٍْ · bi بِ · bian بِیًا · biao بِیَوْ · bie بِیَ · bin بٍ · bing بِیٍٔ · bo بُوَ · bu بُ
ca ڞَا · cai ڞَیْ · can ڞًا · cang ڞَانْ · cao ڞَوْ · ce ڞَ · cen ڞٍ · ceng ڞٍْ · ci ڞِ · cong ڞْو · cou ڞِوْ · cu ڞُ · cuan ڞُوًا · cui ڞُوِ · cun ڞٌ · cuo ڞُوَ
cha چَا · chai چَیْ · chan چًا · chang چَانْ · chao چَوْ · che چَ · chen چٍ · cheng چٍْ · chi چِ · chong چْو · chou چِوْ · chu چُ · chuai چُوَیْ · chuan چُوًا · chuang چُوَانْ · chui چُوِ · chun چٌ · chuo چُوَ
da دَا · dai دَیْ · dan دًا · dang دَانْ · dao دَوْ · de دْ · dei دِْ · deng دٍْ · di دِ · dia دِیَا · dian دِیًا · diao دِیَوْ · die دِیَ · ding دٍ · diu دِیُوْ · dong دْو · dou دِوْ · du دُو · duan دُوًا · dui دُوِ · dun دٌ · duo دُوَ
fa فَا · fan فًا · fang فَانْ · fei فِ · fen فٌ · feng فٍْ · fo فُوَ · fou فِوْ · fu فُ
ga قَا · gai قَیْ · gan قًا · gang قَانْ · gao قَوْ · ge قْ · gei قِ · gen قٍ · geng قٍْ · gong قْو · gou قِوْ · gu قُ · gua قُوَا · guai قُوَیْ · guan قُوًا · guang قُوَانْ · gui قُوِ · gun قٌ · guo قُوَ
ha خَا · hai خَیْ · han خًا · hang خَانْ · hao خَوْ · he حَ · hei حِ · hen حٍ · heng حٍْ · hong خْو · hou خِوْ · hu خُ · hua خُوَا · huai خُوَیْ · huan خُوًا · huang خُوَانْ · hui خُوِ · hun خٌ · huo خُوَ
ji ݣِ · jia ݣِیَا · jian ݣِیًا · jiang ݣِیَانْ · jiao ݣِیَوْ · jie ݣِیَ · jin ݣٍ · jing ݣٍْ · jiong ݣِیٌ · jiu ݣِیُوْ · ju ݣِیُوِ · juan ݣِیُوًا · jue ݣِیُوَ · jun ݣٌ
ka کَا · kai کَیْ · kan کًا · kang کَانْ · kao کَوْ · ke کْ · ken کٍ · keng کٍْ · kong کْو · kou کِوْ · ku کُ · kua کُوَا · kuai کُوَیْ · kuan کُوًا · kuang کُوَانْ · kui کُوِ · kun کٌ · kuo کُوَ
la لَا · lai لَیْ · lan لًا · lang لَانْ · lao لَوْ · le لَ · lei لُوِ · leng لٍْ · li لِ · lia لِیَا · lian لِیًا · liang لِیَانْ · liao لِیَوْ · lie لِیَ · lin لٍ · ling لِیٍٔ · liu لِیُوْ · long لْو · lou لِوْ · lu لُ · lü لِیُوِ · luan لُوًا · lüe لِیُوَ · lun لٌ · luo لُوَ
ma مَا · mai مَیْ · man مًا · mang مَانْ · mao مَوْ · me مَ · mei مُوِ · men مٌ · meng مٍْ · mi مِ · mian مِیًا · miao مِیَوْ · mie مِیَ · min مٍ · ming مِیٍٔ · miu مِیُوْ · mo مُوَ · mou مِوْ · mu مُ
na نَا · nai نَیْ · nan نًا · nang نَانْ · nao نَوْ · ne نَ · nei نُوِ · nen نٌ · neng نٍْ · ni نِ · nian نِیًا · niang نِیَانْ · niao نِیَوْ · nie نِیَ · nin نٍ · ning نِیٍٔ · niu نِیُوْ · nong نْو · nu نُ · nü نِیُوِ · nuan نُوًا · nüe نِیُوَ · nuo نُوَ
pa پَا · pai پَیْ · pan پًا · pang پَانْ · pao پَوْ · pei پُوِ · pen پٌ · peng پٍْ · pi پِ · pian پِیًا · piao پِیَوْ · pie پِیَ · pin پٍ · ping پِیٍٔ · po پُوَ · pou پِوْ · pu پُ
qi کِ (ٿِ) · qia کِیَا (ٿِیَا) · qian کِیًا (ٿِیًا) · qiang کِیَانْ (ٿِیَانْ) · qiao کِیَوْ (ٿِیَوْ) · qie کِیَ (ٿِیَ) · qin کٍ (ٿٍ) · qing کٍْ (ٿٍْ) · qiong کِیٌ (ٿِیٌ) · qiu کِیُوْ (ٿِیُوْ) · qu کِیُوِ (ٿِیُوِ) · quan کِیُوًا (ٿِیُوًا) · que کِیُوَ (ٿِیُوَ) · qun کٌ (ٿٌ)
ran ژًا · rang ژَانْ · rao ژَوْ · re ژَ · ren ژٍ · reng رٍ · ri ژِ · rong ژٌ · rou ژِوْ · ru ژُو · ruan ژُوًا · rui ژُوِ · run رٌ · ruo رُوَ
sa سَا · sai سَیْ · san سًا · sang سَانْ · sao سَوْ · se سَ · sen سٍ · seng سٍْ · si سِْ · song سٌ · sou سِوْ · su سُ · suan صُوًا · sui صُوِ · sun صٌ · suo صُوَ
sha شَا · shai شَیْ · shan شًا · shang شَانْ · shao شَوْ · she شَ · shei شُوِ · shen شٍ · sheng شٍْ · shi شِ · shou شِوْ · shu شُ · shua شُوَا · shuai شُوَیْ · shuan شُوًا · shuang شُوَانْ · shui شُوِ · shun شٌ · shuo شُوَ
ta تَا · tai تَیْ · tan تًا · tang تَانْ · tao تَوْ · te تْ · teng تٍْ · ti تِ · tian تِیًا · tiao تِیَوْ · tie تِیَ · ting تٍ · tong طْو · tou تِوْ · tu تُ · tuan طُوًا · tui طُوِ · tun طٌ · tuo طُوَ
wa وَا · wai وَیْ · wan وًا · wang وَانْ · wei وِ · wen وٌ · weng وٍْ · wo وَ · wu وُ
xi ثِ · xia ثِیَا · xian ثِیًا · xiang ثِیَانْ · xiao ثِیَوْ · xie ثِیَ · xin ثٍ · xing ثٍْ · xiong ثِیٌ · xiu ثِیُوْ · xu ثِیُوِ · xuan ثِیُوًا · xue ثِیُوَ · xun ثٌ
ya یَا · yan یًا · yang یَانْ · yao یَوْ · ye یَ · yi ءِ · yin ءٍ · ying یٍ · yong یٌ · you یُوْ · yu یُوِ · yuan یُوًا · yue یُوَ · yun ءٌ
za زَا · zai زَیْ · zan زًا · zang زَانْ · zao زَوْ · ze زَ · zei زِْ · zen زٍ · zeng زٍْ · zi زِ · zong ظْو · zou زِوْ · zu زُو · zuan زُوًا · zui ظُوِ · zun ظٌ · zuo ظُوَ
zha جَا · zhai جَیْ · zhan جًا · zhang جَانْ · zhao جَوْ · zhe جَ · zhei جُوِ · zhen جٍ · zheng جٍْ · zhi جِ · zhong جْو · zhou جِوْ · zhu جُ · zhua جُوَا · zhuai جُوَیْ · zhuan جُوًا · zhuang جُوَانْ · zhui جُوِ · zhun جٌ · zhuo جُوَ`;
const XEJ = new Map(), XEJ_LINXIA = new Map();
for (const row of XEJ_TABLE.trim().split("\n")) for (const e of row.split(" \u00B7 ")) {
  const m = /^(\S+) (\S+)(?: \((\S+)\))?$/.exec(e.trim());
  if (!m) continue;
  XEJ.set(m[1], m[2]);
  XEJ_LINXIA.set(m[1], m[3] || (m[1][0] === "j" ? "\u062F" + m[2].slice(1) : m[2]));
}
const XEJ_MAP = {};
for (const [k, v] of XEJ) XEJ_MAP[k] = v;

function xejSegment(s, tbl) {
  const fail = new Set();
  const go = (i) => {
    if (i === s.length) return [];
    if (fail.has(i)) return null;
    for (let n = Math.min(6, s.length - i); n > 0; n--) {
      const k = s.substr(i, n);
      if (!tbl.has(k)) continue;
      const rest = go(i + n);
      if (rest) return [k, ...rest];
    }
    fail.add(i);
    return null;
  };
  return go(0);
}

function xejWord(w, tbl) {
  const out = [];
  for (const part of w.split(/['\-\\]+/)) {
    if (!part) continue;
    const low = part.normalize("NFD").replace(/[\u0300\u0301\u0304\u030C]/g, "").normalize("NFC")
      .replace(/[1-5]/g, "").toLowerCase().replace(/v/g, "\u00FC");
    const syl = xejSegment(low, tbl);
    out.push(syl ? syl.map((k) => tbl.get(k)).join("\u200C") : part);
  }
  return out.join("\u200C");
}

function convertXej(text, opts) {
  const tbl = opts && opts.variant === "linxia" ? XEJ_LINXIA : XEJ;
  return String(text).replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/\[([^\]]*)\]|@(\S+)|([\p{L}\p{M}][\p{L}\p{M}'\-1-5\\]*)/gu, (m, br, at, word) => {
      if (br !== undefined) return convert(br, "ar");
      if (at !== undefined) { const t = /^(.*?)([.,;:!?)]*)$/.exec(at); return convert(t[1], "ar") + t[2]; }
      return xejWord(word, tbl);
    });
}

SCHEMES.xej = {
  group: "Ostasien", label: "Xiao'erjing (Pinyin)", type: "xej", rtl: true, noCase: true,
  variantTitle: "Schreibung von q und j",
  variants: [{ key: "moschee", label: "Moschee-System (Standard)" }, { key: "linxia", label: "Linxia" }],
  map: XEJ_MAP
};
REGIONS.find((r) => r.name === "Ostasien").ids.push("xej");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("xej");
SCRIPT_OF.xej = "Arabische Schrift";
/* ---------- Uigurisch in arabischer Schrift (Eingabe in ULY) ---------- */
/* Quellen: r12a (Uighur orthography notes), Wikipedia (Uyghur Latin alphabet). */
const UG_CONS = { b: "\u0628", p: "\u067E", t: "\u062A", j: "\u062C", ch: "\u0686", x: "\u062E", d: "\u062F", r: "\u0631", z: "\u0632", zh: "\u0698", s: "\u0633", sh: "\u0634", gh: "\u063A", f: "\u0641", q: "\u0642", k: "\u0643", g: "\u06AF", ng: "\u06AD", l: "\u0644", m: "\u0645", n: "\u0646", h: "\u06BE", w: "\u06CB", y: "\u064A" };
const UG_VOW = { a: "\u0627", e: "\u06D5", "\u00E9": "\u06D0", "\u00EB": "\u06D0", ee: "\u06D0", i: "\u0649", o: "\u0648", "\u00F6": "\u06C6", oe: "\u06C6", u: "\u06C7", "\u00FC": "\u06C8", ue: "\u06C8" };
const UG_KEYS = Object.keys(Object.assign({}, UG_CONS, UG_VOW)).sort((a, b) => b.length - a.length);
const UG_HAMZA = "\u0626";

function ugWord(w) {
  let out = "", i = 0, started = false, prevVowel = false, plain = false;
  while (i < w.length) {
    const c = w[i];
    if (c === "\\") { plain = true; i++; continue; }
    if (c === "'") { i++; continue; }
    const hit = UG_KEYS.find((k) => w.substr(i, k.length).toLowerCase() === k);
    if (!hit) { out += c; started = true; prevVowel = false; plain = false; i++; continue; }
    if (UG_VOW[hit]) {
      out += ((!started || prevVowel) && !plain ? UG_HAMZA : "") + UG_VOW[hit];
      prevVowel = true;
    } else {
      out += UG_CONS[hit];
      prevVowel = false;
    }
    started = true; plain = false; i += hit.length;
  }
  return out;
}

function convertUyghur(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}'\\]+/gu, ugWord);
}

SCHEMES.ugar = {
  group: "Zentralasien", label: "Uigurisch (arabisch)", type: "ugar", rtl: true, noCase: true,
  map: Object.assign({}, UG_CONS, UG_VOW)
};
REGIONS.find((r) => r.name === "Zentralasien").ids.push("ugar");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("ugar");
SCRIPT_OF.ugar = "Arabische Schrift";
/* ---------- Kasachisch (China) in arabischer Schrift (ASCII-Eingabe mit Digraphen) ---------- */
/* Quellen: Library of Congress (Kazakh in Arabic Script, 2012), Wikipedia (Kazakh alphabets). */
const KZ_LET = {
  a: "\u0627", ae: "\u0627", b: "\u0628", v: "\u06C6", g: "\u06AF", gh: "\u0639", d: "\u062F", e: "\u06D5", zh: "\u062C", z: "\u0632",
  iy: "\u064A", k: "\u0643", q: "\u0642", l: "\u0644", m: "\u0645", n: "\u0646", ng: "\u06AD", p: "\u067E",
  r: "\u0631", s: "\u0633", t: "\u062A", w: "\u06CB", u: "\u06C7", ue: "\u06C7", f: "\u0641", x: "\u062E", h: "\u06BE", H: "\u062D",
  ch: "\u0686", sh: "\u0634", y: "\u0649", i: "\u0649", iyw: "\u064A\u06CB", iya: "\u064A\u0627", o: "\u0648", oe: "\u0648"
};
const KZ_ACCENT = { "\u00E4": "ae", "\u00F6": "oe", "\u00FC": "ue", "\u011F": "gh", "\u00F1": "ng", "\u015F": "sh", "\u00E7": "ch" };
const KZ_KEYS = Object.keys(Object.assign({}, KZ_LET, KZ_ACCENT)).sort((a, b) => b.length - a.length);
const KZ_FRONT = new Set(["ae", "oe", "ue", "i"]), KZ_BACKV = new Set(["a", "o", "u", "y"]);
const KZ_BACKC = new Set(["q", "gh"]), KZ_SOFT = new Set(["e", "k", "g"]);
const KZ_MARK = "\u0674";

function kzMatch(w, i) {
  for (const k of KZ_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (k === "H") { if (s === "H") return k; continue; }
    if (k === "h") { if (s === "h") return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function kzWord(w) {
  const toks = [];
  let force = false, suppress = false, i = 0;
  while (i < w.length) {
    const c = w[i];
    if (c === "~") { force = true; i++; continue; }
    if (c === "\\") { if (!toks.length) suppress = true; i++; continue; }
    if (c === "'") { i++; continue; }
    const hit = kzMatch(w, i);
    if (!hit) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k: KZ_ACCENT[hit] || hit });
    i += hit.length;
  }
  const keys = toks.filter((t) => t.k).map((t) => t.k);
  const auto = keys.some((k) => KZ_FRONT.has(k)) && !keys.some((k) => KZ_BACKV.has(k) || KZ_BACKC.has(k) || KZ_SOFT.has(k));
  const mark = force || (auto && !suppress);
  return (mark ? KZ_MARK : "") + toks.map((t) => (t.lit !== undefined ? t.lit : KZ_LET[t.k])).join("");
}

function convertKazakhChina(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}'\\~]+/gu, kzWord);
}

SCHEMES.kkar = {
  group: "Zentralasien", label: "Kasachisch, China (arabisch)", type: "kkar", rtl: true, noCase: true,
  map: Object.assign({}, KZ_LET, Object.fromEntries(Object.entries(KZ_ACCENT).map(([k, v]) => [k, KZ_LET[v]])))
};
REGIONS.find((r) => r.name === "Zentralasien").ids.push("kkar");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("kkar");
SCRIPT_OF.kkar = "Arabische Schrift";
/* ---------- Berber (Tashelhit) in arabischer Schrift ---------- */
/* Quellen: Wikipedia (Berber Arabic alphabet), Saadouni 2019. */
const BW_CONS = {
  b: "\u0628", t: "\u062A", j: "\u062C", x: "\u062E", d: "\u062F", r: "\u0631", z: "\u0632", s: "\u0633", sh: "\u0634",
  gh: "\u063A", f: "\u0641", q: "\u0642", k: "\u0643", g: "\u0763", l: "\u0644", m: "\u0645", n: "\u0646", h: "\u0647",
  w: "\u0648", y: "\u064A", c: "\u0634", "\u0161": "\u0634", "\u017E": "\u0698", "\u1E5B": "\u0631",
  "\u0263": "\u063A", "\u03B3": "\u063A", "\u025B": "\u0639", "\u03B5": "\u0639", "`": "\u0639",
  "\u1E63": "\u0635", "\u1E6D": "\u0637", "\u1E0D": "\u0636", "\u1E25": "\u062D", "\u1E93": "\u069E"
};
const BW_UP = { S: "\u0635", T: "\u0637", D: "\u0636", H: "\u062D", Z: "\u069E", "Z~": "\u0638" };
const BW_VOW = { a: ["\u0627", "", "\u0627"], aa: ["\u0627", "\u0627", "\u0627"], i: ["\u0627\u064A", "\u064A", "\u064A"], u: ["\u0627\u0648", "\u0648", "\u0648"] };
const BW_EXACT = new Set(["s", "t", "d", "h", "z"]);
const BW_KEYS = [...Object.keys(BW_UP), ...Object.keys(BW_CONS), ...Object.keys(BW_VOW)].sort((a, b) => b.length - a.length);

function bwMatch(w, i) {
  for (const k of BW_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (k in BW_UP || BW_EXACT.has(k)) { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function bwWord(w) {
  const toks = [];
  let i = 0;
  while (i < w.length) {
    const c = w[i];
    if (c === "\\" || c === "'") { i++; continue; }
    const k = bwMatch(w, i);
    if (!k) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k });
    i += k.length;
  }
  return toks.map((t, n) => {
    if (t.lit !== undefined) return t.lit;
    const v = BW_VOW[t.k];
    if (v) return n === 0 ? v[0] : n === toks.length - 1 ? v[2] : v[1];
    return BW_UP[t.k] || BW_CONS[t.k];
  }).join("");
}

function convertBerber(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, bwWord);
}

SCHEMES.shi = {
  group: "Afrika", label: "Berber, Tashelhit (arabisch)", type: "shi", rtl: true, noCase: true,
  map: Object.assign({}, BW_CONS, BW_UP, Object.fromEntries(Object.entries(BW_VOW).map(([k, f]) => [k, [...new Set([f[0], f[1] || "\u2205", f[2]])].join(" \u00B7 ")])))
};
REGIONS.find((r) => r.name === "Afrika").ids.push("shi");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("shi");
SCRIPT_OF.shi = "Arabische Schrift";
/* ---------- Kaschmiri in arabischer Schrift (Eingabe nach den Entscheidungen 1.8.0) ---------- */
/* Quellen: Library of Congress (Kashmiri romanization table), r12a (Kashmiri Arabic orthography notes), Wikipedia. */
const KS_CONS = {
  p: "\u067E", b: "\u0628", t: "\u062A", d: "\u062F", k: "\u06A9", g: "\u06AF", j: "\u062C", s: "\u0633", z: "\u0632", sh: "\u0634",
  h: "\u0647", m: "\u0645", n: "\u0646", w: "\u0648", r: "\u0631", l: "\u0644",
  tt: "\u0679", dd: "\u0688", rr: "\u0691", ts: "\u0698", ch: "\u0686",
  ph: "\u067E\u06BE", th: "\u062A\u06BE", tth: "\u0679\u06BE", kh: "\u06A9\u06BE", tsh: "\u0698\u06BE", chh: "\u0686\u06BE",
  q: "\u0642", x: "\u062E", f: "\u0641", gh: "\u063A", "`": "\u0639",
  S: "\u0635", T: "\u0637", D: "\u0636", Z: "\u0638", H: "\u062D", "s~": "\u062B", "z~": "\u0630"
};
const KS_VOW = {
  a: ["\u0627\u064E", "\u064E", "\u064E"], aa: ["\u0622", "\u0627", "\u0627"],
  i: ["\u0627\u0650", "\u0650", "\u0650"], ii: ["\u0627\u06CC\u0656", "\u06CC\u0656", "\u06CC"],
  y: ["\u0625", "\u0655", "\u0655"], yy: ["\u0627\u065F", "\u065F", "\u065F"],
  u: ["\u0627\u064F", "\u064F", "\u064F"], uu: ["\u0627\u0648\u0657", "\u0648\u0657", "\u0648\u0657"],
  e: ["\u0627\u06CC\u065A", "\u06CC\u065A", "\u06D2\u065A"], ee: ["\u0627\u06CC", "\u06CC", "\u06D2"],
  o: ["\u0627\u0648\u065A", "\u0648\u065A", "\u0648\u065A"], oo: ["\u0627\u0648", "\u0648", "\u0648"],
  ae: ["\u0623", "\u0654", "\u0654"], aae: ["\u0672", "\u0672", "\u0672"],
  oe: ["\u0627\u06C4", "\u06C4", "\u06C4"], ooe: ["\u0627\u06C4\u0627", "\u06C4\u0627", "\u06C4\u0627"]
};
const KS_PAL = "\u0620", KS_SEMI = "\u06CC", KS_NASAL_MID = "\u0646\u0652", KS_NASAL_END = "\u06BA";
const KS_CAPS = new Set(["S", "T", "D", "Z", "H"]), KS_LOW = new Set(["s", "t", "d", "z", "h"]);
const KS_KEYS = [...Object.keys(KS_CONS), ...Object.keys(KS_VOW)].sort((a, b) => b.length - a.length);

function ksMatch(w, i) {
  for (const k of KS_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (KS_CAPS.has(k) || KS_LOW.has(k) || k === "s~" || k === "z~") { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function ksWord(w) {
  const toks = [];
  let i = 0;
  const prev = () => toks[toks.length - 1];
  while (i < w.length) {
    const c = w[i];
    if (c === "\\") { toks.push({ sep: true }); i++; continue; }
    if (c === "'") {
      const p = prev();
      if (p && p.k && !KS_VOW[p.k]) toks.push({ pal: true });
      i++; continue;
    }
    if (c === "~") {
      const p = prev();
      if (p && p.k && KS_VOW[p.k]) toks.push({ nasal: true }); else toks.push({ lit: c });
      i++; continue;
    }
    const k = ksMatch(w, i);
    if (!k) { toks.push({ lit: c }); i++; continue; }
    toks.push({ k });
    i += k.length;
  }
  toks.forEach((t, n) => {
    const nx = toks[n + 1];
    if (t.k === "y" && nx && nx.k && KS_VOW[nx.k]) t.semi = true;
  });
  const real = toks.filter((t) => !t.sep);
  return real.map((t, n) => {
    if (t.lit !== undefined) return t.lit;
    if (t.pal) return KS_PAL;
    if (t.nasal) return n === real.length - 1 ? KS_NASAL_END : KS_NASAL_MID;
    if (t.semi) return KS_SEMI;
    const v = KS_VOW[t.k];
    if (v) return n === 0 ? v[0] : n === real.length - 1 ? v[2] : v[1];
    return KS_CONS[t.k];
  }).join("");
}

function convertKashmiri(text) {
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, ksWord);
}

const KS_SHOW = (f) => (/^[\u064B-\u065F\u0670]+$/.test(f) ? "\u25CC" + f : f);
SCHEMES.ks = {
  group: "S\u00FCdasien", label: "Kaschmiri (arabisch)", type: "ks", rtl: true, noCase: true,
  map: Object.assign({}, KS_CONS, {
    "'": KS_PAL, "~": KS_NASAL_MID + " \u00B7 " + KS_NASAL_END
  }, Object.fromEntries(Object.entries(KS_VOW).map(([k, f]) => [k, [...new Set(f.map(KS_SHOW))].join(" \u00B7 ")])))
};
REGIONS.find((r) => r.name === "S\u00FCdasien").ids.push("ks");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("ks");
SCRIPT_OF.ks = "Arabische Schrift";
/* ---------- Swahili Ajami (arabische Schrift, Variante B) ---------- */
/* Quelle: Wikipedia (Swahili Ajami, Rechtschreibung von Yahya Ali Omar, Mombasa 1997). */
const SW_CONS = {
  b: "\u0628", p: "\u067E", t: "\u062A", "t~": "\u0679", T: "\u0637", th: "\u062B", j: "\u062C", ch: "\u0686", kh: "\u062E",
  d: "\u062F", "d~": "\u0688", D: "\u0636", dh: "\u0630", r: "\u0631", z: "\u0632", Z: "\u0638", zh: "\u0698", "`": "\u0639",
  s: "\u0633", S: "\u0635", sh: "\u0634", gh: "\u063A", f: "\u0641", v: "\u06A4", k: "\u0643", g: "\u06A0", q: "\u0642",
  l: "\u0644", m: "\u0645", n: "\u0646", "ng'": "\u0646\u075D", ny: "\u0646\u0652\u064A", w: "\u0648", h: "\u0647", H: "\u062D", y: "\u064A",
  "p'": "\u067E\u0652\u06BE", "t'": "\u062A\u0652\u06BE", "t~'": "\u0679\u06BE", "k'": "\u0643\u06BE", "ch'": "\u0686\u06BE",
  mb: "\u0646\u0652\u0628", nd: "\u0646\u0652\u062F", "nd~": "\u0646\u0652\u0688", ng: "\u0646\u0652\u06A0", nj: "\u0646\u0652\u062C", "m\\b": "\u0645\u0652\u0628"
};
const SW_VOW = { a: "\u064E", e: "\u0656", i: "\u0650", o: "\u0657", u: "\u064F" };
const SW_INIT = { a: "\u0623", e: "\u0625", i: "\u0625", o: "\u0623", u: "\u0623" };
const SW_CARRIER = { a: "\u0623", e: "\u0626", i: "\u0626", o: "\u0624", u: "\u0624" };
const SW_CAPS = new Set(["T", "D", "S", "Z", "H"]), SW_LOW = new Set(["t", "d", "s", "z", "h"]);
const SW_KEYS = [...Object.keys(SW_CONS), ...Object.keys(SW_VOW)].sort((a, b) => b.length - a.length);

function swMatch(w, i) {
  for (const k of SW_KEYS) {
    const s = w.substr(i, k.length);
    if (s.length !== k.length) continue;
    if (SW_CAPS.has(k) || SW_LOW.has(k)) { if (s === k) return k; continue; }
    if (s.toLowerCase() === k) return k;
  }
  return null;
}

function swWord(w, marks) {
  const toks = [];
  let i = 0;
  while (i < w.length) {
    const k = swMatch(w, i);
    if (k) { toks.push({ k }); i += k.length; continue; }
    const c = w[i];
    if (c !== "\\" && c !== "'") toks.push({ lit: c });
    i++;
  }
  let out = "", prev = null;
  toks.forEach((t, n) => {
    if (t.lit !== undefined) { out += t.lit; prev = null; return; }
    const v = SW_VOW[t.k];
    if (!v) { out += SW_CONS[t.k]; prev = null; return; }
    const m = marks ? v : "";
    if (n === 0) out += SW_INIT[t.k] + m;
    else if (prev) out += SW_CARRIER[t.k === "a" ? prev : t.k] + m;
    else out += m;
    prev = t.k;
  });
  return out;
}

function convertSwahili(text, opts) {
  const marks = !!(opts && opts.vowels);
  return String(text).normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\p{L}\p{M}`'\\~]+/gu, (w) => swWord(w, marks));
}

const SW_SHOW = (k) => SW_INIT[k] + SW_VOW[k] + " \u00B7 \u25CC" + SW_VOW[k];
SCHEMES.sw = {
  group: "Afrika", label: "Swahili Ajami (arabisch)", type: "sw", rtl: true, noCase: true, vocalize: true, vowelsDefault: true,
  map: Object.assign({}, SW_CONS, Object.fromEntries(Object.keys(SW_VOW).map((k) => [k, SW_SHOW(k)])))
};
REGIONS.find((r) => r.name === "Afrika").ids.push("sw");
SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.push("sw");
SCRIPT_OF.sw = "Arabische Schrift";
/* ---------- Newa (Prachalit), Nepal Bhasa: Hindi-Konvention, eigene Zeichentabelle ---------- */
/* Block U+11400 bis U+1147F. */
const NEWA_NUKTA = "𑑆";
const nw = (ch) => ch + NEWA_NUKTA;
const NEWA_CONS = {
  k:"𑐎", kh:"𑐏", g:"𑐐", gh:"𑐑", "~N":"𑐒",
  "~Nh":"𑐓", ch:"𑐔", c:"𑐔", chh:"𑐕", Ch:"𑐕",
  j:"𑐖", jh:"𑐗", "~n":"𑐘", "~nh":"𑐙", T:"𑐚",
  Th:"𑐛", D:"𑐜", Dh:"𑐝", N:"𑐞", t:"𑐟",
  th:"𑐠", d:"𑐡", dh:"𑐢", n:"𑐣", nh:"𑐤",
  p:"𑐥", ph:"𑐦", b:"𑐧", bh:"𑐨", m:"𑐩",
  mh:"𑐪", y:"𑐫", r:"𑐬", rh:"𑐭", l:"𑐮",
  lh:"𑐯", v:"𑐰", w:"𑐰", sh:"𑐱", Sh:"𑐲",
  s:"𑐳", h:"𑐴",
  q:nw("𑐎"), K:nw("𑐏"), G:nw("𑐐"), z:nw("𑐖"), f:nw("𑐦"), ".D":nw("𑐜"), ".Dh":nw("𑐝"),
  x:"𑐎𑑂𑐲", GY:"𑐖𑑂𑐘"
};
const NEWA_VOW = {
  a:["𑐀",""], aa:["𑐁","𑐵"], A:["𑐁","𑐵"], i:["𑐂","𑐶"],
  ii:["𑐃","𑐷"], I:["𑐃","𑐷"], ee:["𑐃","𑐷"], u:["𑐄","𑐸"],
  uu:["𑐅","𑐹"], U:["𑐅","𑐹"], oo:["𑐅","𑐹"], Ri:["𑐆","𑐺"],
  RRi:["𑐇","𑐻"], Li:["𑐈","𑐼"], LLi:["𑐉","𑐽"], e:["𑐊","𑐾"],
  ai:["𑐋","𑐿"], o:["𑐌","𑑀"], au:["𑐍","𑑁"]
};

SCHEMES.new = buildIndic({ group:"Südasien", label:"Newa (Nepal Bhasa)", native:true,
  baseCons:NEWA_CONS, vow:NEWA_VOW,
  signs:{ ".N":"𑑃", ".n":"𑑄", M:"𑑄", H:"𑑅" },
  startAlt:{}, punct:{ "|":"𑑋", "||":"𑑌" },
  virama:"𑑂", lo:0x11400, dig:0x11450 });
REGIONS.find((r) => r.name === "Südasien").ids.push("new");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("new");
SCRIPT_OF.new = "Indische Schriften (Brahmi)";
/* ---------- Lepcha (Róng): eigener Konverter mit Endzeichen, Medialen und Verbindungen ---------- */
/* Block U+1C00 bis U+1C4F. */
const LEP_CONS = {
  k:"ᰀ", kl:"ᰁ", kh:"ᰂ", g:"ᰃ", gl:"ᰄ", ng:"ᰅ", c:"ᰆ", ch:"ᰇ", j:"ᰈ", ny:"ᰉ", t:"ᰊ",
  th:"ᰋ", d:"ᰌ", n:"ᰍ", p:"ᰎ", pl:"ᰏ", ph:"ᰐ", f:"ᰑ", fl:"ᰒ", b:"ᰓ", bl:"ᰔ", m:"ᰕ", ml:"ᰖ",
  ts:"ᰗ", tsh:"ᰘ", dz:"ᰙ", z:"ᰙ", y:"ᰚ", r:"ᰛ", l:"ᰜ", h:"ᰝ", hl:"ᰞ", v:"ᰟ", s:"ᰠ", sh:"ᰡ",
  w:"ᰢ", T:"ᱍ", Th:"ᱎ", D:"ᱏ"
};
const LEP_VOW = { a:"", aa:"ᰦ", "á":"ᰦ", i:"ᰧ", o:"ᰨ", oo:"ᰩ", "ó":"ᰩ", u:"ᰪ", uu:"ᰫ", "ú":"ᰫ", e:"ᰬ" };
const LEP_FINAL = { k:"ᰭ", m:"ᰮ", l:"ᰯ", n:"ᰰ", p:"ᰱ", r:"ᰲ", t:"ᰳ" };
const LEP_CLUSTER = new Set(["kl", "gl", "pl", "fl", "bl", "ml", "hl"]);
const LEP_CARRIER = "ᰣ", LEP_MED_Y = "ᰤ", LEP_MED_R = "ᰥ", LEP_NYIN = "ᰴ", LEP_KANG = "ᰵ", LEP_RAN = "ᰶ";
const LEP_CAPS = ["Th", "T", "D"];
const LEP_KEYS = [...Object.keys(LEP_CONS).filter((k) => !LEP_CAPS.includes(k)).map((k) => ["c", k]), ...Object.keys(LEP_VOW).map((k) => ["v", k])]
  .sort((a, b) => b[1].length - a[1].length);

function lepTokens(s) {
  const T = []; let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\") { T.push({ t: "sep" }); i++; continue; }
    if (ch === "^") { T.push({ t: "ran" }); i++; continue; }
    if (ch === "'") { T.push({ t: "q" }); i++; continue; }
    if (ch === "#" && /[0-9]/.test(s[i + 1] || "")) {
      let j = i + 1, o = "";
      while (j < s.length && /[0-9]/.test(s[j])) { o += String.fromCharCode(0x1C40 + +s[j]); j++; }
      T.push({ t: "raw", s: o }); i = j; continue;
    }
    let hit = null;
    for (const k of LEP_CAPS) if (s.startsWith(k, i)) { hit = { t: "c", k }; break; }
    if (!hit) for (const [t, k] of LEP_KEYS) if (s.substr(i, k.length).toLowerCase() === k) { hit = { t, k }; break; }
    if (hit) { T.push(hit); i += hit.k.length; continue; }
    const cp = String.fromCodePoint(s.codePointAt(i));
    T.push({ t: "raw", s: cp }); i += cp.length;
  }
  return T;
}

function convertLepcha(text) {
  const T = lepTokens(String(text).normalize("NFC"));
  let out = "", prev = null, i = 0;
  const isV = (x) => !!x && x.t === "v";
  const isC = (x, k) => !!x && x.t === "c" && x.k === k;
  while (i < T.length) {
    const x = T[i];
    if (x.t === "raw") { out += x.s; prev = null; i++; continue; }
    if (x.t === "sep") { i++; continue; }
    if (x.t === "ran") { out += LEP_RAN; i++; continue; }
    if (x.t === "v") { out += LEP_CARRIER + LEP_VOW[x.k]; prev = { inherent: LEP_VOW[x.k] === "", fin: false }; i++; continue; }
    if (x.t === "q") {
      let j = i + 1, med = "";
      if (isC(T[j], "r")) { med += LEP_MED_R; j++; }
      if (isC(T[j], "y")) { med += LEP_MED_Y; j++; }
      if (isV(T[j])) {
        const v = LEP_VOW[T[j].k];
        out += LEP_CARRIER + med + v; prev = { inherent: v === "", fin: false }; i = j + 1; continue;
      }
      out += LEP_CARRIER; prev = { inherent: true, fin: false }; i++; continue;
    }
    let j = i + 1, med = "";
    if (isC(T[j], "r")) { med += LEP_MED_R; j++; }
    if (isC(T[j], "y")) { med += LEP_MED_Y; j++; }
    if (isV(T[j])) {
      const v = LEP_VOW[T[j].k];
      out += LEP_CONS[x.k] + med + v; prev = { inherent: v === "", fin: false }; i = j + 1; continue;
    }
    if (LEP_CLUSTER.has(x.k)) { T.splice(i, 1, { t: "c", k: x.k[0] }, { t: "c", k: x.k[1] }); continue; }
    if (prev && !prev.fin && (LEP_FINAL[x.k] || x.k === "ng")) {
      out += x.k === "ng" ? (prev.inherent ? LEP_NYIN : LEP_KANG) : LEP_FINAL[x.k];
      prev.fin = true; i++; continue;
    }
    out += LEP_CONS[x.k]; prev = { inherent: true, fin: false }; i++;
  }
  return out;
}

const LEP_MAP = Object.assign({}, LEP_CONS, { "^": LEP_RAN, "'": LEP_CARRIER });
Object.keys(LEP_VOW).forEach((k) => { LEP_MAP[k] = LEP_CARRIER + LEP_VOW[k]; });
SCHEMES.lep = { group: "Südasien", label: "Lepcha (Róng)", type: "lepcha", rtl: false, map: LEP_MAP };
REGIONS.find((r) => r.name === "Südasien").ids.push("lep");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("lep");
SCRIPT_OF.lep = "Indische Schriften (Brahmi)";
/* ---------- Todhri: Eingabe nach dem modernen albanischen Alphabet, 52 Buchstaben (U+105C0 bis U+105F3) ---------- */
/* Ausgabe ausserhalb der Basisebene (codePoint). */
const TODHRI_CP = {
  a: 0x105C0, "as~": 0x105C1, b: 0x105C2, mb: 0x105C3, c: 0x105C4, "c~": 0x105C5, "\u00e7": 0x105C5, d: 0x105C6, nd: 0x105C7,
  dh: 0x105C8, e: 0x105C9, "e~": 0x105CA, "\u00eb": 0x105CA, f: 0x105CB, g: 0x105CC, ng: 0x105CD, gj: 0x105CE, ngj: 0x105CF,
  h: 0x105D0, hj: 0x105D1, i: 0x105D2, j: 0x105D3, k: 0x105D4, l: 0x105D5, ll: 0x105D6, m: 0x105D7, n: 0x105D8, nj: 0x105D9,
  o: 0x105DA, p: 0x105DB, q: 0x105DC, r: 0x105DD, rr: 0x105DE, s: 0x105DF, sh: 0x105E0, sht: 0x105E1, t: 0x105E2, th: 0x105E3,
  u: 0x105E4, v: 0x105E5, x: 0x105E6, nx: 0x105E7, xh: 0x105E8, nxh: 0x105E9, y: 0x105EA, jy: 0x105EB, z: 0x105EC, zh: 0x105ED,
  "\u03b3": 0x105EE, st: 0x105EF, "\u03db": 0x105EF, sk: 0x105F0, "\u03be": 0x105F0, "\u03c7": 0x105F1, ps: 0x105F2, "\u03c8": 0x105F2,
  "\u03c9": 0x105F3
};
const TODHRI_KEYS = Object.keys(TODHRI_CP).sort((a, b) => b.length - a.length);
function convertTodhri(text) {
  const s = String(text).normalize("NFC");
  const low = Array.from(s).map((c) => { const l = c.toLowerCase(); return l.length === c.length ? l : c; }).join("");
  let out = "", i = 0;
  while (i < s.length) {
    if (s[i] === "\\") { i++; continue; }
    const k = TODHRI_KEYS.find((x) => low.startsWith(x, i));
    if (k) { out += String.fromCodePoint(TODHRI_CP[k]); i += k.length; continue; }
    const cp = String.fromCodePoint(s.codePointAt(i));
    out += cp; i += cp.length;
  }
  return out;
}
const TODHRI_MAP = {};
Object.keys(TODHRI_CP).forEach((k) => { TODHRI_MAP[k] = String.fromCodePoint(TODHRI_CP[k]); });
SCHEMES.todr = { group: "Historisches Europa", label: "Todhri (Albanisch)", type: "todhri", rtl: false, map: TODHRI_MAP };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("todr");
SCRIPTGROUPS.find((g) => g.name === "Weitere Schriften").ids.push("todr");
SCRIPT_OF.todr = "Weitere Schriften";
/* ---------- Alttuerkisch (Orkhon): rechts nach links, harte und weiche Reihen, Ligaturen ---------- */
/* Block U+10C00 bis U+10C4F (ausserhalb der Basisebene). */
const OTK_VOW = {
  a: [0x10C00, "h"], ae: [0x10C00, "s"], "\u00e4": [0x10C00, "s"], i: [0x10C03, "s"], ii: [0x10C03, "h"], "\u0131": [0x10C03, "h"],
  o: [0x10C06, "h"], u: [0x10C06, "h"], oe: [0x10C07, "s"], "\u00f6": [0x10C07, "s"], ue: [0x10C07, "s"], "\u00fc": [0x10C07, "s"],
  e: [0x10C05, "s"]
};
const OTK_PAIR = {
  b: [0x10C09, 0x10C0B], d: [0x10C11, 0x10C13], g: [0x10C0D, 0x10C0F], gh: [0x10C0D, 0x10C0F], l: [0x10C1E, 0x10C20],
  n: [0x10C23, 0x10C24], r: [0x10C3A, 0x10C3C], s: [0x10C3D, 0x10C3E], t: [0x10C43, 0x10C45], y: [0x10C16, 0x10C18],
  j: [0x10C16, 0x10C18], k: [0x10C34, 0x10C1A], q: [0x10C34, 0x10C1A]
};
const OTK_SINGLE = {
  ch: 0x10C32, "\u010d": 0x10C32, sh: 0x10C41, "\u0161": 0x10C41, ng: 0x10C2D, "\u014b": 0x10C2D, ny: 0x10C2A,
  z: 0x10C14, m: 0x10C22, p: 0x10C2F
};
const OTK_LIG = {
  ich: [0x10C31, "s"], "i\u010d": [0x10C31, "s"], chi: [0x10C31, "s"], "\u010di": [0x10C31, "s"],
  iiq: [0x10C36, "h"], qii: [0x10C36, "h"], "\u0131q": [0x10C36, "h"], "q\u0131": [0x10C36, "h"],
  nch: [0x10C28, "b"], "n\u010d": [0x10C28, "b"], lt: [0x10C21, "b"], nt: [0x10C26, "b"],
  ash: [0x10C3F, "h"], "a\u0161": [0x10C3F, "h"], ot: [0x10C47, "h"], ut: [0x10C47, "h"], bash: [0x10C48, "h"], "ba\u0161": [0x10C48, "h"],
  oq: [0x10C38, "h"], uq: [0x10C38, "h"], oek: [0x10C1C, "s"], uek: [0x10C1C, "s"], "\u00f6k": [0x10C1C, "s"], "\u00fck": [0x10C1C, "s"]
};
const OTK_KEYS = [...Object.keys(OTK_VOW), ...Object.keys(OTK_PAIR), ...Object.keys(OTK_SINGLE), ...Object.keys(OTK_LIG)]
  .sort((a, b) => b.length - a.length);
const OTK_FIRST_VOWEL = /ae|oe|ue|\u00e4|\u00f6|\u00fc|ii|\u0131|a|o|u|i|e/;
const otkCh = (cp) => String.fromCodePoint(cp);

function otkWord(src) {
  const low = Array.from(src).map((c) => { const l = c.toLowerCase(); return l.length === c.length ? l : c; }).join("");
  const probe = low.replace(/\\/g, "|").replace(/~/g, "_").match(OTK_FIRST_VOWEL);
  const cls = probe && OTK_VOW[probe[0]][1] === "s" ? "s" : "h";
  let out = "", i = 0;
  while (i < src.length) {
    if (src[i] === "\\") { i++; continue; }
    const k = OTK_KEYS.find((x) => {
      if (!low.startsWith(x, i)) return false;
      const l = OTK_LIG[x];
      return !l || l[1] === "b" || l[1] === cls;
    });
    if (!k) { const cp = String.fromCodePoint(src.codePointAt(i)); out += cp; i += cp.length; continue; }
    i += k.length;
    if (OTK_LIG[k]) out += otkCh(OTK_LIG[k][0]);
    else if (OTK_VOW[k]) out += otkCh(OTK_VOW[k][0]);
    else if (OTK_PAIR[k]) {
      const soft = src[i] === "~" || cls === "s";
      if (src[i] === "~") i++;
      out += otkCh(OTK_PAIR[k][soft ? 1 : 0]);
    } else out += otkCh(OTK_SINGLE[k]);
  }
  return out;
}
function convertOldTurkic(text) {
  return String(text).normalize("NFC").replace(/[\p{L}\p{M}\\~]+|[^\p{L}\p{M}\\~]/gu, (m) => (m === " " ? "\u205A" : /^[\p{L}\p{M}\\~]/u.test(m) ? otkWord(m) : m));
}
const OTK_MAP = {};
Object.keys(OTK_VOW).forEach((k) => { OTK_MAP[k] = otkCh(OTK_VOW[k][0]); });
Object.keys(OTK_PAIR).forEach((k) => { OTK_MAP[k] = otkCh(OTK_PAIR[k][0]); });
Object.keys(OTK_SINGLE).forEach((k) => { OTK_MAP[k] = otkCh(OTK_SINGLE[k]); });
Object.keys(OTK_LIG).forEach((k) => { OTK_MAP[k] = otkCh(OTK_LIG[k][0]); });
SCHEMES.otk = { group: "Zentralasien", label: "Altt\u00fcrkisch (Orkhon)", type: "otk", rtl: true, map: OTK_MAP };
REGIONS.find((r) => r.name === "Zentralasien").ids.push("otk");
SCRIPTGROUPS.find((g) => g.name === "Runen und Ogham").ids.push("otk");
SCRIPT_OF.otk = "Runen und Ogham";
/* ---------- Imperial Aramaic (Reichsaramäisch): rechts nach links, Eingabe wie Phönizisch ---------- */
/* Block U+10840 bis U+10855 (ausserhalb der Basisebene). Zahlzeichen und Abschnittszeichen sind nicht umgesetzt. */
const ARMI_ORDER = ["'", "b", "g", "d", "h", "w", "z", "H", "T", "y", "k", "l", "m", "n", "s", "`", "p", "c", "q", "r", "sh", "t"];
const ARMI_MAP = {};
ARMI_ORDER.forEach((k, n) => { ARMI_MAP[k] = String.fromCodePoint(0x10840 + n); });
SCHEMES.armi = { group: "Naher Osten", label: "Imperial Aramaic (Reichsaramäisch)", type: "cmap", rtl: true, fold: true, map: ARMI_MAP,
  ckeys: Object.keys(ARMI_MAP).sort(byLen) };
REGIONS.find((r) => r.name === "Naher Osten").ids.push("armi");
SCRIPTGROUPS.find((g) => g.name === "Hebräisch, Syrisch und Verwandte").ids.push("armi");
SCRIPT_OF.armi = "Hebräisch, Syrisch und Verwandte";
/* ---------- Kyprische Silbenschrift: rechts nach links, Silben wie bei Linear B ---------- */
/* Block U+10800 bis U+1083F, 55 Zeichen (ausserhalb der Basisebene). Nur die Silben der Tabelle, keine Aliase. */
const CYP_VOWELS = ["a", "e", "i", "o", "u"];
const CYP_ROWS = { k: 0x1080A, l: 0x1080F, m: 0x10814, n: 0x10819, p: 0x1081E, r: 0x10823, s: 0x10828, t: 0x1082D };
const CYP_MAP = {};
CYP_VOWELS.forEach((v, n) => { CYP_MAP[v] = String.fromCodePoint(0x10800 + n); });
CYP_MAP.ja = String.fromCodePoint(0x10805);
CYP_MAP.jo = String.fromCodePoint(0x10808);
for (const c in CYP_ROWS) CYP_VOWELS.forEach((v, n) => { CYP_MAP[c + v] = String.fromCodePoint(CYP_ROWS[c] + n); });
["a", "e", "i", "o"].forEach((v, n) => { CYP_MAP["w" + v] = String.fromCodePoint(0x10832 + n); });
CYP_MAP.xa = String.fromCodePoint(0x10837);
CYP_MAP.xe = String.fromCodePoint(0x10838);
CYP_MAP.za = String.fromCodePoint(0x1083C);
CYP_MAP.zo = String.fromCodePoint(0x1083F);
const CYP_KEYS = Object.keys(CYP_MAP).sort(byLen);
function convertCypriot(text) {
  const t = String(text).normalize("NFC").toLowerCase();
  let out = "", i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "-" || c === "\\") { i++; continue; }
    const k = CYP_KEYS.find((x) => t.startsWith(x, i));
    if (k) { out += CYP_MAP[k]; i += k.length; continue; }
    const ch = String.fromCodePoint(t.codePointAt(i));
    out += ch; i += ch.length;
  }
  return out;
}
SCHEMES.cprt = { group: "Historisches Europa", label: "Kyprische Silbenschrift", type: "cprt", rtl: true, noCase: true, map: CYP_MAP };
REGIONS.find((r) => r.name === "Historisches Europa").ids.push("cprt");
SCRIPTGROUPS.find((g) => g.name === "Antike und frühe Alphabete").ids.push("cprt");
SCRIPT_OF.cprt = "Antike und frühe Alphabete";
/* ---------- Arvanitisch (aat): griechische Schrift, Eingabe nach der albanischen Rechtschreibung (Entscheidungen A1 bis A35 in docs/urs/arvanitisch/arvanitisch.md) ---------- */
/* Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes (A32). b und d sind lateinische Buchstaben (U+0062, U+0042, U+0064, U+0044), nicht griechisch. */
const AAT_MAP = {
  a: '\u03b1', b: 'b', c: '\u03c4\u03c3', '\u00e7': '\u03c4\u03c3\u0308', d: 'd', dh: '\u03b4',
  e: '\u03b5', '\u00eb': '\u03b5\u0330', "e'": '\u03b5\u0330', f: '\u03c6',
  g: '\u03b3', gj: '\u03b3\u0307', h: '\u03c7', hj: '\u03c7\u0307', i: '\u03b9', j: '\u03f3',
  k: '\u03ba', l: '\u03bb', ll: '\u03bb\u03bb', lj: '\u03bb\u0307', m: '\u03bc', n: '\u03bd', nj: '\u03bd\u0307',
  o: '\u03bf', p: '\u03c0', q: '\u03ba\u0307', r: '\u03c1', rr: '\u03c1\u0307',
  s: '\u03c3', sh: '\u03c3\u0308', t: '\u03c4', th: '\u03b8', u: '\u0223', v: '\u03b2',
  x: 'd\u03c3', xh: 'd\u03c3\u0308', y: '\u03c5', z: '\u03b6', zh: '\u03b6\u0307'
};
SCHEMES.aat = { group: '', label: 'Arvanitisch', type: 'arvanitic', map: AAT_MAP };
REGIONS.find((r) => r.name === 'Balkan und S\u00fcdeuropa').ids.push('aat');
SCHEMES.aat.group = 'Balkan und S\u00fcdeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('aat');
SCRIPT_OF.aat = 'Griechisch';
/* ---------- Ewenkisch (evn) und Ewenisch (eve): w ergibt \u0432, wie v (L19 in docs/urs-1.8.2/makron-evn-eve.md, #70) ---------- */
Object.assign(SCHEMES.evn.map, { w: '\u0432' });
Object.assign(SCHEMES.eve.map, { w: '\u0432' });
/* ---------- Chantisch (kca): w ergibt in, wie v (K11 in docs/urs-1.8.2/chantisch-kasym.md, #86) ---------- */
Object.assign(SCHEMES.kca.map, { w: '\u0432' });
/* ---------- Pontisch (pnt): griechische Schrift mit Hacek (Entscheidungen P1 bis P9 in docs/urs/pontisch/pontisch.md) ---------- */
/* Eingabe wie Neugriechisch (el) mit den Abweichungen P2, P4, P5. Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes. */
const PNT_EXTRA = {
  sh: '\u03c7\u030c', tzh: '\u03c4\u03b6\u030c', tsh: '\u03c4\u03c3\u030c',
  ia: '\u03b9\u03b1', io: '\u03b9\u03bf',
  u: '\u03c5', "u'": '\u03cd'
};
SCHEMES.pnt = { group: '', label: 'Pontisch', type: 'pontic', map: Object.assign({}, SCHEMES.el.map, PNT_EXTRA) };
REGIONS.find((r) => r.name === 'Balkan und S\u00fcdeuropa').ids.push('pnt');
SCHEMES.pnt.group = 'Balkan und S\u00fcdeuropa';
SCRIPTGROUPS.find((g) => g.name === 'Griechisch').ids.push('pnt');
SCRIPT_OF.pnt = 'Griechisch';
/* ---------- Thai (Paiboon): Woerterbuch laden und nachschlagen (docs/urs/thai/thai.md E46 bis E54, E60, E65, E66, W2 bis W5, W8, W9) ---------- */
/* Datei thai-paiboon-dict.json: Format 1, Spalten schluessel, thai, haeufigkeit, variante, klassen. Nur ASCII, Zeichen als Codepoints. */
const THAI_DICT_URL = "thai-paiboon-dict.json";
let THAI_DICT = null, THAI_DICT_STATE = "none";
const TD_WAIT = [];
const TD_BASES = ["ng", "ch", "bp", "dt", "g", "k", "j", "s", "y", "d", "t", "n", "b", "p", "f", "m", "r", "l", "w", "h"];
const TD_HIGH = new Set(["ng", "ch", "k", "s", "y", "t", "n", "p", "f", "m", "r", "l", "w", "h"]);
const TD_UML = { "\u00E4": "ae", "\u00F6": "er", "\u00FC": "eu" };
const TD_TONE = { "`": "2", "^": "3", "'": "4", "~": "5" };
const TD_LONG = [[/iiao/g, "iao"], [/uuai/g, "uai"], [/eeuai/g, "euai"], [/eeri/g, "eri"], [/aaeo/g, "aeo"], [/oori/g, "ori"]];
const TD_WORD = /[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#](?:\\\+|[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC#\\\-1-5`^'~])*(?:=[0-9]+)?/g;

function tdNotify(ok) {
  for (const fn of TD_WAIT.splice(0)) { try { fn(ok); } catch (e) {} }
}
/* Ruft fn(ok) auf, sobald das Laden beendet ist (sofort, wenn es schon beendet ist). */
function thaiDictWhenDone(fn) {
  if (THAI_DICT_STATE === "ready") fn(true);
  else if (THAI_DICT_STATE === "failed") fn(false);
  else TD_WAIT.push(fn);
}
/* Laden beim ersten Gebrauch (E52); ohne Seite oder fetch (Node) geschieht nichts. */
function thaiDictEnsure() {
  if (THAI_DICT_STATE !== "none") return;
  if (typeof fetch !== "function" || typeof location === "undefined") return;
  THAI_DICT_STATE = "loading";
  fetch(THAI_DICT_URL)
    .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then((d) => { if (!thaiDictSet(d)) throw new Error("Format"); })
    .catch(() => { THAI_DICT_STATE = "failed"; tdNotify(false); });
}
function tdFold(s) {
  let r = s;
  for (const [re, to] of TD_LONG) r = r.replace(re, to);
  return r;
}
function thaiDictSet(data) {
  if (!data || data.format !== 1 || !Array.isArray(data.eintraege)) return false;
  const map = new Map();
  for (const e of data.eintraege) {
    if (!Array.isArray(e) || typeof e[0] !== "string" || typeof e[1] !== "string") continue;
    const k = tdFold(e[0].replace(/[-0-9]/g, ""));
    const l = map.get(k);
    if (l) l.push(e); else map.set(k, [e]);
  }
  THAI_DICT = map; THAI_DICT_STATE = "ready";
  tdNotify(true);
  return true;
}
function thaiDictReset() { THAI_DICT = null; THAI_DICT_STATE = "none"; TD_WAIT.length = 0; }

/* Eingabewort: Bindestrich und Rueckstrich ohne Bedeutung (E51), Akzente und Umlaute wie E9, E10, E19; # sucht nicht (W3) */
function tdNormalize(word) {
  let u = "";
  const ups = [];
  const push = (s, up) => { for (let i = 0; i < s.length; i++) { u += s[i]; ups.push(i === 0 && up); } };
  for (let i = 0; i < word.length; i++) {
    const c = word[i], low = c.toLowerCase(), nx = (word[i + 1] || "").toLowerCase();
    if (c === "-" || c === "\\") continue;
    if (c === "#") return null;
    if (TD_UML[low]) {
      if (nx === low) { push(TD_UML[low][0] + TD_UML[low], false); i++; } else push(TD_UML[low], false);
      continue;
    }
    if (c === "O") { if (word[i + 1] === "O") { push("oor", false); i++; } else push("or", false); continue; }
    if (TD_TONE[c]) { if (!/[a-z]$/.test(u)) return null; push(TD_TONE[c], false); continue; }
    if (c >= "1" && c <= "5") { if (!u) return null; push(c, false); continue; }
    if (!/^[A-Za-z]$/.test(c)) return null;
    if (low === "o" && nx === "o" && (word[i + 2] || "").toLowerCase() === "e") { push("eer", c !== low); i += 2; continue; }
    if (low === "o" && nx === "e") { push("er", c !== low); i++; continue; }
    push(low, c !== low);
  }
  return /[a-z]/.test(u) ? { u, ups } : null;
}
function tdBase(L) {
  for (const b of TD_BASES) if (L.startsWith(b)) return b;
  return null;
}
/* Schreibweisen einer Silbe: Diphthonge mit Glide gelten kurz und lang gleich (E3, E40) */
function tdAlts(L) {
  let m = /^([^aeiou]*)(iao|uai|euai|eri|aeo|ori)$/.exec(L);
  if (m) return [L, m[1] + m[2][0] + m[2]];
  m = /^([^aeiou]*)(iiao|uuai|eeuai|eeri|aaeo|oori)$/.exec(L);
  if (m) return [L, m[1] + m[2].slice(1)];
  return [L];
}
/* Passt ein Eintrag? Tonziffer nur, wenn angegeben (E50); Grossbuchstabe nur mit hoher Klasse (E6, E7, E54) */
function tdMatch(e, n) {
  const syl = e[0].split("-"), cls = e[4] || "";
  let pos = 0;
  for (let i = 0; i < syl.length; i++) {
    const L = syl[i].slice(0, -1), d = syl[i].slice(-1);
    let alt = null;
    for (const a of tdAlts(L)) if (n.u.startsWith(a, pos)) { alt = a; break; }
    if (alt === null) return false;
    if (n.ups[pos]) {
      const b = tdBase(L);
      if (b && TD_HIGH.has(b) && (cls.length !== syl.length || cls[i] !== "h")) return false;
    }
    pos += alt.length;
    if (pos < n.u.length && n.u[pos] >= "0" && n.u[pos] <= "9") {
      if (n.u[pos] !== d) return false;
      pos++;
    }
  }
  return pos === n.u.length;
}
/* Rangfolge E46, E48, E53: Hauptwort vor Variante, danach Haeufigkeit; den Gleichstand loesen tdPick und tdOrder */
function tdSort(hits) {
  const list = hits.slice();
  const fq = (e) => (e[2] > 0 ? e[2] : 0);
  const best = (l) => l.reduce((m, e) => Math.max(m, fq(e)), 0);
  const main = list.filter((e) => !e[3]), alt = list.filter((e) => e[3]);
  const altFirst = main.length > 0 && alt.length > 0 && best(main) === 0 && best(alt) > 0;
  const rank = (e) => [altFirst ? 0 : (e[3] ? 1 : 0), -fq(e), e[3] ? 1 : 0];
  const cmp = (a, b) => {
    const x = rank(a), y = rank(b);
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  };
  list.sort(cmp);
  return { list, cmp };
}
/* Erster Treffer ohne Wahl: bei Gleichstand der Treffer gleich der Regelausgabe, danach die Thai-Schreibung (E46) */
function tdPick(hits, word) {
  if (hits.length === 1) return hits[0][1];
  const s = tdSort(hits), first = s.list[0];
  const tied = s.list.filter((e) => s.cmp(e, first) === 0);
  if (tied.length === 1) return tied[0][1];
  const rule = convertPaiboon(word);
  const same = tied.find((e) => e[1] === rule);
  if (same) return same[1];
  return tied.reduce((m, e) => (e[1] < m[1] ? e : m))[1];
}
/* Alle Treffer in der Reihenfolge von tdPick (E65): je Gleichstandsgruppe zuerst die Regelausgabe, danach die Thai-Schreibung */
function tdOrder(hits, word) {
  if (hits.length < 2) return hits.slice();
  const s = tdSort(hits), rule = convertPaiboon(word);
  const tie = (e) => (e[1] === rule ? 0 : 1);
  const out = [];
  let i = 0;
  while (i < s.list.length) {
    let j = i + 1;
    while (j < s.list.length && s.cmp(s.list[j], s.list[i]) === 0) j++;
    const grp = s.list.slice(i, j);
    grp.sort((a, b) => (tie(a) - tie(b)) || (a[1] < b[1] ? -1 : (a[1] > b[1] ? 1 : 0)));
    for (const e of grp) out.push(e);
    i = j;
  }
  return out;
}
/* Treffer eines Eingabeworts samt normalisiertem Wort; null ohne Datei, ohne lesbares Wort und ohne Treffer */
function tdHits(word) {
  if (!THAI_DICT) return null;
  const n = tdNormalize(word);
  if (!n) return null;
  const list = THAI_DICT.get(tdFold(n.u.replace(/[0-9]/g, "")));
  if (!list) return null;
  const hits = list.filter((e) => tdMatch(e, n));
  return hits.length ? { n, hits } : null;
}
/* Schluessel des Wortes im Fenster (E65, E66): normalisiertes Eingabewort mit Tonziffern; Grossbuchstaben am Silbenanfang bleiben gross */
function tdKey(n) {
  let k = "";
  for (let i = 0; i < n.u.length; i++) k += n.ups[i] ? n.u[i].toUpperCase() : n.u[i];
  return k;
}
/* Marke der Wahl (E66): hinter dem Wort = und eine Zahl; liefert das Wort ohne Marke und die Zahl (0 ohne Marke) */
function tdSplit(word) {
  const m = /^(.*)=([0-9]+)$/.exec(word);
  return m ? { word: m[1], num: Number(m[2]) } : { word, num: 0 };
}
/* Thai-Schreibungen in der Reihenfolge von tdOrder, jede einmal (E65) */
function tdItems(hits, word) {
  const seen = new Set(), items = [];
  for (const e of tdOrder(hits, word)) {
    if (seen.has(e[1])) continue;
    seen.add(e[1]);
    items.push({ thai: e[1], variante: !!e[3] });
  }
  return items;
}
/* Nachschlagen; die Marke waehlt den Platz in der Liste von thaiDictChoices (E66); Zahl 0 und eine Zahl hinter der Liste gelten nicht */
function thaiDictLookup(word) {
  const sp = tdSplit(word), r = tdHits(sp.word);
  if (!r) return null;
  if (sp.num >= 1) {
    const items = tdItems(r.hits, sp.word);
    if (sp.num <= items.length) return items[sp.num - 1].thai;
  }
  return tdPick(r.hits, sp.word);
}
/* Auswahlfenster (E65, E66): Schluessel, Platz der Marke (0 ohne Marke) und Treffer in der Rangfolge, jede Thai-Schreibung einmal; null ohne Treffer */
function thaiDictChoices(word) {
  const sp = tdSplit(word), r = tdHits(sp.word);
  if (!r) return null;
  return { key: tdKey(r.n), num: sp.num, items: tdItems(r.hits, sp.word) };
}
/* Wort samt Marke, an dessen Ende pos steht (E65, E60, E66); sonst null */
function thaiDictWordAt(text, pos) {
  const s = String(text == null ? "" : text);
  const re = new RegExp(TD_WORD.source, "g");
  let m;
  while ((m = re.exec(s)) !== null) {
    if (m.index + m[0].length === pos) return m[0];
    if (m.index >= pos) break;
  }
  return null;
}
/* Konverter: Woerter einzeln nachschlagen (E60), die Marke wird nie ausgegeben (E66), alles andere und ohne Treffer die Silbenregeln (W5, E52) */
function convertPaiboonDict(text, opts) {
  const s = String(text == null ? "" : text);
  if (!THAI_DICT) return convertPaiboon(s.replace(new RegExp(TD_WORD.source, "g"), (w) => tdSplit(w).word));
  const re = new RegExp(TD_WORD.source, "g");
  let out = "", last = 0, m;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out += convertPaiboon(s.slice(last, m.index));
    const hit = thaiDictLookup(m[0]);
    out += hit !== null ? hit : convertPaiboon(tdSplit(m[0]).word);
    last = m.index + m[0].length;
  }
  if (last < s.length) out += convertPaiboon(s.slice(last));
  return out;
}
/* ---------- Thai (Paiboon): Silbenregeln (docs/urs/thai/thai.md E1 bis E45, E49, E63 und E64, thai-zeichenliste.md) ---------- */
/* Anlaute: lc = Kleinbuchstabe, uc = Grossbuchstabe (hohe Klasse, E6); # schaltet im Kreis weiter (E23). */
const TP_INIT = {
  g: { lc: ["\u0e01"] }, k: { lc: ["\u0e04", "\u0e02", "\u0e06", "\u0e05", "\u0e03"], uc: ["\u0e02", "\u0e03"] },
  ng: { lc: ["\u0e07"], uc: ["\u0e2b\u0e07"] }, j: { lc: ["\u0e08"] },
  ch: { lc: ["\u0e0a", "\u0e09", "\u0e0c"], uc: ["\u0e09"] }, s: { lc: ["\u0e2a", "\u0e28", "\u0e29", "\u0e0b"], uc: ["\u0e2a", "\u0e28", "\u0e29"] },
  y: { lc: ["\u0e22", "\u0e0d", "\u0e2d\u0e22"], uc: ["\u0e2b\u0e22", "\u0e2b\u0e0d"] }, d: { lc: ["\u0e14", "\u0e0e"] }, dt: { lc: ["\u0e15", "\u0e0f"] },
  t: { lc: ["\u0e17", "\u0e16", "\u0e18", "\u0e11", "\u0e10", "\u0e12"], uc: ["\u0e16", "\u0e10"] }, n: { lc: ["\u0e19", "\u0e13"], uc: ["\u0e2b\u0e19"] },
  b: { lc: ["\u0e1a"] }, bp: { lc: ["\u0e1b"] }, p: { lc: ["\u0e1e", "\u0e1c", "\u0e20"], uc: ["\u0e1c"] },
  f: { lc: ["\u0e1f", "\u0e1d"], uc: ["\u0e1d"] }, m: { lc: ["\u0e21"], uc: ["\u0e2b\u0e21"] }, r: { lc: ["\u0e23"], uc: ["\u0e2b\u0e23"] },
  l: { lc: ["\u0e25", "\u0e2c"], uc: ["\u0e2b\u0e25"] }, w: { lc: ["\u0e27"], uc: ["\u0e2b\u0e27"] }, h: { lc: ["\u0e2b", "\u0e2e"], uc: ["\u0e2b"] }
};
const TP_INIT_KEYS = Object.keys(TP_INIT).sort((a, b) => b.length - a.length);
/* Cluster (E32): Anlaut und r, l oder w; # wirkt nicht, ausser bei s#r und s##r (E64) */
const TP_CLUSTER = { gr: "\u0e01\u0e23", gl: "\u0e01\u0e25", gw: "\u0e01\u0e27", kr: "\u0e04\u0e23", kl: "\u0e04\u0e25", kw: "\u0e04\u0e27", bpr: "\u0e1b\u0e23", bpl: "\u0e1b\u0e25", dtr: "\u0e15\u0e23", pr: "\u0e1e\u0e23", pl: "\u0e1e\u0e25", fr: "\u0e1f\u0e23", fl: "\u0e1f\u0e25", br: "\u0e1a\u0e23", bl: "\u0e1a\u0e25", dr: "\u0e14\u0e23", tr: "\u0e17\u0e23", sr: "\u0e2a\u0e23" };
const TP_CLUSTER_UC = { kr: "\u0e02\u0e23", kl: "\u0e02\u0e25", kw: "\u0e02\u0e27", pl: "\u0e1c\u0e25" };
const TP_CLASS_MID = "\u0e01\u0e08\u0e14\u0e15\u0e1a\u0e1b\u0e2d\u0e0e\u0e0f", TP_CLASS_HIGH = "\u0e02\u0e03\u0e09\u0e16\u0e10\u0e1c\u0e1d\u0e28\u0e29\u0e2a\u0e2b";
/* Tonwechsel (E28, E31): erster schreibbarer Kandidat */
const TP_ALT = { k: ["\u0e02", "\u0e03"], t: ["\u0e16", "\u0e10"], ch: ["\u0e09"], p: ["\u0e1c"], f: ["\u0e1d"], ng: ["\u0e2b\u0e07"], y: ["\u0e2b\u0e22"], n: ["\u0e2b\u0e19"], m: ["\u0e2b\u0e21"], r: ["\u0e2b\u0e23"], l: ["\u0e2b\u0e25"], w: ["\u0e2b\u0e27"] };
const TP_ALT_CLUSTER = { kr: "\u0e02\u0e23", kl: "\u0e02\u0e25", kw: "\u0e02\u0e27", pl: "\u0e1c\u0e25" };
/* Auslaute (E5, E16): v = Varianten, live = klingend */
const TP_FINAL = {
  ng: { v: ["\u0e07"], live: true }, ch: { v: ["\u0e0a", "\u0e09", "\u0e0c"] }, k: { v: ["\u0e01", "\u0e04", "\u0e02", "\u0e06"] },
  t: { v: ["\u0e14", "\u0e15", "\u0e17", "\u0e10", "\u0e18", "\u0e16", "\u0e0f", "\u0e12", "\u0e0e", "\u0e11"] }, p: { v: ["\u0e1a", "\u0e1b", "\u0e1e", "\u0e20"] },
  n: { v: ["\u0e19", "\u0e23", "\u0e0d", "\u0e13", "\u0e25", "\u0e2c"], live: true }, m: { v: ["\u0e21"], live: true }, j: { v: ["\u0e08"] },
  l: { v: ["\u0e25", "\u0e2c"], live: true }, f: { v: ["\u0e1f"] }, s: { v: ["\u0e2a", "\u0e0b", "\u0e28", "\u0e29"] }
};
const TP_FINAL_RE = /^(ng|ch|k|t|p|n|m|j|l|f|s)(#*)$/;
/* Vokale: o = offene Silbe, c = geschlossene Silbe, je [vorn, Zeichen ueber/unter dem Anlaut, hinten]; s = kurz, g = Gleitlaut (lebend), h = Umschalter # */
const TP_VOWELS = [
  { k: ["a"], s: 1, o: ["", "", "\u0e30"], c: ["", "\u0e31", ""], h: { ro: 1 } },
  { k: ["aa"], o: ["", "", "\u0e32"], c: ["", "", "\u0e32"] },
  { k: ["i"], s: 1, o: ["", "\u0e34", ""], c: ["", "\u0e34", ""] },
  { k: ["ii"], o: ["", "\u0e35", ""], c: ["", "\u0e35", ""] },
  { k: ["eu", "\u00fc"], s: 1, o: ["", "\u0e36", ""], c: ["", "\u0e36", ""] },
  { k: ["eeu", "\u00fc\u00fc"], o: ["", "\u0e37", "\u0e2d"], c: ["", "\u0e37", ""] },
  { k: ["u"], s: 1, o: ["", "\u0e38", ""], c: ["", "\u0e38", ""] },
  { k: ["uu"], o: ["", "\u0e39", ""], c: ["", "\u0e39", ""] },
  { k: ["e"], s: 1, o: ["\u0e40", "", "\u0e30"], c: ["\u0e40", "\u0e47", ""], h: { keep: 1 } },
  { k: ["ee"], o: ["\u0e40", "", ""], c: ["\u0e40", "", ""] },
  { k: ["ae", "\u00e4"], s: 1, o: ["\u0e41", "", "\u0e30"], c: ["\u0e41", "\u0e47", ""], h: { keep: 1 } },
  { k: ["aae", "\u00e4\u00e4"], o: ["\u0e41", "", ""], c: ["\u0e41", "", ""] },
  { k: ["o"], s: 1, o: ["\u0e42", "", "\u0e30"], c: ["", "", ""] },
  { k: ["oo"], o: ["\u0e42", "", ""], c: ["\u0e42", "", ""] },
  { k: ["or", "O"], s: 1, o: ["\u0e40", "", "\u0e32\u0e30"], c: ["", "", "\u0e2d"], h: { c: ["", "\u0e47", "\u0e2d"], closedOnly: 1 } },
  { k: ["oor", "OO"], o: ["", "", "\u0e2d"], c: ["", "", "\u0e2d"] },
  { k: ["er", "oe", "\u00f6"], s: 1, o: ["\u0e40", "", "\u0e2d\u0e30"], c: ["\u0e40", "\u0e34", ""] },
  { k: ["eer", "ooe", "\u00f6\u00f6"], o: ["\u0e40", "", "\u0e2d"], c: ["\u0e40", "\u0e34", ""] },
  { k: ["ia"], s: 1, o: ["\u0e40", "\u0e35", "\u0e22\u0e30"], c: ["\u0e40", "\u0e35", "\u0e22"] },
  { k: ["iia"], o: ["\u0e40", "\u0e35", "\u0e22"], c: ["\u0e40", "\u0e35", "\u0e22"] },
  { k: ["eua"], s: 1, o: ["\u0e40", "\u0e37", "\u0e2d\u0e30"], c: ["\u0e40", "\u0e37", "\u0e2d"] },
  { k: ["eeua"], o: ["\u0e40", "\u0e37", "\u0e2d"], c: ["\u0e40", "\u0e37", "\u0e2d"] },
  { k: ["ua"], s: 1, o: ["", "\u0e31", "\u0e27\u0e30"], c: ["", "", "\u0e27"] },
  { k: ["uua"], o: ["", "\u0e31", "\u0e27"], c: ["", "", "\u0e27"] },
  { k: ["am"], g: 1, o: ["", "", "\u0e33"], h: { fin: "\u0e21", c: ["", "\u0e31", ""], s: 1 } },
  { k: ["ai"], g: 1, o: ["\u0e44", "", ""], h: { o: ["\u0e43", "", ""] } },
  { k: ["ao"], g: 1, o: ["\u0e40", "", "\u0e32"] },
  { k: ["ay"], g: 1, o: ["", "\u0e31", "\u0e22"] },
  { k: ["aai"], g: 1, o: ["", "", "\u0e32\u0e22"] }, { k: ["aao"], g: 1, o: ["", "", "\u0e32\u0e27"] },
  { k: ["iu"], g: 1, o: ["", "\u0e34", "\u0e27"] }, { k: ["eui", "\u00fci"], g: 1, o: ["", "\u0e36", "\u0e22"] },
  { k: ["ui"], g: 1, o: ["", "\u0e38", "\u0e22"] }, { k: ["uui"], g: 1, o: ["", "\u0e39", "\u0e22"] },
  { k: ["eo"], g: 1, o: ["\u0e40", "\u0e47", "\u0e27"] }, { k: ["eeo"], g: 1, o: ["\u0e40", "", "\u0e27"] },
  { k: ["aeo", "aaeo", "\u00e4o", "\u00e4\u00e4o"], g: 1, o: ["\u0e41", "", "\u0e27"] },
  { k: ["ooi"], g: 1, o: ["\u0e42", "", "\u0e22"] },
  { k: ["ori", "oori", "Oi", "OOi"], g: 1, o: ["", "", "\u0e2d\u0e22"], h: { o: ["", "\u0e47", "\u0e2d\u0e22"] } },
  { k: ["eri", "eeri", "oei", "ooei", "\u00f6i", "\u00f6\u00f6i"], g: 1, o: ["\u0e40", "", "\u0e22"] },
  { k: ["iao", "iiao"], g: 1, o: ["\u0e40", "\u0e35", "\u0e22\u0e27"] }, { k: ["euai", "eeuai"], g: 1, o: ["\u0e40", "\u0e37", "\u0e2d\u0e22"] },
  { k: ["uai", "uuai"], g: 1, o: ["", "", "\u0e27\u0e22"] }
];
const TP_VKEYS = [];
TP_VOWELS.forEach((v) => v.k.forEach((k) => TP_VKEYS.push({ k, v })));
TP_VKEYS.sort((a, b) => b.k.length - a.k.length);
/* Ton (E10, E36, E37): Ton ohne Zeichen je Klasse und Silbentyp, Tonzeichen mai ek, tho, tri, chattawa */
const TP_TONE_KEY = { 1: "mid", 2: "low", 3: "fall", 4: "high", 5: "rise", "`": "low", "^": "fall", "'": "high", "~": "rise" };
const TP_PLAIN = { high: { live: "rise", ds: "low", dl: "low" }, mid: { live: "mid", ds: "low", dl: "low" }, low: { live: "mid", ds: "high", dl: "fall" } };
const TP_MARKS = { high: { "\u0e48": "low", "\u0e49": "fall" }, mid: { "\u0e48": "low", "\u0e49": "fall", "\u0e4a": "high", "\u0e4b": "rise" }, low: { "\u0e48": "fall", "\u0e49": "high" } };
const TP_ZWSP = "\u200b";
const TP_LETTER = /[A-Za-z#\u00e4\u00f6\u00fc\u00c4\u00d6\u00dc]/;

function tpClassOf(init) { const c = init[0]; return TP_CLASS_HIGH.includes(c) ? "high" : TP_CLASS_MID.includes(c) ? "mid" : "low"; }
function tpToneMark(cls, type, want) {
  if (TP_PLAIN[cls][type] === want) return "";
  for (const m of Object.keys(TP_MARKS[cls])) if (TP_MARKS[cls][m] === want) return m;
  return null;
}
function tpNormalize(s) { let r = ""; for (const c of s) r += c === "O" ? "O" : c.toLowerCase(); return r; }
/* Anlaut lesen: Liste moeglicher Anlaute, laengster Cluster zuerst */
function tpInitials(chunk) {
  const low = chunk.toLowerCase(), up = chunk[0] !== low[0], list = [];
  for (const base of TP_INIT_KEYS) {
    if (!low.startsWith(base)) continue;
    const nx = low[base.length];
    if (nx && "rlw".includes(nx) && TP_CLUSTER[base + nx]) {
      const ck = base + nx, str = up && TP_CLUSTER_UC[ck] ? TP_CLUSTER_UC[ck] : TP_CLUSTER[ck];
      list.push({ str, rest: tpNormalize(chunk.slice(ck.length)), cluster: ck, first: base, plain: !up });
    }
    let n = base.length, cnt = 0;
    while (chunk[n] === "#") { n++; cnt++; }
    if (base === "s" && cnt > 0 && cnt < 3 && low[n] === "r") {
      const s0 = up ? TP_INIT.s.uc : TP_INIT.s.lc;
      list.push({ str: s0[cnt % s0.length] + "\u0e23", rest: tpNormalize(chunk.slice(n + 1)), cluster: "sr#", first: "s", plain: false });
    }
    const t = TP_INIT[base], useUp = up && t.uc, vs = useUp ? t.uc : t.lc;
    list.push({ str: vs[cnt % vs.length], rest: tpNormalize(chunk.slice(n)), base, plain: !useUp && cnt === 0, cnt, first: base });
  }
  list.push({ str: "\u0e2d", rest: tpNormalize(chunk), vowelStart: true });
  return list;
}
function tpFinal(rest) {
  if (rest === "") return { str: "", live: null, key: "" };
  const m = TP_FINAL_RE.exec(rest);
  if (!m) return null;
  const f = TP_FINAL[m[1]], cnt = m[2].length;
  return { str: f.v[cnt % f.v.length], live: !!f.live, key: m[1], cnt };
}
function tpSyllable(chunk, toneChar) {
  const want = toneChar ? TP_TONE_KEY[toneChar] : null;
  for (const ini of tpInitials(chunk)) {
    if ((ini.base === "r" || ini.base === "l") && ini.cnt === 0 && (ini.rest === "eu#" || ini.rest === "eeu#")) {
      const a = ini.base === "r" ? "\u0e24" : "\u0e26";
      return ini.rest === "eeu#" ? a + "\u0e45" : a;
    }
    for (const { k, v } of TP_VKEYS) {
      if (!ini.rest.startsWith(k)) continue;
      let r2 = ini.rest.slice(k.length), hash = false;
      if (r2[0] === "#") { if (!v.h) continue; hash = true; r2 = r2.slice(1); }
      const hv = hash ? v.h : null;
      let fin = tpFinal(r2);
      if (!fin) continue;
      let spec, closed = fin.str !== "", short = !!v.s, ro = false, keep = false, finStr = fin.str, finKey = fin.key, finLive = fin.live;
      let openRo = false;
      if (hv && hv.closedOnly && !closed) continue;
      if (hv && hv.ro) { if (closed) ro = true; else openRo = true; }
      if (hv && hv.keep) keep = true;
      if (hv && hv.fin) { if (closed) continue; closed = true; finStr = hv.fin; finKey = "m"; finLive = true; short = true; }
      if (v.g && closed && !(hv && hv.fin)) continue;
      if (v.k[0] === "am" && closed && !(hv && hv.fin)) continue;
      if (closed && !v.c && !(hv && hv.c)) continue;
      spec = closed ? ((hv && hv.c) || v.c) : ((hv && hv.o) || v.o);
      if (hv && hv.fin) spec = hv.c;
      if (openRo) { spec = ["", "\u0e31", ""]; short = true; }
      if ((k === "oor" || k === "OO") && fin.key === "n" && fin.cnt === 1) { spec = ["", "", ""]; finStr = "\u0e23"; }
      const live = closed ? finLive : (!!v.g || !v.s);
      const type = live ? "live" : (short ? "ds" : "dl");
      let init = ini.str, mark = "";
      if (ro) return init + "\u0e23\u0e23" + (finKey === "n" && fin.cnt === 0 ? "" : finStr);
      if (want) {
        mark = tpToneMark(tpClassOf(init), type, want);
        if (mark === null) {
          const alt = ini.cluster ? (ini.plain ? TP_ALT_CLUSTER[ini.cluster] && [TP_ALT_CLUSTER[ini.cluster]] : null) : (ini.plain && ini.base && !ini.vowelStart ? TP_ALT[ini.base] : null);
          mark = "";
          for (const cand of alt || []) {
            const m2 = tpToneMark(tpClassOf(cand), type, want);
            if (m2 !== null) { init = cand; mark = m2; break; }
          }
        }
      }
      let marks = spec[1];
      if (marks.includes("\u0e47") && (mark || (!keep && closed && ["l", "f", "ch"].includes(finKey)))) marks = marks.replace("\u0e47", "");
      return spec[0] + init + marks + mark + spec[2] + finStr;
    }
  }
  return null;
}
function convertPaiboon(text) {
  const s = String(text == null ? "" : text);
  let out = "", i = 0, run = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { run++; out = run === 1 ? out + TP_ZWSP : run === 2 ? out.slice(0, -1) + " " : out + " "; i++; continue; }
    run = 0;
    if (c === "\\") { if (s[i + 1] === "+") { out += "+"; i += 2; } else i++; continue; }
    if (c === "-") { if (s[i - 1] === " " && s[i + 1] === " ") out += "-"; i++; continue; }
    if (TP_LETTER.test(c)) {
      let j = i;
      while (j < s.length && TP_LETTER.test(s[j])) j++;
      const chunk = s.slice(i, j), t = s[j], toneChar = t && /[1-5`^'~]/.test(t) ? t : "";
      const th = tpSyllable(chunk, toneChar);
      out += th === null ? chunk + toneChar : th;
      i = j + toneChar.length;
      continue;
    }
    if (c >= "0" && c <= "9") out += String.fromCharCode(0x0e50 + (c.charCodeAt(0) - 48));
    else if (c === "+") out += "\u0e46";
    else if (c === "*") out += "\u0e2f";
    else if (c === "$") out += "\u0e3f";
    else out += c;
    i++;
  }
  return out;
}
/* Eingabetabelle (Anlaute und Vokale) */
const TP_MAP = {};
for (const base of Object.keys(TP_INIT)) {
  const t = TP_INIT[base];
  t.lc.forEach((v, n) => { TP_MAP[base + "#".repeat(n)] = v; });
  if (t.uc) t.uc.forEach((v, n) => { TP_MAP[base[0].toUpperCase() + base.slice(1) + "#".repeat(n)] = v; });
}
for (const v of TP_VOWELS) for (const k of v.k) {
  const f = (a) => a[0] + "\u25cc" + a[1] + a[2];
  TP_MAP[k] = v.c && JSON.stringify(v.c) !== JSON.stringify(v.o) ? f(v.o) + " / " + f(v.c) : f(v.o);
  if (v.h && (v.h.o || v.h.c)) TP_MAP[k + "#"] = f(v.h.o || v.h.c);
}
TP_MAP["a#"] = "\u25cc\u0e23\u0e23";
TP_MAP["reu#"] = "\u0e24"; TP_MAP["reeu#"] = "\u0e24\u0e45"; TP_MAP["leu#"] = "\u0e26"; TP_MAP["leeu#"] = "\u0e26\u0e45";
TP_MAP["-"] = "Silbentrenner"; TP_MAP["\\"] = "Silbentrenner";
SCHEMES.thp = { group: "", label: "Thai (Paiboon)", type: "paiboon", map: TP_MAP };
REGIONS.find((r) => r.name === "S\u00fcdostasien").ids.push("thp");
SCHEMES.thp.group = "S\u00fcdostasien";
SCRIPTGROUPS.find((g) => g.name === "Festlands\u00fcdostasien").ids.push("thp");
SCRIPT_OF.thp = "Festlands\u00fcdostasien";
const EXAMPLES = {
  cnr: ["Crna Gora je država na Balkanu. Njen glavni grad je Podgorica.",
       "Crnogorski jezik se piše latinicom i ćirilicom. Posebna slova su ś i ź.",
       "śever, iźelica, ś ź š ž č ć đ dž lj nj"],
  cu: ["otĭče našĭ iže esi na nebesěchŭ",
       "bogŭ, slovo, mirŭ, zemlja, nebo, svętŭ",
       "a b v g d e ž z dz i ï k l m n o p r s t u f x ō c č š št ŭ y ĭ ě ju ja je ę ǫ ję jǫ θ ü ks ps"],
  rue: ["Pryashiv, Uzhhorod, Mukachevo, Lemkivshchyna.",
       "Tysa, Karpaty, Zakarpattya.",
       "y: yo eh ye yi ji g h ' ''"],
  rsk: ["Ruski Kerestur, Novi Sad, Vojvodina.",
       "Novi Sad, Vojvodina, Dunaj.",
       "i yi ji ye g h ' ''"],
  lez: ["Salam! Lezgi ch|al.",
       "Dagestan, Derbent, Samur, Kasumkent.",
       "gh h q kj xq xj k| p| t| ts| ch| ue"],
  dar: ["Dargan mez — Dagestan.",
       "Maxachkala, Kaspijsk, Dagestan.",
       "gh h g| q kj k| p| t| xq xj x| ts| ch|"],
  lbe: ["Kumux, Dagestan, Maxachkala.",
       "Derbent, Kaspijsk, Bujnaksk.",
       "gh h g| q kj k| kk p| t| xq xj x| ts| ch|"],
  agx: ["Aghul ch|al — Dagestan.",
       "Aghul, Rutul, Tsakhur, Tabasaran, Lezgi.",
       "gh h q kj xq xj k| p| t| ts| ch| kk pp tt dj ue"],
  rut: ["mykha|bishdy ch|el — Dagestan.",
       "Rutul, Aghul, Lezgi, Tsakhur.",
       "gh h g| q kj k| p| t| ts| ch| dz dj ue a| y|"],
  tab: ["Tabasaran ch|al — Dagestan.",
       "Derbent, Khuchni, Dagestan.",
       "ae gh h q xq xj k| p| t| ts| ch| kk tt"],
  nog: ["Nogaj tili — Dagestan.",
       "Nogaj, Stavropol', Dagestan.",
       "ae oe ue gh q ng ñ y"],
  crh: ["Qyrym tatar tili.",
       "Aqmesdjit, Bahchesaraj, Qyrym.",
       "gh q ng ñ dj ğ ç ş ı"],
  cjs: ["Shor tili — Kemerovo.",
       "Tashtagol, Mezhdurechensk, Kuzbass.",
       "gh q ng ñ oe ö ue ü"],
  inh: ["G|alg|aj mott — Magas.",
       "Nazran', Malgobek, Ingushetiya.",
       "q qh xh x| g| k| p| t| ts| ch| ae yae"],
  abq: ["Abaza byzshwa — Cherkessk.",
       "Karachaevo-Cherkesiya, El'brus, Kuban.",
       "g\" g' g| k\" k' k| x\" x' x| ts| ch| dz dzh w"],
  krc: ["Salam! Qarachaj-Malqar til.",
       "Taulu til — Qarachaj, Malqar, Nal'chik.",
       "gh q dj ö ng y e"],
  kum: ["Qumuq til — Dagestan.",
       "Maxachkala, Derbent, Dagestan.",
       "gh h q oe ue ö ü ng y"],
  dng: ["Dun\\gan — Bishkek, Almaty.",
       "Kyrgyzstan, Kazaxstan, Uzbekistan.",
       "ä dj ñ ŭ ü ng zh ye yo"],
  evn: ["Evenki — Evenkiya, Tura.",
       "Yakutiya, Amur, Bajkal.",
       "ng ñ ya yu yo e ye"],
  mrj: ["Koz'modem'yansk — Mari El.",
       "Joshkar-Ola, Volga, Marij.",
       "ä ö ü ÿ y j ya yu yo"],
  myv: ["Erzyan' kel' — Saransk.",
       "Mordoviya, Saransk, Volga.",
       "yo yu ya ye yje ' \" eh x c shch"],
  mdf: ["Mokshen' kyal' — Saransk.",
       "Mordoviya, Ruzayevka, Insar.",
       "yo yu ya ye yje ' \" eh x c shch"],
  ckt: ["lhyg\"oravehtlh'ehn jilhyjilh",
       "Anadyr', Chukotka, Egvekinot.",
       "q ng lh ` ' \" eh ya yu yo ye y"],
  kmr: ["Kurdistan, Erevan, Tbilisi.",
       "Aragats, Ararat, Sevan.",
       "e ae \u00E4 \u00F6 q w h x g' k' p' r' t' \u00E7' e' h' rr ll ts c zh sh shch eh \u00EA \u00EE \u00FB \u00E7 \u015F"],
  mol: ["Privea în zare cum pe mări Răsare și străluce, Pe mișcătoarele cărări Corăbii negre duce.",
       "Limba moldovenească se scrie în Transnistria cu alfabet chirilic. Chișinău, Tiraspol, Bălți.",
       "ă â î ș ț ce ci ge gi che chi ghe ghi ea ia ie iu ii"],
  xmf: ["Margaluri nina — Samegrelo.",
       "Zugdidi, Senak'i, poti, Abasha.",
       "y ə ʔ ɔ t' k' p' ts' ch' q"],
  sva: ["Lushnu nin — Svaneti.",
       "Mest'ia, Ushguli, Lent'ekhi, Becho.",
       "w f qh ē ä ö ü ā ī ō ū ǟ ȫ ǖ ə_ e_ a_ i_ o_ u_ a~ o~ u~ y ʔ"],
  mr: ["sar^va manuSh^yajAta jan^mataHca s^vataMt^ra Ahe va sar^vajaNAMnA samAna p^ratiSh^ThA va samAna adhikAra Aheta.",
       "t^yAMnA vicArashak^tI va sadasad^vivekabud^dhI lAbhalelI Ahe va t^yAMnI ekamekAMshI baMdhut^vAc^yA bhAvanene AcaraNa karAve.",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  ne: ["sabai v^yak^tiharU jan^majAta s^vatan^t^ra hun^ tI sabaiko samAna adhikAra ra mahat^va Cha|",
       "nijaharUmA vicAra shak^ti ra sad^vicAra bhaekole nijaharUle Apas^tamA bh^rAtRit^vako bhAvanAbATa v^yavahAra gar^nu par^Cha|",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  sa: ["sar^ve mAnavAH jan^manA s^vatan^t^rAH vaiyak^tikagauraveNa adhikAreNa ca tul^yAH eva |",
       "sar^veShAM vivekaH At^masAxI ca var^tate | sar^ve paras^paraM bh^rAtRibhAvena v^yavahareyuH ||",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  mai: ["sabha mAnava jan^mataH s^vatan^t^ra aChi tathA garimA A' adhikArame samAna aChi|",
       "sabhake.N apana–apana bud^dhi A' viveka Chaika Aora sabhake.N eka dosarAka p^rati sauhAr^dapUr^Na v^yavahAra karabAka cAhI|",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  doi: ["sAre manuk^kha maih^mA te adhikAreM de bishe ca janamai thamAM sutaiMtara te barobara na|",
       "u'neMgI bud^dhi te jamIrai dI dena th^hoI ai te u'neMgI ApUM-bic^ceM bhAIcAre de bhAvai kan^nai b^yahAra karanA lo.DadA ai|",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  hne: ["sabo logana mana ke gaurava aU adhikAra mana ke mAmalA ma janama le mile s^vataMt^ratA aU barobarI mile he|",
       "omana la bud^dhi aU an^tarAt^mA ke dena mile he aU omana la eka dUsara la parema bhAIcArA ke bhAva le bevahAra karanA cAhI|",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  anp: ["sab^bhe manuSh^pa ke gaurava ArU AdhikAra raॉ saMdar^bha maM jan^majAta s^vataMt^ratA va samAnatA p^rAp^ta Chai |",
       "hunakA saba ke aMtarAt^mA raॉ dena p^rAp^ta Chai ArU hunakA paras^para baMdhutA raॉ bhAva saM s^vAbhAva karanA cAhiyaॉ |",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  as: ["jan^magatabhAve sakalo mAnuha mar^Y^YadA Aru adhikArata samAna Aru s^batan^t^ra|",
       "teo.Nlokara bibeka AChe, bud^dhi AChe| teo.Nloke p^rat^Yeke p^ret^Yekaka bh^rAtRibhAve b^YavahAra karA ucita|",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh r v"],
  ru: ["Vse lyudi rozhdayutsya svobodnymi i ravnymi v svoyem dostoinstve i pravakh. Oni nadeleny razumom i sovest'yu i dolzhny postupat' v otnoshenii drug druga v dukhe bratstva.",
       "Russkij yazyk otnositsya k vostochnoslavyanskim yazykam. On pishetsya kirillicej i yavlyayetsya gosudarstvennym yazykom Rossii.",
       "Cirk, zhizn', shchi, chas, yozh, yug, yama, ekho, den', ob\"yom, taksi."],
  be: ["Usie lyudzi naradzhayucca svabodnymi i rownymi ŭ svajoj hodnasci i pravakh. Yany nadzielieny rozumom i sumlienniem i pavinny stavicca adzin da adnaho ŭ dukhu bractva.",
       "Bielaruskaja mova naliezhyc' da ŭskhodnieslavjanskikh moŭ. Yana z''yaŭlyajecca adnoj z dzvyukh dzyarzhaŭnykh moŭ Bielarusi.",
       "Dzien', kroŭ, dzhyns, hrybok, Iurka, iosc', syam''ya, mozhna."],
  uk: ["Vsi lyudy narodzhuyut'sya vil'nymy i rivnymy u svoyij hidnosti ta pravakh. Vony nadileni rozumom i sovistyu i povynni diyaty u vidnoshenni odyn do odnoho v dusi braterstva.",
       "Ukrayins'ka mova nalezhyt' do skhidnoslov''yans'kykh mov. Vona ye derzhavnoyu movoyu Ukrayiny.",
       "Hora, gudzyk, syn, syni, Kyyiv, yizha, yedynyj, den', ob''yekt, shchastya."],
  bg: ["Vsichki hora se razhdat svobodni i ravni po dostojnstvo i prava. Te sa nadareni s razum i syvest i sledva da se otnasyat pomezhdu si v dukh na bratstvo.",
       "Bylgarskiyat ezik e yuzhnoslavyanski ezik. Toj e oficialen ezik na Bylgariya i na Evropejskiya syyuz i se pishe s kirilica.",
       "Ygyl, kryv, shtastie, cvyat, yuli, yabylka, chas, zhaba."],
  sr: ["Sva ljudska bića rađaju se slobodna i jednaka u dostojanstvu i pravima. Ona su obdarena razumom i svešću i treba jedni prema drugima da postupaju u duhu bratstva.",
       "Srpski je južnoslovenski jezik. Zvaničan je u Srbiji, a piše se ćirilicom i latinicom.",
       "Đak, šuma, čaj, ćup, žaba, džem, ljubav, njiva, in\\jekcija."],
  mk: ["Site čovečki suštestva se ragjaat slobodni i ednakvi po dostoinstvo i prava. Tie se obdareni so razum i sovest i treba da se odnesuvaat eden kon drug vo duhot na opšto čovečkata pripadnost.",
       "Makedonskiot jazik e južnoslovenski jazik. Toj e služben jazik vo Severna Makedonija i se pišuva so kirilica.",
       "Gjorgji, dzvezda, kjerka, ljubov, njiva, džep, čaj, šuma, žaba."],
  uz: ["Men O'zbekistonda yashayman, g'alla va paxta yetishtiramiz, bugun havo juda yaxshi.",
       "Menda qalam, daftar va kitob bor, ammo o'quvchi ma'lumot izlaydi. Bugun ob-havo juda yaxshi.",
       "o' g' q h x sh ch yo yu ya ye"],
  ky: ["Men Kyrgyzstandan keldim, Ala-Toonun etegindebiz, ar kün üjümdö suu ichem.",
       "Bul menin üjüm. Kyrgyz tili — menin ana tilim.",
       "ng ö ü"],
  tg: ["Man dar Dushanbe zindagi: mekunam va Tojikistonro dūst medoram.",
       "Qalam va ghazal, hama ba hamdigar nazdik hastand. Rahmat, khayli xub.",
       "gh q h j y i: u:"],
  mn: ["Bi Ulaanbaatar khotod amidardag, Mongol ulsyn nijslel, ba Ömnögovi aimagt üüdeg nökhör bajdag.",
       "Sajn bajna uu? Tand bayarlalaa.",
       "e ö ü"],
  tt: ["Barlyk keshelaer dae azat haem uez abrujlary haem xokuklary yagynnan ting bulyp tualar. Alarga akyl haem voedjdan birelgaen haem ber-bersenae karata tugannarcha moenaesaebaettae bulyrga tiyeshlaer.",
       "Tatar tele toerki tellaer gailaesenae kerae. Ul Tatarstannyng daeuelaet tellaereneng berse haem kirill yazuy belaen yazyla.",
       "Aeni, oej, uezem, tang, djir, hava, chaechaek, yanga, shaehaer."],
  ka: ["Gamarjoba! Me vts'avlob kartul enas da miqvars Tbilisi.",
       "Sakartvelo lamazi kveqanaa: mtebi, tsisperi zghva da ghvino akvs. Rogor khar?",
       "T'bilisi, K'utaisi, P'ankisi, Ts'ablana, Ch'iatura."],
  hy: ["Barew dzez! Es hayeren em xosum ew sirum em Ararati lerrnere'.",
       "Erewan Hayastani mayraqaghaqn eh. Inchpes eq?",
       "u ew e' eh oh th ph kh gh zh sh ch tch ts dz rr"],
  hi: ["mai.n DresDan me.n rah\\taa huu.n, par mujhe GYaan, viGYaan aur kShetriiya saahitya bahut pasa.nd hai.",
       "namaste, aap kaise hai.n? mujhe hindii bahut pasand hai.",
       "ka kha ga gha .n .N H | T Th D Dh N Sh GY kSh"],
  bn: ["aami baa.nlaa bhaalobaasi, kintu aaj byabahaar o shiShTaachaar niye kathaa balabo.",
       "aapani keman aachhen? aami Dhaakaay thaaki.",
       "y Y L .t v w .n H"],
  pa: ["sat srii akaal, tusii.n kive.n ho? meraa naa.n si.ngh hai, pakkaa kitthe ho? achchhaa, sabh kujh Thiik hai.",
       "tuhaaDaa naa.n kii hai? meraa naa.n kii hai?",
       "kk tth sh Sh .D .n"],
  gu: ["namaste, tame kem chho? maaru naam raajesh chhe, ane hu.n DresDan maa.n rahu.n chhu.n.",
       "aabhaar. mane gujaraatii game chhe.",
       "T Th D Dh N Sh .n .N H"],
  or: ["namaskaara, aapaNa kemiti achhanti? dhanyabaada, byabahaara.",
       "dhanyabaada, mu bhala achhi.",
       "y Y v w .n"],
  ta: ["vaNakkam, eppaTi irukkiRiirkaL? naan2 DresDen il vaazhkiReen2, nan2Ri, naan2 nalamaaka irukkiReen2.",
       "nan2Ri, mikka nan2Ri.",
       "zh R n2 L ng kh gh"],
  te: ["namaskaaraM, miiru elaa unnaaru? neenu DresDen loo u.nTaanu, dhanyavaadaalu.",
       "dhanyavaadaalu, baagunnaanu.",
       "e o ee oo .n M"],
  kn: ["namaskaara, niivu heegiddiiri? naanu DresDen alli vaasisuttiddene, dhanyavaada.",
       "dhanyavaada, naanu chennaagiddene.",
       "e o ee oo .n M"],
  ml: ["namaskaaraM, sukhamaaNoo? ~naan DresDen il taamasikkunnu, nandi, sukhamaayirikkunnu.",
       "nandi, ~naan sukhamaayirikkunnu.",
       "zh R ~n M"],
  vi: ["Xin chaof! Tooi teen laf Nam. Hoom nay trowif ddepj quas, tooi ddi chowi coong vieen vaf uoongs caf phee.",
       "Vieetj Nam laf mootj ddaats nuwowcs xinh ddepj. Chucs banj mootj ngayf toots lanhf!",
       "aas aaf aar aax aaj, awf, ees, oos, ows, uws, dd"],
  th: ["swasdii, qqan gin kk``aaw sbaaydii kkobkunn",
       "qqan gin kk``aaw. sbaaydii kkobkunn",
       "kkobkunn kk``aaw qqan"],
  lo: ["swwbaaydii, laaw kk``oy [aasaalaaw",
       "kkobccj laaw. swwbaaydii, laaw",
       "kkobccj laaw"],
};


Object.assign(EXAMPLES, {
  ba: ["Barlyq keshelaer irekle, daeraezhaelaere haem xoquqtary tigedh bulyp ty\\ualar. Ular aqyl haem vyzhdan ej\\aehe haem ber-bere\\henae qarata qaerdhaeshlek ruxynda xaeraekaet itergae tejeshtaer.",
       "Bashqort tele toerki teldaer ghailaehenae qaraj. Ul Bashqortostandyng daeuelaet teldaereneng bere\\he.",
       "Qargha, qadh, thaeskae, hy\\u, oej, uedh, tang, ghilem, aeni."],
  cv: ["Chăvash chĕlkhi — Tavtapuç! Çĕr, chăvash, pĕlmen.",
       "Pĕlmen çĕr, chăvash chĕlkhi. Çĕr, chăvash, Tavtapuç!",
       "ă ĕ ç ü aa ee sj"],
  xal: ["Mendvt! Khalmg keln — Elst khot.",
       "Khalmg keln — Mendvt. Mendvt, Elst khot!",
       "ä ö ü ng h dj"],
  kv: ["Bur asyv! Komi kyv — Syktyvkar.",
       "Syktyvkar — Komi kyv. Bur asyv, Komi kyv!",
       "ö ï i: y"],
  udm: ["Udmurt kyl — Izhkar, Udmurt Respublika.",
       "Udmurt kyl — Izhkar! Izhkar, Udmurt Respublika.",
       "ö ï dz dzh dch"],
  mhr: ["Marij jylme — Joshkar-Ola, Mari El.",
       "Marij jylme, Joshkar-Ola! Mari El — Marij jylme.",
       "ä ö ü ng"],
  az: ["Salam, necəsən? Azərbaycan dilində danışıram və Bakıda yaşayıram.",
       "Bakı Azərbaycanın paytaxtıdır. Azərbaycan dili — mənim dilimdir.",
       "ə ı ğ ş ç ö ü"],
  ab: ["Ap:sua byzshwa — Ap:sny abyzshwa.",
       "Bzia, Ap:sny! Ap:sua byzshwa.",
       "q k: t: ts: ch: p: o: ç ç: gh dz j h x w g'"],
  ady: ["Adyge xabze — Adygabze, Majk'uap, Nalchyk.",
       "Adyge xabze, Majk'uap! Adygabze — Nalchyk.",
       "k| p| t| ts| ch| sh| g' zh' sh' q gu ku"],
  kbd: ["Barika, Nalchyk, Kabardej.",
       "Barika, Kabardej! Nalchyk — Kabardej.",
       "k| p| t| ts| ch| q x"],
  ce: ["Marsha dog|ijla! Nokhchijn mott — Barkalla.",
       "Marsha dog|ijla, Nokhchijn mott! Barkalla, Nokhchijn mott.",
       "g| k| t| p| ts| ch| x| xh q qh, ä ö ü yä yü"],
  av: ["Mag'arul mac' \u2014 Barkalla.",
       "Barkalla, Mag'arul mac'! Mag'arul mac' \u2014 Barkalla.",
       "gh h g' q' tl' k' tl lh t' xh qx x' c' ch' kk' cc' ch"],
  os: ["Iron ævzag — Bon xorz! Mæ nom Zaur u.",
       "Bon xorz, Iron ævzag! Mæ nom Zaur u.",
       "æ g' k' ts' x' q"],
  sah: ["Doroobo! Sakha tyla — Sakha Sire.",
       "Doroobo! Sakha Sire. Sakha tyla — Doroobo.",
       "gh ng ö ü h e ye"],
  bua: ["Sajn bajna! Buryaad khelen — Bayarlaa.",
       "Sajn bajna, Buryaad khelen! Bayarlaa, Buryaad.",
       "ö ü h e ye"],
  tyv: ["Ekii! Tyva dyl — Kyzyl.",
       "Ekii, Kyzyl! Tyva dyl. Tyva dyl — Ekii.",
       "ng ö ü e ye"],
  alt: ["Jakshy! Altaĭ — Gorno-Altaĭsk.",
       "Jakshy! Altaĭ. Gorno-Altaĭsk — Altaĭ.",
       "j ĭ ng ö ü y"],
  kjh: ["Khakas tïlï — Abakan, Khakasiya.",
       "Khakas tïlï — Khakasiya. Abakan — Khakasiya.",
       "ç ng ö ü gh ï i:"],
  kk: ["Sälem, qalajsyng? Men Qazaqstanda tūramyn, rakhmet, üjge baramyn.",
       "Qazaq tili — Qazaqstan. Qazaq tili — mening ana tilim.",
       "ä gh q ng ö ū ü h i i: ï ı"],
  tk: ["Salam, nähili? Türkmenistan — Aşgabat.",
       "Sagbol, Aşgabat gözel şäher. Türkmen dili — meniň dilim.",
       "ä ç ş ň ö ü ý j ž y"],
  kaa: ["Qaraqalpaq tili — Qaraqalpaqstan, Nokis.",
       "Qaraqalpaq tili — Nokis. Rahmet, Qaraqalpaqstan.",
       "ä gh q ng ö ü w h x y ı j"],
  ug: ["Yaxshimusiz! Uyghur — Qäshqär.",
       "Yaxshimusiz, Qäshqär! Uyghur tili — Qäshqär.",
       "ä gh q ng ö ü h x y ı j"],
  mnt: ["monggol ulus. ulagan bagatur",
       "sain bain~0a uu",
       "a e i o u oe ue ē n ng b p q g m l s sh t d ch j y r w f k kh ts z h zr lh, x gh γ š č ö ü"],
  mnc: ["ambula baniha. manju gisun",
       "aisin gioro",
       "a e i o u ū n ng k g h b p s š t d l m c j y r f w, k' g' h' ts' ts dz ž sy c'y jy ï"],
  sib: ["sibe gisun. amba baniha",
       "amba baniha",
       "a e i o u ū n ng k g h b p s š t d l m c j y r f w, g' h' ts' ts dz ž sy ï"],
  tod: ["oirad ulus. baatar uu",
       "baatar uu",
       "a aa e ee i ii o oo u uu oe ö oeoe öö ue ü ueue üü, n ng b p q x g gh γ m l s sh t d ch j ts y r w k h ji ni dz"],
  ii: ["nuosu hxop. nuo su bbur ma",
       "ddop ggur vur zhop",
       "a at ax ap, o ot ox op, i it ix ip, ni nit nix nip, ma mat max map"],
  si: ["aayuboovan, shrii laMkaa",
       "siMhala bhaaShaava. obaTa stuutiyi",
       "ka kaa kae kaae ki kii ku kuu kru ke kee kai ko koo kau, kaM kaH. kra kya k+Sha shrii"],
  bo: ["bkra shis bde legs/",
       "bod skad sangs rgyas / dge 'dun lha sa rgyal mtshan",
       "oM ma Ni pad+me hUM"],
  chr: ["osiyo, wado! Tsalagi gawonihisdi.",
       "Tsalagi, osiyo, wado!",
       "tla dla tsa gwa hna ka ga ta da s"],
  cr: ["tânisi, kiyâm! nêhiyawêwin ê-nakamoyâhk, pwâtawi kîkwây, nikiskêyihtên miyo-pimâtisiwin.",
       "nêhiyawêwin, tânisi. kiyâm",
       "kiyâm, nêhiyawêwin, tânisi"],
  oj: ["boozhoo, aaniin ezhi-ayaayan? nimiigwechiwendam, gii-gikendaan anishinaabemowin, miigwech.",
       "anishinaabemowin, boozhoo",
       "miigwech"],
  iu: ["ullaakkut, qanuippit? nunavunmi inuktitut ilinniaqtunga, nannuq nunamit aggiqtuq.",
       "inuktitut, qanuippit?",
       "nunavut"],
  ko: ["annyeonghaseyo, jeoneun deureseuden'eseo sal'ayo.",
       "hanguk'eoreul gongbuhaeyo. chaek'eul ilg'eoyo, mul'i eobs'eoyo.",
       "kkum, ttal, ppalli, ssi, jjigae, dalg."],
  hira: ["Watashi ha Doresuden ni sunde imasu. Kyō ha tenki ga ii desu ne.",
       "Gakkō he ikimasu. Zasshi wo yomimasu, kippu wo kaimashita.",
       "shi chi tsu fu ji, kya sha cho, kka ssa tta ppa, n'a, xa xtsu, ō ū"],
  kata: ["Konpyūtā, purintā, sukyanā.",
       "Kōhī, kēki, aisu kurīmu, pāthī. Doitsu, Doresuden, Myunhen, Berurin.",
       "fa fi fe fo va vi vu she je che thi dhi twu, ā ī ū ē ō"],
  tfng: ["azul fellawen! nekk d amazigh.",
       "tifinagh, tamazight, imazighen, agwma, aTlas, taSaRut. azul fellawen, tamazight!",
       "ɣ ɛ ḍ ḥ ṛ ṣ ṭ ẓ č gw kw"],
  gez: ["sälam! amäsägənalähu.",
       "adis abäba, 'ityop'ya, 'ertra. buna, ənjära, wät', shro, amarnya.",
       "kwa gwa qwa xwa lwa mwa, tz ts' p' ch' t' h' qh kx"],
  nko: ["I ni ce! N'ko, bamanankan, maninka.",
       "bamanankan, jamana, kalan, fɛn, dɔ, ɲɛ. I ni ce! bamanankan kalan.",
       "á à ǎ â ā ɛ ɔ ɲ ŋ gb ch, 2026!"],
  adlm: ["Jaaraama! Fulfulde, Pulaar, Adlam.",
       "Hawwa, Aadama, Ibrahiima, Jallo, Bah, Diallo. Jaaraama! Fulfulde, Pulaar.",
       "ɓ ɗ ƴ ŋ ɲ bh dh yh ny sh kh gb kp, 2026"],
  vai: ["vai, kpe'le', me'nde', loma, liberia, monrovia",
       "ha han, hana, kɛn, kɛna, ngan, kon. vai, loma, liberia, kɛna",
       "a e e' i o o' u, ba be be' bi bo bo' bu, 2026"],
  bam: ["a ka u ku ee ree tae o nyi i la pa rii riee",
       "leeee meeee taa ndaa njaem m suu mu shii si sheux seux",
       "kyee ket nuae nu njuae yoq shu yuq ya nsha keux peux"],
  osm: ["Soomaaliya, Muqdisho, Hargeysa, Berbera, Kismaayo",
       "baabuur, kitaab, dugsi, saaxiib. Soomaaliya, Hargeysa, saaxiib",
       "' c x kh dh sh q aa ee oo, 2026"],
  bass: ["ɓǎsɔ́ɔ̀ và",
       "ɓǎsɔ́ɔ̀ và, ɓǎsɔ́ɔ̀",
       "n k s f mb ny g dh kp j xw w z gb d ch hw t b v h p r, a ɔ o u e ɛ i á à ā ǎ â"],
  gara: ["Nanga def? Jërëjëf!",
       "Jërëjëf! Wolof, Dakar. Wolof, Senegaal, Dakar, mbaax, ñam, ŋ",
       "a aa i ii o oo ó óó u uu e ee é éé ë ëë"],
  cop: ["Peniōt etqen niphēoui, Iēsous Pikhristos.",
       "Emmanouēl, Antonios, Pakhom, Shenoute. Iēsous Pikhristos, Emmanouēl",
       "ē ō sh f q h j c ti' th ph ps kh x"],
  mnd: ["ki ka ku ke kɛ ko kɔ kua",
       "wi wa wu we wɛ wo wɔ",
       "min man mun mɛn mɔn, 1 2 3 4 5 6 7 8 9"],
  med: ["Medefaidrin, Oberi Okaime, Ibibio, Nigeria",
       "Ibibio, Nigeria, Medefaidrin",
       "atiu ai oe ny hp kp yu, a b c d e f g i j k l m n o p q r s t u v w x y z, 2026!"],
  mrc: ["qore ktke apedemk wos mlo amni",
       "qore ktke, wos mlo",
       "a e i o y w b p m n ñ r l kh h s sh k q t d, te to ne se sa2 s\\e"],
  mrh: ["qore ktke apedemk wos mlo amni",
       "qore ktke, wos mlo",
       "a e i o y w b p m n ñ r l kh h s sh k q t d, ba ba2 na na2 ne ne2 ra ra2 sa sa2 ta ta2 te te2 to"],
  egy: ["anx wDA snb",
       "Htp di nsw, imn ra Hr nb, nTr nfr",
       "A1 G1 Aa1 N5 S34 R8 O34 D2 X1:Q3. A i y a w b p f m n r h H x X s S q k g t T d D z"],
  bay: ["Mabuhay ang Pilipinas!",
       "Kumusta ka? Magandang umaga po.",
       "a e i o u ka ga nga ta da na pa ba ma ya ra la wa sa ha, kain, bayan"],
  hnn: ["Mabuhay ang Pilipinas!",
       "Kumusta ka? Magandang umaga po.",
       "Maraming salamat, bundok, dagat, tubig, apoy, lupa. Salamat po! Maganda ang bukid."],
  buh: ["Mabuhay ang Pilipinas!",
       "Kumusta ka? Magandang umaga po.",
       "Maraming salamat, bundok, dagat, tubig, apoy, lupa. Salamat po! Maganda ang bukid."],
  tbw: ["Mabuhay ang Pilipinas!",
       "Kumusta ka? Magandang umaga po.",
       "Maraming salamat, bundok, dagat, tubig, apoy, lupa. Salamat po! Maganda ang bukid."],
  jv: ["sugeng énjing, kula saking Ngayogyakarta.",
       "Matur nuwun sanget, kula sampun dhahar.",
       "ha na ca ra ka da ta sa wa la pa dha ja ya nya ma ga ba tha nga"],
  ban: ["Om swastyastu! Rahajeng semeng.",
       "Suksma, titiang saking Bali.",
       "ha na ca ra ka da ta sa wa la ma ga ba nga pa ja ya nya, kha gha cha jha tha dha pha bha śa ṣa ṭa ḍa ṇa"],
  sun: ["Wilujeng enjing, abdi ti Bandung.",
       "Hatur nuhun, kumaha damang?",
       "ka ga nga ca ja nya ta da na pa ba ma ya ra la wa sa ha, fa va qa za xa kha sya, a i u é o e eu"],
  my: ["mang+galaapaa, mranmaa kyaung:",
       "mang+galaapaa mranmaa kyaung:",
       "kya kra kwa kHa, aa ii uu e ai o au, 1 2 3 4 5 6 7 8 9 0, tn nga' ma: ma'"],
  km: ["suas_tii, Phaasaakh_MaeR, qRKuNn",
       "s_Rii, kaa kh_Mae R, 2026.",
       "k kh ch chh dd tth t th b ph s h ll q ng K Kh Ng J Jh Ny Dd Tth Nn T Th N P Ph M Y R L V"],
  ntl: ["ka Ka kaa kii kuu ke kae ko koa kay",
       "kan kang kam kak kad kab kav. kaa^ Kaa~ 2026",
       "q k x ng ts s y t th n p ph m f v l h d b kv xv sw, Q K X Ng Ts S Y T Th N P Ph M F V L H D B Kv Xv Sw"],
  tth: ["qon_t*raa_Y",
       "Pu T_Th",
       "k kh kx c ch K Kh Kx C S Ch ng ny tt tth dd ddh nn t th T Th n b p ph f P F Ph m y Y r l w sh ss s h H ll q, a aa aA a' i ii ue uue u uu o oa oA oy e ae oo ai ay, ^ ~ ^^ ~~ @, *r *l, 2026"],
  he: ["shAlwom",
       "br'shyt br' 'lhym. mlk yrwshlym",
       "' b g d h w z H T y k l m n s ` p C q r sh t, ś S, a A e E i o u : * -"],
  syr: ["'bwn dbshmy'",
       "shlm' mlkwt'. mlkwt' dshmy'",
       "' b g d h w z H T y k l m n s ` p S q r sh t, a o e i u"],
  thaa: ["dhivehi raa'je. maale",
       "dhivehi raa'je, maale",
       "ha shi nu re baa lhi ku vee mu fi dhu thu lo ge gnu si di zu te yu pa ji chu, a aa i ee u oo e ey o oa, 'a, Th H kh Dh Z Sh S D T Zh A Gh q w N"],
  sam: ["br'shyt br' 'lhym",
       "shlm 'lhym",
       "' b g d h w z H T y k l m n s ` p C q r sh t"],
  man: ["'lhym br'shyt",
       "shlm' 'bgd",
       "' b g d h w z H T y k l m n s ` p C q r sh t"],
  phn: ["mlk Cdn, Cr, gbl, 'rwd",
       "mlk Cdn. shlm 'lm",
       "' b g d h w z H T y k l m n s ` p C q r sh t"],
  uga: ["mlk 'ugrt",
       "'ugrt | mlk. 'ugrt",
       "'a b g x d h w z H T y k sh l m dh n Z s ` p C q r th gh t 'i 'u ss"],
  peo: ["daraya va u sha / baga",
       "auramazdaa / xshaayathiya / baga",
       "a i u ka ku ga gu xa ca ja ji ta tu da di du tha pa ba fa na nu ma mi mu ya va vi ra ru la sa za sha ssa ha"],
});

/* ---------- Selkupisch (sel): Eingabe nach S5 bis S12 (docs/urs-1.8.2/selkupisch-runde-3.md) ---------- */
/* Ueberschreibt und ergaenzt die Zeile sel in src/33a-cyrillic-v65.js. Alle Zeichen ausserhalb von ASCII sind Unicode-Escapes. */
const SEL_NEW = { ng: '\u04c8', q: '\u04c4', '\u0259': '\u04d9', '\u00fc': '\u04f1', ue: '\u04f1', '\u00e4': '\u04d3', ae: '\u04d3', '\u00ef': '\u0456', 'i:': '\u0456', 'o:': '\u04e9' };
const SEL_LONG = { a: '\u0430', '\u00e4': '\u04d3', ae: '\u04d3', e: '\u0435', ye: '\u0435', je: '\u0435', '\u0259': '\u04d9', yo: '\u0451', jo: '\u0451', i: '\u0438', '\u00ef': '\u0456', 'i:': '\u0456', o: '\u043e', 'o:': '\u04e9', '\u00f6': '\u04e7', oe: '\u04e7', u: '\u0443', '\u00fc': '\u04f1', ue: '\u04f1', y: '\u044b', eh: '\u044d', yu: '\u044e', ju: '\u044e', ya: '\u044f', ja: '\u044f' };
for (const k of Object.keys(SEL_LONG)) SEL_NEW[k + '='] = SEL_LONG[k] + '\u0304';
Object.assign(SCHEMES.sel.map, SEL_NEW);
const INDIC_NOTE = "aa/ii/uu = lange Vokale · T Th D Dh N = retroflex · Sh = ष-Laut · sh = श-Laut · ^ = Virama";
const NOTES = {
  ru: `c → ц · e → э am Wortanfang und nach Vokal, sonst е · ye/je → е bzw. ье · yje/yye → ые · ' → ь · " → ъ`,
  be: `c → ц · e → э immer · ie/ye/je → е · ia/ya/ja → я · io/yo/jo → ё · iu/yu/ju → ю · yje/yye → ые · w → ў · i\\a = і + а`,
  uk: `c → ц · y → и · i → і · yi/ji → ї · ye/ie → є · ' → ь · '' → ’`,
  bg: `c → ц · y → ъ · sht/shch → щ · ' → ь`,
  sr: `c → ц · Gajica (č ć š ž đ) oder ch, sh, zh, dj · lj, nj, dž/dzh`,
  mk: `c → ц · gj → ѓ · kj → ќ · dz → ѕ · lj, nj, dzh`,
  uz: `o' → ў · g' → ғ · q → қ · h → ҳ · e → э am Wortanfang`,
  ky: `ng/ñ → ң · ö/oe → ө · ü/ue → ү · e → э am Wortanfang`,
  tg: `gh → ғ · q → қ · h → ҳ · j → ҷ · i:/ī → ӣ · u:/ū → ӯ`,
  mn: `e → э · ye/je → е · ö/oe → ө · ü/ue → ү`,
  tt: `ä/ae → ә · ö/oe → ө · ü/ue → ү · ng/ñ → ң · dj → җ · h → һ`,
  ka: `Ejektive: t' k' p' ts' ch' oder T K P Ts Ch · q → ყ`,
  hy: `u → ու · e' → ը · eh → է · oh → օ · ew → և · . → ։ · ? und ! → ՞ ՜ auf dem letzten Vokal des Worts (oder direkt hinter den Vokal tippen: inchpe?s) · "…" → «…»`,
  hi: `${INDIC_NOTE} · .n = ं · .N = ँ · H = ः · | = । · Satzpunkt . → ।`,
  mr: `${INDIC_NOTE} · wie Hindi · L → ळ · .n = ं · .N = ँ · H = ः · Punkt bleibt Punkt`,
  ne: `${INDIC_NOTE} · wie Hindi · .n = ं · .N = ँ · H = ः · | = । · Satzpunkt . → ।`,
  sa: `${INDIC_NOTE} · wie Hindi · Ri → ऋ · .n = ं · H = ः · | = । · || = ॥ · Satzpunkt . → ।`,
  mai: `${INDIC_NOTE} · wie Hindi · .N = ँ (Candrabindu) · | = । · Satzpunkt . → ।`,
  doi: `${INDIC_NOTE} · wie Hindi (Dogri in Devanagari) · .n = ं · .N = ँ · | = । · Satzpunkt . → ।`,
  hne: `${INDIC_NOTE} · wie Hindi · | = । · Satzpunkt . → ।`,
  anp: `${INDIC_NOTE} · wie Hindi · ॉ (Candra-o) direkt tippen · | = । · Satzpunkt . → ।`,
  as: `${INDIC_NOTE} · r → ৰ · v/w → ৱ · y → য় (nach Virama য) · Y → য · .t → ৎ · .n = ং · H = ঃ · Satzpunkt . → ।`,
  bn: `${INDIC_NOTE} · y → য় (nach Virama য) · Y → য · L → ল · .t → ৎ · v/w → ব · .n = ং · H = ঃ · Satzpunkt . → ।`,
  pa: `${INDIC_NOTE} · Doppelkonsonanten → Addak (kk → ੱਕ, tth → ੱਥ) · .n → ਂ oder ੰ je nach Vokal · .D → ੜ · sh/Sh → ਸ਼ · Satzpunkt . → ।`,
  gu: `${INDIC_NOTE} · .n = ં · .N = ઁ · H = ઃ · | = ।`,
  or: `${INDIC_NOTE} · y → ଯ (nach Virama ୟ) · Y → ୟ · v → ବ · w → ୱ · .n = ଂ · Satzpunkt . → ।`,
  ta: `e/o kurz, ee/oo lang · zh → ழ · R → ற · n2 → ன · L → ள · ng → ங · Konsonant am Wortende erhält automatisch Pulli · aspirierte/stimmhafte Paare (kh, gh …) → ein Buchstabe`,
  te: `e/o kurz, ee/oo lang · ${INDIC_NOTE} · .n/M = ం · Konsonant am Wortende erhält Virama`,
  kn: `e/o kurz, ee/oo lang · ${INDIC_NOTE} · .n/M = ಂ · Konsonant am Wortende erhält Virama`,
  ml: `e/o kurz, ee/oo lang · zh → ഴ · R → റ · ${INDIC_NOTE} · M = ം · Konsonant am Wortende erhält Virama`,
  vi: `Telex: aa → â · aw → ă · ee → ê · oo → ô · ow → ơ · uw/w → ư · dd → đ · Töne: s f r x j · z löscht den Ton`,
  th: `Rota: dieselbe Taste mehrfach → nächstes Zeichen (q ช · qq ฉ · qqq ฌ) · \\ trennt (n\\n → นน) · \` = Tonzeichen · ng → ง · | = Sanskrit-Zeichen · Vokale in Schreibreihenfolge (e = เ)`,
  lo: `Rota: dieselbe Taste mehrfach → nächstes Zeichen (kk → ຂ) · \\ trennt · \` = Tonzeichen ່ ້ ໊ ໋ · ng → ງ · Vokale in Schreibreihenfolge (e = ເ, cc = ໃ)`
};


Object.assign(NOTES, {
  mnt: `Lateinische Umschrift: a ᠠ · e ᠡ · i ᠢ · o ᠣ · u ᠤ · oe/ö ᠥ · ue/ü ᠦ · ē ᠧ · n ᠨ · ng ᠩ · b ᠪ · p ᠫ · q/x ᠬ · g/gh/γ ᠭ · m ᠮ · l ᠯ · s ᠰ · sh/š ᠱ · t ᠲ · d ᠳ · ch/č ᠴ · j ᠵ · y ᠶ · r ᠷ · w ᠸ · f ᠹ · k ᠺ · kh ᠻ · ts ᠼ · z ᠽ · h ᠾ · zr ᠿ · lh ᡀ · Der Konverter schreibt nur die Grundbuchstaben, Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 ~2 ~3 ~4 = Variantenwähler (FVS) · ~0 = Vokaltrenner (bain~0a) · + = schmales Leerzeichen vor Suffixen · = ᠊ Nirugu · _ = ZWJ · @ ᠀ · , . : am Wortende → ᠂ ᠃ ᠄ · Ziffern → ᠐–᠙ · \\\\ trennt (n\\\\g) · Die Ausgabe läuft senkrecht, Zeilen von links nach rechts · keine Rechtschreibprüfung (q vor Hintervokalen, g vor Vordervokalen setzt du selbst)`,
  mnc: `Möllendorff-Umschrift: a ᠠ · e ᡝ · i ᡳ · o ᠣ · u ᡠ · ū/v ᡡ · n ᠨ · ng ᠩ · k ᡴ · g ᡤ · h ᡥ · b ᠪ · p ᡦ · s ᠰ · š/sh ᡧ · t ᡨ · d ᡩ · l ᠯ · m ᠮ · c ᠴ · j ᠵ · y ᠶ · r ᡵ · f ᡶ · w ᠸ · Zeichen für chinesische Lehnwörter: k' ᠺ · g' ᡬ · h' ᡭ · ts' ᡮ · ts ᡮᡟ · dz ᡯ · ž/zh ᡰ · sy ᠰᡟ · c'y ᡱᡳ · jy ᡷᡳ · ï ᡟ · Apostrophe wie ' ʽ ‘ ’ sind gleichwertig · Anlaut-, Mittel- und Auslautformen setzt die Schriftart; die Unterscheidung von ka/ke, ga/ge, ha/he und ta/te erledigt sie nicht immer, dann hilft ~1 bis ~4 · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → ᠂ ᠃ ᠄ · Ziffern → ᠐–᠙ · \\\\ trennt · Die Ausgabe läuft senkrecht, Zeilen von links nach rechts`,
  ii: `Nuosu-Umschrift (Pinyin): Jede Silbe ist ein Zeichen, 1165 Silben · Endbuchstaben t, x, p wählen die Tonvariante, ohne Endung = mittlerer Ton (a at ax ap · nuo nuot nuox nuop) · Beispiele: nuo ꆈ · su ꌠ · hxop ꉙ · bbur ꁱ · ma ꂷ · Anlaut-Digraphen wie bb dd gg dd ddz hx hl nz zh ch sh ny sind Teil der Silbe · Eingabe wird kleingeschrieben · Silben, die es nicht gibt, bleiben als Latein stehen · ' oder \\\\ trennt Silben (nu'o) · , . am Wortende → ， 。 · ꀕ (wu) ist das Wiederholungszeichen`,
  kk: `ä/ae → ә · gh → ғ · q → қ · ng/ñ → ң · ö/oe → ө · ū/u: → ұ · ü/ue → ү · h → һ · i → і · i:/ï → и · y/ı → ы · e → э am Wortanfang`,
  ba: `ä/ae → ә · ö/oe → ө · ü/ue → ү · gh → ғ · q → ҡ · ng/ñ → ң · dh → ҙ · th → ҫ · h → һ · y → ы · e → э am Wortanfang`,
  cv: `ă/ä/aa → ӑ · ĕ/ë/ee → ӗ · ç/sj → ҫ · ü/ue → ӳ · y → ы · e → э am Wortanfang`,
  ce: `q \u2192 \u043a\u0445 \u00b7 q' \u2192 \u043a\u044a \u00b7 kh ph th gh c' ch' \u2192 \u043a\u04c0 \u043f\u04c0 \u0442\u04c0 \u0433\u04c0 \u0446\u04c0 \u0447\u04c0 \u00b7 h \u2192 \u0445\u04c0 \u00b7 j \u2192 \u04c0 \u00b7 xh \u2192 \u0445\u044c \u00b7 x \u2192 \u0445 \u00b7 ae oe ue \u2192 \u0430\u044c \u043e\u044c \u0443\u044c (auch \u00e4 \u00f6 \u00fc) \u00b7 e \u2192 \u044d am Wortanfang und nach Vokal, sonst \u0435 \u00b7 ie \u2192 \u0435 \u00b7 y \u2192 \u0439 \u00b7 ya yu yo ye \u2192 \u0439\u0430 \u0439\u0443 \u0439\u043e \u0439\u0435 \u00b7 ya_ yu_ yo_ \u2192 \u044f \u044e \u0451 \u00b7 ii \u2192 \u0438\u0439 \u00b7 qq qq' \u2192 \u043a\u043a\u0445 \u043a\u043a\u044a \u00b7 \u0131 \u2192 \u044b \u00b7 \` \u2192 \u044c \u00b7 \`\` \u2192 \u044a \u00b7 \\ trennt (k\\h)`,
  os: `æ/ä/ae → ӕ · ' → ъ (g' → гъ, k' → къ, ts' → цъ, x' → хъ) · q → къ · dz/dzh entstehen aus d + z / zh`,
  az: `Lateinische Orthografie als Vorlage: g → ҝ · q → г · ğ/gh → ғ · x → х · h → һ · ı/i: → ы · i → и · j → ж · y → ј · c → ҹ · ç/ch → ч · ş/sh → ш · ə/ä → ә · ö → ө · ü → ү`,
  ab: `w/ä/ae → ә (gw → гә, kw → кә) · ' → ь (g' → гь) · gh → ӷ · dz → ӡ · j → џ · q → қ · k: → ҟ · t: → ҭ · ts: → ҵ · ch: → ҷ · p: → ԥ · o: → ҩ · ç → ҽ · ç: → ҿ · h → ҳ · x → х · y → ы`,
  ady: `| → Ӏ (k|, p|, t|, ts|, ch|, sh| → кӏ, пӏ, тӏ, цӏ, чӏ, шӏ) · ' → ъ (g' → гъ, zh' → жъ, sh' → шъ) · \` → ь · q → къ · e → э · ye → е · u steht für у (gu → гу, ku → ку)`,
  av: `Eingabe nach der Aussprache: gh \u2192 \u0433\u044a \u00b7 h \u2192 \u0433\u044c \u00b7 g' \u2192 \u0433\u04cf \u00b7 q' \u2192 \u043a\u044a \u00b7 tl' \u2192 \u043a\u044c \u00b7 k' \u2192 \u043a\u04cf \u00b7 tl \u2192 \u043b\u04cf \u00b7 lh \u2192 \u043b\u044a \u00b7 t' \u2192 \u0442\u04cf \u00b7 xh \u2192 \u0445\u04cf \u00b7 qx \u2192 \u0445\u044a \u00b7 x' \u2192 \u0445\u044c \u00b7 c' \u2192 \u0446\u04cf \u00b7 ch' \u2192 \u0447\u04cf \u00b7 Doppelbuchstaben: kk kk' ss xx xx' llh cc cc' cch cch' \u00b7 ' \u2192 \u04c0, vor einem Gro\u00dfbuchstaben und am Ende eines ganz gro\u00dfgeschriebenen Wortes, sonst \u04cf \u00b7 e \u2192 \u044d am Wortanfang, sonst \u0435 \u00b7 ye \u2192 \u0435 \u00b7 eh \u2192 \u044d \u00b7 \` \u2192 \u044c \u00b7 \`\` \u2192 \u044a \u00b7 y \u2192 \u044b \u00b7 shch/sch \u2192 \u0449 \u00b7 \\ trennt (s\\h, x\\h, l\\lh, k\\k')`,
  kbd: `| → Ӏ (k|, p|, t|, ts|, ch| → кӏ, пӏ, тӏ, цӏ, чӏ) · ' → ь · " → ъ · q → къ · x → х`,
  xal: `ä/ae → ә · ö/oe → ө · ü/ue → ү · ng/ñ → ң · h → һ · dj → җ · y → ы · e → э am Wortanfang`,
  kv: `ö/oe → ӧ · ï/i: → і · i → и · y → ы · e → э am Wortanfang`,
  udm: `ö/oe → ӧ · ï/i: → ӥ · dz → ӟ · dzh → ӝ · dch → ӵ · y → ы · e → э am Wortanfang`,
  mhr: `ä/ae → ӓ · ö/oe → ӧ · ü/ue → ӱ · ng/ñ → ҥ · y → ы · e → э am Wortanfang`,
  sah: `e → э · ye → е · gh → ҕ · ng/ñ → ҥ · ö/oe → ө · ü/ue → ү · h → һ · y/ı → ы · ' → ь (d' → дь, n' → нь)`,
  bua: `e → э · ye → е · ö/oe → ө · ü/ue → ү · h → һ · y → ы · ya/yu/yo → я/ю/ё`,
  tyv: `e → э · ye → е · ng/ñ → ң · ö/oe → ө · ü/ue → ү · y → ы`,
  alt: `j → ј · ĭ → й · ng/ñ → ҥ · ö/oe → ӧ · ü/ue → ӱ · y → ы · e → э am Wortanfang`,
  kjh: `gh → ғ · ç → ӌ · ng/ñ → ӈ · ö/oe → ӧ · ü/ue → ӱ · ï/i: → і · i → и · j → й · y → ы`,
  cnr: `wie Serbisch (c → ц, č ć š ž đ oder ch, sh, zh, dj · lj, nj, dž) · ś → с́ · ź → з́ (Buchstabe mit kombinierendem Akut)`,
  cu: `Umschrift der Slawistik: ě → ѣ · ę → ѧ · ǫ → ѫ · ję → ѩ · jǫ → ѭ · ja → ꙗ · je → ѥ · ju → ю · ŭ → ъ · ĭ → ь · y → ы · u → ѹ · ï/i: → і · ü → ѵ · ō/w → ѡ · θ/th → ѳ · dz → ѕ · št/sht → щ · ch/x → х · ks → ѯ · ps → ѱ · č š ž → ч ш ж`,
  rue: `wie Ukrainisch (y → и, i → і, yi/ji → ї, ye → є, h → г, g → ґ) · y:/ŷ → ы · yo/jo → ё · eh → э · " → ъ`,
  rsk: `wie Ukrainisch, aber i → и (kein і) · yi/ji → ї · ye → є · h → г · g → ґ · ' → ь · '' → ’`,
  lez: `gh → гъ · h → гь · q → къ · kj → кь · xq → хъ · xj → хь · | → Ӏ (k| p| t| ts| ch| = кӏ пӏ тӏ цӏ чӏ) · ü/ue → уь · y → ы · j → й`,
  dar: `gh → гъ · h → гь · g| → гӏ · q → къ · kj → кь · xq → хъ · xj → хь · x| → хӏ · | → Ӏ (k| p| t| ts| ch|) · y → ы · j → й`,
  lbe: `gh → гъ · h → гь · g| → гӏ · q → къ · kj → кь · xq → хъ · xj → хь · x| → хӏ · | → Ӏ (k| p| t| ts| ch|) · Doppelbuchstaben (kk pp tt) wie getippt · y → ы · j → й`,
  agx: `gh → гъ · h → гь · g| → гӏ · q → къ · kj → кь · xq → хъ · xj → хь · x| → хӏ · | → Ӏ (k| p| t| ts| ch|) · dj → дж · Doppelbuchstaben (kk pp tt cc) wie getippt · ü/ue → уь · y → ы · j → й`,
  rut: `gh → гъ · h → гь · g| → гӏ · q → къ · kj → кь · xq → хъ · xj → хь · | → Ӏ (k| p| t| ts| ch| a| u| y| = кӏ пӏ тӏ цӏ чӏ аӏ уӏ ыӏ) · dz → дз · dj → дж · ü/ue → уь · y → ы · j → й`,
  tab: `ä/ae → аь · gh → гъ · h → гь · q → къ · xq → хъ · xj → хь · | → Ӏ (k| p| t| ts| ch|) · Doppelbuchstaben (kk tt cc) wie getippt · y → ы · j → й`,
  nog: `ae/ä → аь · oe/ö → оь · ue/ü → уь · gh → гъ · q → къ · ng/ñ → нъ · y → ы · j → й · eh → э`,
  crh: `gh/ğ → гъ · q → къ · ng/ñ → нъ · dj → дж · ç → ч · ş → ш · ı → ы · y → ы · j → й · ö und ü werden je nach Wort о/ё bzw. у/ю geschrieben (direkt tippen: yo, yu)`,
  cjs: `gh → ғ · q → қ · ng/ñ → ң · oe/ö → ӧ · ue/ü → ӱ · y → ы · j → й`,
  inh: `Wie Tschetschenisch, gleiche Karte ohne Ausnahme (auch \u043e\u044c, \u0443\u044c, \u044e\u044c, obwohl das Alphabet nur \u0430\u044c und \u044f\u044c f\u00fchrt) \u00b7 q \u2192 \u043a\u0445 \u00b7 q' \u2192 \u043a\u044a \u00b7 kh ph th gh c' ch' \u2192 \u043a\u04c0 \u043f\u04c0 \u0442\u04c0 \u0433\u04c0 \u0446\u04c0 \u0447\u04c0 \u00b7 h \u2192 \u0445\u04c0 \u00b7 j \u2192 \u04c0 \u00b7 xh \u2192 \u0445\u044c \u00b7 x \u2192 \u0445 \u00b7 ae oe ue \u2192 \u0430\u044c \u043e\u044c \u0443\u044c (auch \u00e4 \u00f6 \u00fc) \u00b7 e \u2192 \u044d am Wortanfang und nach Vokal, sonst \u0435 \u00b7 ie \u2192 \u0435 \u00b7 y \u2192 \u0439 \u00b7 ya yu yo ye \u2192 \u0439\u0430 \u0439\u0443 \u0439\u043e \u0439\u0435 \u00b7 ya_ yu_ yo_ \u2192 \u044f \u044e \u0451 \u00b7 ii \u2192 \u0438\u0439 \u00b7 qq qq' \u2192 \u043a\u043a\u0445 \u043a\u043a\u044a \u00b7 \u0131 \u2192 \u044b \u00b7 \` \u2192 \u044c \u00b7 \`\` \u2192 \u044a \u00b7 \\ trennt (k\\h)`,
  abq: `Buchstaben einzeln: " → ъ · ' → ь · | → Ӏ · w → в (Labialisierung) · dz → дз · dzh → дж · x → х · Beispiele: g" g' g| = гъ гь гӏ · k" k' k| = къ кь кӏ · x" x' x| = хъ хь хӏ`,
  krc: `gh → гъ · q → къ · dj → дж · ö → ё · ng → нг · e → э am Wortanfang · j → й · y → ы`,
  kum: `gh → гъ · h → гь · q → къ · ö/oe → оь · ü/ue → уь · ng → нг · e → э am Wortanfang · j → й · y → ы`,
  dng: `ä/ae → ә · dj → җ · ng/ñ → ң · w/ŭ → ў · ü/ue → ү · y → ы · j → й · Rückstrich trennt (Dun\\gan = Дунган)`,
  evn: `ng/ñ → ӈ · e → э am Wortanfang · ya/yu/yo → я/ю/ё · y → ы · j → й`,
  mrj: `ä/ae → ӓ · ö/oe → ӧ · ü/ue → ӱ · ÿ/y: → ӹ · y → ы · j → й · jo/ja usw. = йо/йа · yo/ya = ё/я · e → э am Wortanfang`,
  myv: `wie Russisch (Ersja nutzt nur das russische Alphabet): c → ц · e → э am Wortanfang · ye/je → е · ' → ь · " → ъ`,
  mdf: `wie Russisch (Mokscha nutzt nach der Reform von 1993 die 33 russischen Buchstaben; ä wird je nach Position я oder э geschrieben, z. B. кяль): c → ц · e → э am Wortanfang · ya → я · ye/je → е · ' → ь · " → ъ`,
  ckt: `q → ӄ · ng/ñ → ӈ · lh/ḷ → ԓ · \` → ʼ (Glottisverschluss, auch ъ " und ь ') · y → ы · eh → э · ya/yu/yo/ye → я/ю/ё/е · j → й · e → э am Wortanfang`,
  kmr: `ä/ə/ae → ә · ö/oe → ӧ · q → ԛ · w → ԝ · h → һ · x → х · c → ц · y/j → й · \` setzt einen Apostroph hinter den Buchstaben (g\` k\` p\` r\` t\` ch\` → г' к' п' р' т' ч')`,
  xmf: `wie Georgisch (Ejektive t' k' p' ts' ch' oder T K P Ts Ch · q → ყ) · y → ჲ · ə → ჷ · ʔ/ɔ → ჸ`,
  sva: `wie Mingrelisch (y → ჲ · ə → ჷ · ʔ/ɔ → ჸ) · f → ჶ · qh → ჴ · ē → ჱ · w → უ̂ · Umlaut ä ö ü (oder a~ o~ u~) → ა̈ ო̈ უ̈ · Länge ā ī ō ū (oder a_ e_ i_ o_ u_) → ა̄ ე̄ ი̄ ო̄ უ̄ · ə_ → ჷ̄ · Länge mit Umlaut ǟ ȫ ǖ → ა̄̈ ო̄̈ უ̄̈ (Diakritika werden im Swanischen meist nicht geschrieben)`,
  mol: `rumänische Eingabe (ă â î ș ț, auch ş ţ) · ă → э · â/î → ы · ș → ш · ț → ц · ce/ci → че/чи · ge/gi → ӂе/ӂи · che/chi → ке/ки · ghe/ghi → ге/ги · ea → я (nach Konsonant) · ia → я, am Wortende ия · ie → ье (nach Konsonant), е (nach Vokal), ие am Wortende · iu am Wortanfang → ю · i am Wortende → ь (nach Konsonant, mehrsilbig), й (nach Vokal), ий bei ii · i zwischen Vokalen → й · Näherung nach den Regeln der Transnistrien-Schreibung`,
  tk: `j → җ · ž/zh → ж · ň/ng → ң · ö → ө · ü → ү · ä → ә · h → һ · x → х · y → ы · ý → й · ýa/ýu/ýo/ýe → я/ю/ё/е · ç → ч · ş → ш`,
  kaa: `ä → ә · gh → ғ · q → қ · ng/ñ → ң · ö → ө · ü → ү · w → ў · h → ҳ · x → х · y → й · ı → ы · j → ж`,
  ug: `ä → ә · gh → ғ · q → қ · ng/ñ → ң · ö → ө · ü → ү · h → һ · x → х · y → й · ı → ы · j → ж`,
  si: `Vokale: a aa ae aae i ii u uu ru ruu e ee ai o oo au (als Anlaut eigene Buchstaben, sonst Vokalzeichen) · Konsonanten (Groß-/Kleinschreibung zählt): k kh g gh · c ch j jh · T Th D Dh N (Retroflexe) · t th d dh n · p ph b bh m · y r l v/w · sh ශ · Sh ෂ · s h L ළ f · ṅ ඞ · ny ඤ · gn ඥ · Prenasalisierte: ng ඟ · nj ඦ · nD ඬ · nd ඳ · mb ඹ (n\\\\d trennt) · M ං (Anusvara) · H ඃ (Visarga) · Konsonant ohne Vokal bekommt Hal (්) · vor r und y entstehen Rakaransaya und Yansaya (kra → ක්‍ර) · + erzwingt eine Ligatur (k+Sha → ක්‍ෂ) · Ziffern bleiben unverändert · \\\\ trennt`,
  bo: `Wylie-Umschrift: k kh g ng · c ch j ny · t th d n · p ph b m · ts tsh dz · w zh z ' · y r l sh s h · a (= ཨ) · Sanskrit: T Th D N Sh · Vokale: i u e o (a = inhärent, ohne Zeichen) · ai au A I U (lang) · M ཾ · H ཿ · Stapel: Vorsilben (g d b m '), Überbuchstaben (r l s) und Unterbuchstaben (y r l w) setzt der Konverter nach den Regeln der tibetischen Rechtschreibung selbst (bkra → བཀྲ, rgya → རྒྱ, lha → ལྷ) · + erzwingt einen Stapel (pad+me → པདྨེ, k+Sha → ཀྵ) · . schreibt zwei Konsonanten nebeneinander · Leerzeichen zwischen Silben → Tsheg ་ · / → ། · // → །། · @ # → ༄ ༅ · _ → Leerzeichen · Ziffern → ༠–༩`,
  chr: `Silben: a e i o u v (v = Nasallaut) · tsa/ja → Ꮳ · tla → Ꮭ · dla → Ꮬ · gwa/kwa/qua → Ꮖ · ka → Ꭷ, ke ki … = ge gi … · hna → Ꮏ · einzelnes s → Ꮝ`,
  cr:  `Plains Cree: aa/â · ii/î · oo/ô · e/ê (immer lang) · Endzeichen p t k c m n s y h w · pwa, kwe … = Silbe + Punkt (ᐧ) · \\\\ trennt (p\\\\a → ᑊᐊ)`,
  oj:  `Doppelvokal-Schreibung: aa ii oo e · b/p d/t g/k j/ch z/s zh/sh · gwe, mwa … = Silbe + Punkt (ᐧ) · Endzeichen für p t k ch m n s sh w · \\\\ trennt`,
  iu:  `Konsonanten: p t k g m n s l j v r q ng nng lh/ł · Vokale: i u a, lang ii uu aa · Endzeichen automatisch (nunavut → ᓄᓇᕗᑦ) · kk, ll ergeben Endzeichen + Silbe`,
  ko:  `Schreibung, nicht Aussprache: Anlaut, Vokal und Endkonsonant ergeben sich aus der Position · ' oder \\\\ trennt Silben (hanguk'eo → 한국어) · ng vor Vokal = n + g · kk tt pp ss jj = Doppelkonsonanten · k t p l am Silbenende = ㄱ ㄷ ㅂ ㄹ · Cluster: gs nj nh lg lm lb ls lt lp lh bs`,
  hira: `ha/wo/he schreiben die Partikeln は を へ · shi/si → し · chi/ti → ち · tsu/tu → つ · fu/hu → ふ · ji/zi → じ · kk ss tt pp → っ + Konsonant · n vor Vokal: n'a → んあ · ā ī ū ē ō = lange Vokale (ō → おう) · xa/la = kleine Kana (xtsu → っ, xya → ゃ) · thi → てぃ · - → ー · Leerzeichen bleiben erhalten, . und , am Wortende → 。 und 、`,
  kata: `Wie Hiragana · Längenstrich ー durch ā ī ū ē ō oder - · thi → ティ · dhi → ディ · twu → トゥ · fa fi fe fo → ファ フィ フェ フォ · va vi vu ve vo → ヴァ ヴィ ヴ ヴェ ヴォ · she che je → シェ チェ ジェ · wi we → ウィ ウェ`,
  tfng: `Alphabet ohne Großbuchstaben · gh/ɣ → ⵖ · sh/ch/c → ⵛ · č → ⵞ · ɛ/\` → ⵄ · gw kw → ⴳⵯ ⴽⵯ · Emphatische Laute: ḍ ḥ ṛ ṣ ṭ ẓ oder Großbuchstaben D H R S T Z innerhalb eines Wortes (am Wortanfang nur mit Sonderzeichen) · o → ⵓ · v → ⵠ · p → ⵒ`,
  gez: `Orden: ä/ae → 1. (ሀ) · u i a e ə o → 2.–7. · einzelner Konsonant = 6. Form (l → ል) · Vokal allein: a → አ, ' + Vokal → አ-Reihe (ኣ ኡ ኢ ኤ እ ኦ) · sh ch ny zh = ሸ ቸ ኘ ዠ · t' ch' ts' p' = ጠ ጨ ጸ ጰ · tz = ፀ · h' = ሐ · x = ኀ · sz = ሠ · \` = ዐ · qh kx (Tigrinya) · qw kw gw xw und lw mw rw sw … = labialisiert · . , ; ? am Wortende → ። ፣ ፤ ፧`,
  nko: `Alphabet, rechts nach links, Vokale als eigene Buchstaben · e → ߋ · ɛ → ߍ · o → ߏ · ɔ → ߐ · n vor Vokal → ߣ, sonst ߒ (auch n' und ŋ) · ny/ɲ → ߢ · gb/g → ߜ · ch/c → ߗ · j → ߖ · Töne: á → ߫ · à → ߬ · ǎ → ߭ · â → ߮ · ā → ߯ · Ziffern → ߀–߉ · , ! ? ; → ߸ ߹ ؟ ؛`,
  adlm: `Alphabet mit Groß- und Kleinbuchstaben, rechts nach links · bh/ɓ → 𞤇 · dh/ɗ → 𞤍 · yh/ƴ → 𞤎 · ny/ɲ → 𞤙 · nh/ŋ → 𞤜 · gb kp kh sh = eigene Buchstaben · aa → Buchstabe + Längenzeichen · ee ii oo uu → Buchstabe + Vokal-Längenzeichen · Ziffern → 𞥐–𞥙`,
  vai: `Silbenschrift: Konsonant + Vokal (a e i o u, e' oder ɛ = offenes e, o' oder ɔ = offenes o) · Konsonanten: h w p bh b mb kp mgb gb f v t th dh dhh l r d nd s sh z zh c(ch) j nj y k ngg g m n ny · Nasalsilben: han, kan … (n vor Nicht-Vokal) · n/ng allein → ꘋ · , . ? am Wortende → ꘍ ꘎ ꘏ · Ziffern → ꘠–꘩`,
  bam: `Silbenschrift: jede Taste ist ein Buchstabenname (a ka u ku ee ree tae o nyi i la pa rii riee leeee meeee taa ndaa njaem m suu mu shii si sheux seux kyee ket nuae nu njuae yoq shu yuq ya nsha keux peux …) · längere Namen haben Vorrang · . , ; : ? → ꛳ ꛵ ꛶ ꛴ ꛷`,
  osm: `Alphabet, links nach rechts · ' → 𐒀 (Hamza/Alef) · c → 𐒋 (ʕ) · x → 𐒄 (ħ) · kh sh dh = eigene Buchstaben · aa ee oo = lange Vokale (eigene Zeichen) · Ziffern → 𐒠–𐒩`,
  bass: `Alphabet, links nach rechts, Vokale tragen Tonzeichen · a e i o u · ɛ/e' · ɔ/o' (e = EE, ɛ = E, o = OO, ɔ = O) · Töne: á hoch · à tief · ā mittel · ǎ mittel-steigend · â fallend · ɓ/mb · ɖ/dh · ny · kp · gb · xw · hw · ch/c · h · r · . am Wortende → Bassa-Vah-Punkt (𖫵)`,
  gara: `Wolof-Schreibung als Eingabe: a e (ɛ) é (e) ë (ə) i o (ɔ) ó (o) u · Doppelvokal = lang · mb nd nj ng vor Vokal = prenasalisiert · Doppelkonsonant = Gemination · ñ/ny · ŋ · q v sh z mit Zusatzzeichen · Großbuchstaben = Großformen der Konsonanten · , ; ? → ، ؛ ؟ · Ziffern → 𐵀–𐵉 · Schreibrichtung rechts nach links`,
  cop: `Alphabet mit Groß- und Kleinbuchstaben · griechische Grundbuchstaben: a b g d e z i k l m n x o p r s t u/y · ē/e: → ⲏ · ō/o:/w → ⲱ · th ph kh ps = ⲑ ⲫ ⲭ ⲯ · koptische Zusatzbuchstaben: sh → ϣ · f → ϥ · q → ϧ · h → ϩ · j → ϫ · c/ch → ϭ · ti' → ϯ`,
  mnd: `Silbenschrift, rechts nach links · Tasten = Silben in lateinischer Lautung: e/ee = e · ɛ/e' = ɛ · o = o · ɔ/o' = ɔ · Nasalsilben auf n (min, man, mun …) · ":" hinter einer Silbe = LONG-Variante (lɛ:) · Ziffern 1–9 → 𞣇–𞣏 (keine Null) · bei doppelt vorhandenen Silben gilt nur das erste Zeichen`,
  med: `Alphabet mit Groß- und Kleinbuchstaben · eigene Zeichen: atiu · ai · oe · ny · hp · kp · yu · Ziffern → 𖺀–𖺉 · , . am Wortende → 𖺗 𖺘 · Großbuchstaben ergeben die Großformen`,
  mrc: `Abugida (Kursivschrift), rechts nach links · a e i o sind Vokalzeichen · einzelner Konsonant = Buchstabe mit inhärentem a: b p m n r l k q t d y w · ñ/ne · kh h s sh/š · te to ne se = eigene Buchstaben · sa2 = archaisches sa · \\\\ trennt (s\\\\e → sa + e)`,
  mrh: `Meroitische Hieroglyphen, rechts nach links · Eingabe wie bei der Kursivschrift · Varianten mit Ziffer: ba2 na2 ne2 ra2 sa2 ta2 te2 · a e i o · te to ne se · \\\\ trennt`,
  egy: `Manuel-de-Codage-Umschrift (Groß-/Kleinschreibung zählt): A ꜣ · i ỉ · y · a ꜥ · w b p f m n r h · H ḥ · x ḫ · X ẖ · s · S š · q k g t · T ṯ · d · D ḏ · z · Wörter: anx nfr ra nb nTr Htp imn Hr zA xpr mn ib · Gardiner-Codes wie A1, S34, Aa1, G43 sind einzelne Zeichen · - : * verbinden ohne Lücke · Zeichen stehen nebeneinander (keine Quadrate/Kartuschen) · Satzzeichen . , ; ! ? hinter einem Wort oder Code bleiben erhalten`,
  bay: `Tagalog-Schreibung: k g ng t d n p b m y r l w s h · a/e/i/o/u: e = i-Zeichen, o = u-Zeichen · ng ist ein Zeichen (n\\\\g trennt) · Endkonsonant = Silbe + Pamudpod (᜕) · nya = na + ya · c q f v z → k k p b s · , . → ᜵ ᜶`,
  hnn: `Wie Baybayin, aber Hanunó'o-Buchstaben · Endkonsonant = Silbe + Pamudpod (᜴) · e = i-Zeichen, o = u-Zeichen · , . → ᜵ ᜶`,
  buh: `Wie Baybayin, aber Buhid-Buchstaben · Endkonsonanten werden traditionell nicht geschrieben und hier weggelassen (kain → kai) · e = i-Zeichen, o = u-Zeichen · , . → ᜵ ᜶`,
  tbw: `Wie Buhid · Tagbanwa kennt kein ra (wird wie da geschrieben) und kein ha (h entfällt, der Vokal steht allein) · Endkonsonanten werden weggelassen · e = i-Zeichen, o = u-Zeichen · , . → ᜵ ᜶`,
  jv: `Hanacaraka: ha na ca ra ka da ta sa wa la pa dha ja ya nya ma ga ba tha nga · Vokale: i u é/è (Taling) o (Taling + Tarung) e/ê (Pepet) aa ii uu ai · Großbuchstaben K G C T N P B S und Ny ergeben die Murda-Formen · ky/gy … = Pengkal, kr/pr … = Cakra · ng r h am Silbenende → Cecak, Layar, Wignyan · übrige Konsonanten ohne Vokal → Pangkon · Ziffern → ꧐–꧙ · , . → ꧈ ꧉ · \\\\ trennt (n\\\\g)`,
  ban: `Aksara Bali: ha na ca ra ka da ta sa wa la ma ga ba nga pa ja ya nya · Vokale: i u é/è (Taling) o (Taling Tedung) e/ê (Pepet) aa ii uu ai · ng r h am Silbenende → Cecek, Surang, Bisah · Konsonanten ohne Vokal → Adeg-Adeg (Gantungan entsteht in der Schrift) · Sonderbuchstaben: kh gh ch jh th dh ph bh ś ṣ ṭ ḍ ṇ · Ziffern → ᭐–᭙ · , . → ᭞ ᭟`,
  sun: `Aksara Sunda: ka ga nga ca ja nya ta da na pa ba ma ya ra la wa sa ha, dazu fa va qa za xa kha sya · Vokale: i u é/è (Panaelaeng) o (Panolong) e/ê (Pamepet) eu (Paneuleung) · ng r h am Silbenende → Panyecek, Panglayar, Pangwisad · ky/pr/pl … → Pamingkal, Panyakra, Panyiku · übrige Konsonanten ohne Vokal → Pamaaeh · Ziffern → ᮰–᮹`,
  my: `Silbe = Konsonant + Medialen + Vokal + Endkonsonant + Ton · Konsonanten: k kh g gh ng · c ch j jh ny nny · tt tth dd ddh nn · t th d dh n · p ph b bh m · y r l w s h ll a · Medialen direkt nach dem Konsonanten: y → ျ · r → ြ · w → ွ · H (Großbuchstabe) → ှ · Vokale: aa ii uu i u e ai o au/aw · Endkonsonant nur vor Konsonant oder Wortende: ng ny k c t n p m s (+ Asat) · ' → ့ · : → း · M (Großbuchstabe nach Silbe) → ံ · + → Stapelzeichen · , . → ၊ ။ · Ziffern → ၀–၉ · \\\\ trennt`,
  km: `Groß-/Kleinschreibung wählt die Reihe: erste Reihe k kh ch chh dd tth t th b ph s h ll q(អ) · zweite Reihe K Kh Ng J Jh Ny Dd Tth Nn T Th N P Ph M Y R L V · Vokalzeichen: aa i ii oe oee u uu ua aoe oea ie e ae ai ao au (a und o schreiben nichts) · _ vor einem Konsonanten → Subskript (s_Rii → ស្រី) · @ → ំ · : → ះ · ' → ់ · \` → ៉ · ^ → ៊ · ~ → ៍ · . am Wortende → ។ · Ziffern → ០–៩ · q + Vokal ergibt unabhängige Vokale (អ + Zeichen)`,
  ntl: `Kleinbuchstaben = hohe, Großbuchstaben = tiefe Konsonantenklasse (k ᦂ / K ᦅ) · Konsonanten: q k x ng ts s y t th n p ph m f v l h d b kv xv sw · Vokale: aa ii/i u uu oa ue aay uy oy oay uey iy (hinter dem Konsonanten) · e ae o ay werden automatisch VOR den Konsonanten gesetzt (visuelle Reihenfolge) · a schreibt nichts · Endkonsonant (v ng n m k d b) nur vor Konsonant oder Wortende · ^ → ᧈ · ~ → ᧉ · Ziffern → ᧐–᧙ · \\\\ trennt (k\\\\v)`,
  tth: `Eingabe in logischer Unicode-Reihenfolge, Groß-/Kleinschreibung = Tonklasse: hoch k kh kx c ch t th p ph f s sh ss h y · tief K Kx Kh C S Ch T Th P F Ph Y H · neutral ng ny n b m r l w ll q(ᩋ) · Pali: tt tth dd ddh nn · _ + Konsonant → Sakot + Subskript (T_Th → ᨴ᩠ᨵ) · *r *l → Medial ra/la · Vokale: a aa aA a' i ii ue uue u uu o oa oA oy e ae oo ai ay · Töne: ^ ᩵ · ~ ᩶ · ^^ ᩷ · ~~ ᩸ · @ → ᩴ · Ziffern → ᪐–᪙ · \\\\ trennt`,
  he: `Konsonanten (Groß-/Kleinschreibung zählt): ' א · b ב · g ג · d ד · h ה · w/v ו · z ז · H ח · T ט · y י · k/kh כ · l ל · m מ · n נ · s ס · \` ע · p/f פ · C/ts צ · q ק · r ר · sh שׁ · ś שׂ · S ש (ohne Punkt) · t ת · Endformen ך ם ן ף ץ am Wortende automatisch · Punkte: a ַ · A ָ · e ֶ · E ֵ · i ִ · o ֹ · u ֻ · : ְ (Schwa) · * ּ (Dagesch) · - ־ (Maqaf) · rechts nach links`,
  syr: `Konsonanten wie Hebräisch (' b g d h w z H T y k l m n s \` p S q r sh t, Groß-/Kleinschreibung zählt) · Vokalzeichen (westsyrisch): a ܰ · o ܳ · e ܶ · i ܺ · u ܾ · . → ܂ · , → ، · rechts nach links, verbundene Buchstabenformen erzeugt der Browser`,
  thaa: `Konsonanten: h sh n r b lh k v m f dh th l g gn s d z t y p j ch · Lehnbuchstaben (Groß-/Kleinschreibung zählt): Th H kh Dh Z Sh S D T Zh A Gh q w N · Vokalzeichen (Fili): a aa i ee u oo e ey o oa · Konsonant ohne Vokal bekommt Sukun · ' = Alifu + Sukun (raa'je → ރާއްޖެ) · Vokal allein steht auf Alifu · , ; ? → ، ؛ ؟ · rechts nach links`,
  sam: `Konsonanten (Groß-/Kleinschreibung zählt): ' b g d h w z H T y k l m n s \` p C q r sh t · rechts nach links · Vokalzeichen und Satzzeichen sind nicht eingebaut`,
  man: `Konsonanten (Groß-/Kleinschreibung zählt): ' b g d h w z H T y k l m n s \` p C q r sh t · rechts nach links · Sonderbuchstaben (Dushenna, Kad, Ain) und Zeichen sind nicht eingebaut`,
  phn: `Konsonanten (Groß-/Kleinschreibung zählt): ' b g d h w z H T y k l m n s \` p C q r sh t · rechts nach links · Zahlzeichen und Worttrenner nicht eingebaut`,
  uga: `Keilschrift-Alphabet, links nach rechts · 'a b g x(ḫ) d h w z H(ḥ) T(ṭ) y k sh l m dh(ḏ) n Z(ẓ) s \` p C(ṣ) q r th(ṯ) gh(ġ) t · 'i 'u ss = Zusatzzeichen · | → Worttrenner 𐎟`,
  peo: `Silben- und Wortzeichen, links nach rechts · Tasten = Zeichennamen: a i u ka ku ga gu xa ca ja ji ta tu da di du tha pa ba fa na nu ma mi mu ya va vi ra ru la sa za sha ssa ha · Wortzeichen: auramazdaa auramazdaa2 auramazdaaha xshaayathiya dahyaaush dahyaaush2 baga buumish · / → Worttrenner`
});

Object.assign(NOTES, {
  sib: `Sibe (Xibe), Möllendorff-artige Umschrift: a ᠠ · e ᡝ · i ᡞ · o ᠣ · u ᡠ · ū/v ᡡ · n ᠨ · ng ᡢ · k ᡣ · g ᡤ · h ᡥ · b ᠪ · p ᡦ · s ᠰ · š/sh ᡧ · t ᡨ · d ᡩ · l ᠯ · m ᠮ · c ᡱ · j ᡪ · y ᠶ · r ᡰ · f ᡫ · w ᠸ · Zeichen für Lehnwörter: g' ᡬ · h' ᡭ · ts' ᡮ · ts ᡮᡟ · dz ᡯ · ž/zh ᡲ · sy ᠰᡟ · ï ᡟ · Die Zuordnung folgt den Unicode-Namen des Sibe-Blocks, keine geprüfte Orthografie · Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 bis ~4 = Variantenwähler · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → ᠂ ᠃ ᠄ · Ziffern → ᠐–᠙ · \\\\ trennt · Die Ausgabe läuft senkrecht, Zeilen von links nach rechts`,
  tod: `Todo (Oiratisch), lateinische Umschrift: a ᠠ · e ᡄ · i ᡅ · o ᡆ · u ᡇ · oe/ö ᡈ · ue/ü ᡉ · lange Vokale als Doppelbuchstaben (aa, ee, ii, oo, uu, oeoe/öö, ueue/üü) = Vokal + Längenzeichen ᡃ · n ᠨ · ng ᡊ · b ᡋ · p ᡌ · q/x ᡍ · g ᡎ · gh/γ ᡘ · m ᡏ · l ᠯ · s ᠰ · sh/š ᠱ · t ᡐ · d ᡑ · ch/č ᡒ · j ᡓ · ts ᡔ · y ᡕ · r ᠷ · w ᡖ · k ᡗ · h ᡙ · ji ᡚ · ni ᡛ · dz ᡜ · Die Zuordnung folgt den Unicode-Namen des Todo-Blocks, keine geprüfte Orthografie · Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 bis ~4 = Variantenwähler · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → ᠂ ᠃ ᠄ · Ziffern → ᠐–᠙ · \\\\ trennt · Die Ausgabe läuft senkrecht, Zeilen von links nach rechts`,
});


Object.assign(EXAMPLES, {
  run: ["ek hlewagastiz holtijaz horna tawido",
       "futhark. runar, ansuz, ingwaz",
       "f u th a r k g w h n i j ï p z s t b e m l ng d o, x v y c q þ . :"],
  run2: ["sigmundr risti runar",
       "thorr ok oðinn. kristr hjalpi sal hans",
       "f u th o r k h n i a s t b m l ʀ, x ng æ ð . :"],
  fuh: ["hwaet we gardena",
       "ic eom englisc. faeder ure thu the eart on heofonum",
       "f u th o r c g w h n i j eo p x s t b e m l ng oe d a ae y ea io q k st"],
  ogam: ["<maqi mucoi>",
       "<bretan>",
       "<a b c d e f g h i l m n o p q r s t u z ng> <ea oi ui ia ae>"],
  got: ["atta unsar thu in himinam",
       "weihnai namo thein. hwas hwa hwan",
       "a b g d e q z h th i k l m n j u p r s t w f x hw o"],
  ital: ["mi larthia",
       "velthur arnth. mi avile",
       "a b c d e v z h th i k l m n ś o p sh q r s t u x ph kh f"],
  glag: ["slovo. glagolica",
       "mati. Slava",
       "a b v g d e zh dz z i ï dj k l m n o p r s t u f h c ch sh sht ŭ ĭ ě yu ę ǫ th y"],
  linb: ["wa-na-ka. po-ti-ni-ja",
       "ko-no-so. pu-ro. a-na-ka-te",
       "a e i o u da de di do du"],
  phags: ["bod. ma ni pad me hum",
       "ka kha ga nga ca cha ja nya",
       "ta tha da na pa pha ba ma tsa tsha dza wa zha za ya ra la sha sa ha, a i u e o ee ' | ||"],
  olck: ["johar. santali",
       "ol cikic",
       "a aa i u e o t g ng l k j m w s h ny r c d nn y p dd n rr tt b v x, 0123456789 | ||"],
  dsrt: ["hello wurld",
       "Dhe kwik braun foks",
       "ee ei ah aw oh oo i e a o u ü ai ow oi ew, p b t d ch j k g f v th dh s z sh zh h m n ng l r w y c"],
  fa: ["salâm, Hâl-e shomâ cheToor ast?",
       "irân keshvar-e zibâyi ast. man ketâb dust dâram",
       "b p t th j ch H kh d dh r z zh s sh S D T Z ` gh f q k g l m n v h y '"],
  ur: ["assalām `alaikum, āp kaise haiñ?",
       "maiñ urdū paṛhtā hūñ. kitāb mez par hai",
       "b p t ṭ ṯ j ch H kh d ḍ ẕ r ṛ z zh s sh S Z T D ` gh f q k g l m n ñ v h y"],
  ps: ["salām, tsanga yey?",
       "za paxto zhaba xkaar. kor dzoi mor plār",
       "ṭ ḍ ṛ ṇ ts dz x ǵ g"],
  ckb: ["silaw, çonî?",
       "kurdistan welatî min e. řoj ławe jiyan ê",
       "b p t c ç H x d r ř z j s ş S D T Z ` ẍ f v q k g l ł m n h w y '"],
  bopo: ["ni3 hao3, zhong1guo2. wo3 ai4 ni3.",
       "nǐ hǎo, zhōngguó. pu3tong1hua4 xie4xie5",
       "b p m f d t n l g k h j q x zh ch sh r z c s, a o e ê ai ei ao ou an en ang eng er yi wu yu, lü4 nv3 nüe4 ju3 qu4 xu1 zhi1 ci2 si3 xi'an"],
  lisu: ["lisu. ba pa da ta ga ka",
       "lisu^1 lisu^2 lisu^3, ^4 ^5 ^6.",
       "b p ph d t th g k kh j c ch dz ts tsh m n l s zh z ng h x hh f w sh y gh, a ae e eu i o oe u ue uh"],
});
Object.assign(NOTES, {
  run: `Älteres Futhark: f ᚠ · u ᚢ · th/þ ᚦ · a ᚨ · r ᚱ · k/c/q ᚲ · g ᚷ · w/v ᚹ · h ᚺ · n ᚾ · i ᛁ · j/y ᛃ · ï ᛇ · p ᛈ · z ᛉ · s ᛊ · t ᛏ · b ᛒ · e ᛖ · m ᛗ · l ᛚ · ng ᛜ · d ᛞ · o ᛟ · . ᛫ · : ᛬ · x ᚲᛊ · Eingabe ist die übliche lateinische Umschrift, keine Rechtschreibung · Zusatzrunen sind nicht enthalten`,
  run2: `Jüngeres Futhark (langzweigige Runen der Wikingerzeit): f ᚠ · u/v/w/y ᚢ · th/þ/ð ᚦ · o/ǫ/ą ᚬ · r ᚱ · ʀ/ŕ ᛦ · k/g/c/q ᚴ · h ᚼ · n ᚾ · i/e/j ᛁ · a/æ/ä ᛅ · s/z ᛋ · t/d ᛏ · b/p ᛒ · m ᛘ · l ᛚ · . ᛫ · : ᛬ · x ᚴᛋ · ng ᚾᚴ · Die 16 Runen decken viele Laute zusammen ab (k/g, t/d, b/p, i/e, u/o), die Schreibung ist daher mehrdeutig · ʀ (oder ŕ) ergibt die Rune Yr ᛦ · Kurzzweig- und gepunktete Runen sind nicht enthalten · Die Zuordnung ist eine pragmatische Transliteration, keine geprüfte Rechtschreibung`,
  fuh: `Angelsächsisches Futhorc: f ᚠ · u ᚢ · th/þ/ð ᚦ · o ᚩ · r ᚱ · c ᚳ · k ᛣ · g ᚷ · w ᚹ · h ᚻ · n ᚾ · i ᛁ · j ᛄ · eo ᛇ · p ᛈ · x ᛉ · s ᛋ · t ᛏ · b ᛒ · e ᛖ · m ᛗ · l ᛚ · ng ᛝ · oe/œ ᛟ · d ᛞ · a ᚪ · æ/ae ᚫ · y ᚣ · ea ᛠ · io ᛡ · q ᛢ · st ᛥ · . ᛫ · : ᛬ · c → ᚳ, k → Calc ᛣ · Die Eingabe folgt der üblichen Umschrift des Altenglischen, ich habe sie nicht anhand von Inschriften geprüft · Nordhumbrische Zusatzrunen sind nicht enthalten`,
  ogam: `Ogham: b ᚁ · l ᚂ · f/v ᚃ · s ᚄ · n ᚅ · h ᚆ · d ᚇ · t ᚈ · c/k ᚉ · q ᚊ · m ᚋ · g ᚌ · ng ᚍ · z ᚎ · r ᚏ · a ᚐ · o ᚑ · u/w ᚒ · e ᚓ · i/y/j ᚔ · ea ᚕ · oi ᚖ · ui ᚗ · ia ᚘ · ae ᚙ · p ᚚ · < und > setzen die Federmarken ᚛ ᚜ an Anfang und Ende · Die Schriftart zeichnet die Stammlinie · Für getrennte Buchstaben (e + a statt ea) setze \\ dazwischen`,
  got: `Gotisch: a 𐌰 · b 𐌱 · g 𐌲 · d 𐌳 · e 𐌴 · q 𐌵 · z 𐌶 · h 𐌷 · th/þ 𐌸 · i 𐌹 · k 𐌺 · l 𐌻 · m 𐌼 · n 𐌽 · j 𐌾 · u 𐌿 · p 𐍀 · r 𐍂 · s 𐍃 · t 𐍄 · w 𐍅 · f 𐍆 · x 𐍇 · hw/ƕ 𐍈 · o 𐍉 · Eingabe in der üblichen Umschrift, die Schreibung der Wulfila-Bibel habe ich nicht geprüft · Zahlzeichen sind nicht enthalten`,
  ital: `Etruskisches Alt-Italisch: a 𐌀 · b 𐌁 · c/g 𐌂 · d 𐌃 · e 𐌄 · v/w 𐌅 · z 𐌆 · h 𐌇 · th/θ 𐌈 · i/y 𐌉 · k 𐌊 · l 𐌋 · m 𐌌 · n 𐌍 · ś 𐌎 · o 𐌏 · p 𐌐 · sh/š 𐌑 · q 𐌒 · r 𐌓 · s 𐌔 · t 𐌕 · u 𐌖 · x 𐌗 · ph/φ 𐌘 · kh/χ 𐌙 · f 𐌚 · Die Schrift wurde meist von rechts nach links geschrieben; die Ausgabe läuft hier von links nach rechts · Andere alt-italische Alphabete (Oskisch, Umbrisch, Faliskisch) sind nicht eigens enthalten`,
  glag: `Glagolitisch (übliche Transliteration, nicht normiert): a ⰰ · b ⰱ · v ⰲ · g ⰳ · d ⰴ · e ⰵ · ž/zh ⰶ · dz ⰷ · z ⰸ · i ⰹ · ï ⰻ · đ/dj ⰼ · k ⰽ · l ⰾ · m ⰿ · n ⱀ · o ⱁ · p ⱂ · r ⱃ · s ⱄ · t ⱅ · u ⱆ · f ⱇ · h ⱈ · ô ⱉ · c ⱌ · č/ch ⱍ · š/sh ⱎ · št/sht ⱋ · ŭ ⱏ · ĭ ⱐ · ě ⱑ · ju/yu ⱓ · ę ⱔ · ǫ ⱘ · ję ⱗ · jǫ ⱙ · th/θ ⱚ · ý ⱛ · y ⱏⰹ · Großbuchstaben ergeben die großen Glagolica-Formen`,
  linb: `Linear B (mykenisch-griechische Silbenschrift): Eingabe als übliche Umschrift mit Bindestrichen (wa-na-ka, po-ti-ni-ja) · Silben: a a2 a3 au da de di do du dwe dwo e i ja je jo ju ka ke ki ko ku ma me mi mo mu na ne ni no nu nwa o pa pe pi po pte pu pu2 qa qe qi qo ra ra2 ra3 re ri ro ro2 ru sa se si so su ta ta2 te ti to tu twe two u wa we wi wo za ze zo · Bindestriche werden entfernt, | → Wortpunkt (𐄁) · Ideogramme und Zahlen sind nicht enthalten`,
  phags: `Phags-pa in tibetischer Umschrift: k ꡀ · kh ꡁ · g ꡂ · ng ꡃ · c ꡄ · ch ꡅ · j ꡆ · ny ꡇ · t ꡈ · th ꡉ · d ꡊ · n ꡋ · p ꡌ · ph ꡍ · b ꡎ · m ꡏ · ts ꡐ · tsh ꡑ · dz ꡒ · w ꡓ · zh ꡔ · z ꡕ · ' ꡖ · y ꡗ · r ꡘ · l ꡙ · sh ꡚ · s ꡛ · h ꡜ · a ꡝ · i ꡞ · u ꡟ · e ꡠ · o ꡡ · q ꡢ · x ꡣ · f ꡤ · gg ꡥ · ee ꡦ · tt ꡩ · tth ꡪ · dd ꡫ · nn ꡬ · | ꡶ · || ꡷ · Der Vokal a ist nach einem Konsonanten eingeschlossen (ka → ꡀ) und wird nur am Silbenanfang oder nach \\ als Buchstabe ꡝ geschrieben · | und || → Shad ꡶ ꡷ · Phags-pa wurde traditionell senkrecht geschrieben, hier läuft die Ausgabe waagerecht · Die Zuordnung ist vereinfacht und nicht von Fachleuten geprüft, die Mongolisch- und Chinesisch-Verwendung ist nicht abgebildet`,
  olck: `Ol Chiki (Santali): a ᱚ · t ᱛ · g ᱜ · ng/ŋ ᱝ · l ᱞ · aa/ā ᱟ · k ᱠ · j ᱡ · m ᱢ · w ᱣ · i ᱤ · s ᱥ · h ᱦ · ny/ñ ᱧ · r ᱨ · u ᱩ · c ᱪ · d ᱫ · nn/ṇ ᱬ · y ᱭ · e ᱮ · p ᱯ · dd/ḍ ᱰ · n ᱱ · rr/ṛ ᱲ · o ᱳ · tt/ṭ ᱴ · b ᱵ · v ᱶ · x ᱷ · | ᱾ · || ᱿ · Ziffern 0–9 → ᱐᱑᱒᱓᱔᱕᱖᱗᱘᱙ · x steht für das Aspirationszeichen ᱷ, ṭ ḍ ṇ ṛ lassen sich auch als tt dd nn rr tippen (\\ trennt, wenn der Buchstabe wirklich doppelt vorkommt) · Die Zuordnung ist eine pragmatische Umschrift, die Santali-Rechtschreibung habe ich nicht geprüft`,
  dsrt: `Deseret (Phonetik des Englischen, keine feste Norm): ee 𐐨 · ei 𐐩 · ah 𐐪 · aw 𐐫 · oh 𐐬 · oo 𐐭 · i 𐐮 · e 𐐯 · a 𐐰 · o 𐐱 · u 𐐲 · ü 𐐳 · ai 𐐴 · ow 𐐵 · w 𐐶 · y 𐐷 · h 𐐸 · p 𐐹 · b 𐐺 · t 𐐻 · d 𐐼 · ch 𐐽 · j 𐐾 · k/c 𐐿 · g 𐑀 · f 𐑁 · v 𐑂 · th 𐑃 · dh 𐑄 · s 𐑅 · z 𐑆 · sh 𐑇 · zh 𐑈 · r 𐑉 · l 𐑊 · m 𐑋 · n 𐑌 · ng 𐑍 · oi 𐑎 · ew 𐑏 · Großgeschriebene Buchstaben ergeben die große Form · Die Zuordnung ist pragmatisch, ich habe sie nicht anhand historischer Quellen geprüft`,
    fa: `Persisch (Umschrift mit â): Groß-/Kleinschreibung zählt bei s t d z h (S ص, T ط, D ض, Z ظ, H ح) · Ezafe: -e am Wortende wird nicht geschrieben (Hâl-e shomâ → حال شما), -ye → ی · Kurzes a e o steht mitten im Wort nicht (ketâb → کتاب), am Wortanfang steht ا, am Wortende a e → ه und o → و · â/aa ist lang (ا, am Wortanfang آ), i und u gelten als lang (ی, و) · Ein Apostroph im Wort ergibt Madda oder Hamza-Träger (qor'ân → قرآن, sa'al → سأل, mas'ol → مسؤل, 'esm → إسم) · Tanwin: +an, +in, +un am Wortende (ketab+an → کتبًا) · Mit dem Schalter „Vokalzeichen setzen“ kommen Fatha, Kasra, Damma, Sukun und Schadda dazu (ketab → کِتَب, ketab-e → کِتَبِ) · \\ trennt Zeichen · Zahlen und , ; ? werden mitgewandelt · Die Zuordnung ist eine pragmatische Umschrift, nicht von Muttersprachlern geprüft`,
  ur: `Urdu (Umschrift mit ā): Groß-/Kleinschreibung zählt bei s t d z h (S ص, T ط, D ض, Z ظ, H ح) · Aspiration: bh ph th ṭh jh chh dh ḍh ṛh lh mh nh oder ʰ hinter jedem Konsonanten (kʰ → کھ, weil kh für خ steht) · ñ → ں · Kurzes a i u steht mitten im Wort nicht, langes ā ī ū (oder aa ii/ee uu/oo) schon · e/ai am Wortende → ے · Ein Apostroph im Wort ergibt Madda oder Hamza-Träger (mas'ul → مسؤل) · Tanwin: +an, +in, +un am Wortende (kitab+an → کتبًا) · Mit dem Schalter „Vokalzeichen setzen“ kommen Fatha, Kasra, Damma, Sukun und Schadda dazu (kitab → کِتَب) · Urdu wird in der Praxis in Nastaliq geschrieben, die Anzeige hier nutzt eine Naskh-Schrift · \\ trennt Zeichen · Zahlen und , ; ? werden mitgewandelt · Die Zuordnung ist eine pragmatische Umschrift, nicht von Muttersprachlern geprüft`,
  ps: `Paschto (Umschrift mit ā): Groß-/Kleinschreibung zählt bei s t d z h (S ص, T ط, D ض, Z ظ, H ح) · Besondere Buchstaben: x → ښ, ts → څ, dz → ځ, ǵ → ږ, g → ګ · Die Ringbuchstaben ټ ډ ړ ڼ entstehen mit ṭ ḍ ṛ ṇ oder tt dd rr nn · e → ې (wird immer geschrieben), ey → ۍ · Kurzes a i u steht mitten im Wort nicht, langes ā ī ū schon · Ein Apostroph im Wort ergibt Madda oder Hamza-Träger · Tanwin: +an, +in, +un am Wortende · Mit dem Schalter „Vokalzeichen setzen“ kommen Fatha, Kasra, Damma, Sukun und Schadda für kurzes a i u dazu · \\ trennt Zeichen · Zahlen und , ; ? werden mitgewandelt · Die Zuordnung ist eine pragmatische Umschrift, nicht von Muttersprachlern geprüft`,
  ckb: `Kurdisch (Sorani) in Hawar-Umschrift: Groß-/Kleinschreibung zählt bei s t d z h (S ص, T ط, D ض, Z ظ, H ح) · Vokale sind im Sorani immer Buchstaben (a → ا, e → ە, ê → ێ, î → ی, o → ۆ, u → و, û → وو), nur kurzes i steht mitten im Wort nicht · Am Wortanfang steht ئ vor dem Vokal, ' → ء/ئ · Tanwin: +an, +in, +un am Wortende (dil+in → دلٍ) · Mit dem Schalter „Vokalzeichen setzen“ kommen Kasra, Sukun und Schadda dazu (dil → دِل) · Madda und Hamza-Träger gibt es für Sorani nicht · \\ trennt Zeichen · Zahlen und , ; ? werden mitgewandelt · Die Zuordnung ist eine pragmatische Umschrift, nicht von Muttersprachlern geprüft`,
  bopo: `Eingabe ist Hanyu Pinyin, Ausgabe Bopomofo (Zhuyin): Töne mit Ziffern (ni3 hao3; 1 = ohne Zeichen, 2 ˊ, 3 ˇ, 4 ˋ, 5 = leichter Ton ˙ vor der Silbe) oder mit Tonzeichen (nǐ hǎo) · ü als ü, v oder u: (nü, nv, lüe, lve) · ' trennt Silben (xi'an) · Mehrere Silben ohne Trennzeichen werden vom Konverter zerlegt (zhongguo), das ist bei mehrdeutigen Folgen nicht immer richtig · zhi chi shi ri zi ci si → ㄓ ㄔ ㄕ ㄖ ㄗ ㄘ ㄙ ohne Vokal · ju qu xu → ㄐㄩ ㄑㄩ ㄒㄩ · , . ? ! ; am Wortende → ， 。 ？ ！ ； · Das ist eine Umschrift von Pinyin, keine Aussprachekontrolle`,
  lisu: `Lisu (Fraser-Alphabet), Umschrift nach den Unicode-Namen der Buchstaben: b ꓐ · p ꓑ · ph ꓒ · d ꓓ · t ꓔ · th ꓕ · g ꓖ · k ꓗ · kh ꓘ · j ꓙ · c ꓚ · ch ꓛ · dz ꓜ · ts ꓝ · tsh ꓞ · m ꓟ · n ꓠ · l ꓡ · s ꓢ · zh ꓣ · z ꓤ · ng ꓥ · h ꓦ · x ꓧ · hh ꓨ · f ꓩ · w ꓪ · sh ꓫ · y ꓬ · gh ꓭ · a ꓮ · ae ꓯ · e ꓰ · eu ꓱ · i ꓲ · o ꓳ · u ꓴ · ue ꓵ · uh ꓶ · oe ꓷ · Töne: ^1 bis ^6 → ꓸ ꓹ ꓺ ꓻ ꓼ ꓽ · , . → ꓾ ꓿ · Jeder Laut ist ein eigener Buchstabe (ba = ꓐ + ꓮ), die Lisu-Rechtschreibung habe ich nicht geprüft`
});

/* ---------- Beispiele und Hinweise für Sindhi und Shahmukhi (v68) ---------- */
Object.assign(EXAMPLES, {
  sd: ['salām! shukriyo. sindhī, pākistān.',
       'karāchī, lāṛkāṇo, ṭhaṭo, sindh.',
       'b b\u0324 bb bh p ph t th ṭ ṭh ṯ j jh j\u0308 jj ñ c chh ḥ x d dh d\u0324 dd ḍ ḍh ẕ r ṛ z s sh ṣ ẓ z\u0324 ʿ ġ f q k kh g gh gg ṅ l m n ṇ v h y'],
  pnb: ['salām! shukriyah. panjābī zabān.',
       'lāhor, panjāb, pākistān, amritsar, dost.',
       'b bh p ph t th ṭ ṭh ṯ j jh c chh ḥ x kh d dh ḍ ḍh ẕ r ṛ ṛh z zh s sh ṣ ẓ t\u0324 z\u0324 ʿ gh ġ f q k g l ḷ m n ṇ ñ v h ʰ y']
});
Object.assign(NOTES, {
  sd: `Sindhi (arabische Schrift), Umschrift nach Library of Congress mit ASCII-Alternativen des Indus-Roman-Sindhi: Konsonanten (Groß-/Kleinschreibung zählt bei s t d z h): b ب · b\u0324/bb ٻ · bh ڀ · p پ · ph ڦ · t ت · th ٿ · ṭ/tt ٽ · ṭh/thh ٺ · ṯ ث · j ج · jh جھ · j\u0308/jj ڄ · ñ/njn ڃ · c/ch/č چ · chh ڇ · ḥ/H ح · x/ḵ خ · d د · dh ڌ · d\u0324/dd ڏ · ḍ/d' ڊ · ḍh/dhh ڍ · ẕ ذ · r ر · ṛ/rr ڙ · z ز · s س · sh/š ش · ṣ/S ص · ẓ/D ض · t\u0324/T ط · z\u0324/Z ظ · \`/ʿ ع · ġ/g'/ghh غ · f ف · q ق · k ڪ · kh/khh/kk ک · g گ · gh گھ · gg/g\u0308 ڳ · ṅ/ngn ڱ · l ل · m م · n ن · ṇ/nn ڻ · v/w و · h ه · y ي · '/ʼ ء · ʰ ھ · lh لھ · mh مھ · nh نھ · kh steht hier für das behauchte ک (wie in der LoC-Tabelle), خ schreibt man x; der Indus-Roman-Sindhi verwendet kh dagegen für خ · Vokale: ā/aa آ/ا/ا · a ا/∅/ا · i ا/∅/ي · ī/ii/ee اي/ي/ي · u ا/∅/و · ū/uu/oo او/و/و · e/ai اي/ي/ي · o/au او/و/و · kurzes a i u wird mitten im Wort nicht geschrieben, langes ā ī ū schon · Ziffern ۰–۹ wie bei Urdu · Backslash trennt Buchstabenpaare (d\\h)`,
  pnb: `Shahmukhi (Punjabi in arabischer Schrift), Umschrift mit ā wie bei Urdu; einen amtlichen Umschriftstandard gibt es nicht: Konsonanten (Groß-/Kleinschreibung zählt bei s t d z h): b ب · p پ · t ت · ṭ ٹ · ṯ ث · j ج · c/ch/č چ · ḥ/H ح · x/ḫ خ · d د · ḍ ڈ · ẕ ذ · r ر · ṛ ڑ · z ز · zh/ž ژ · s س · sh/š ش · ṣ/S ص · ẓ/D ض · t\u0324/T ط · z\u0324/Z ظ · \`/ʿ ع · ġ غ · f ف · q ق · k ک · g گ · l ل · ḷ ࣇ · m م · n ن · ṇ ݨ · ñ ں · v/w و · h ہ · y ی · '/ʼ ء · Aspiration: bh ph th ṭh jh chh dh ḍh ṛh lh mh nh oder ʰ hinter jedem Konsonanten · kh کھ und gh گھ sind hier behaucht (im Urdu-Schema steht kh für خ, hier schreibt man x) · Vokale: ā/aa آ/ا/ا · a ا/∅/ا · i ا/∅/ی · ī/ii/ee ای/ی/ی · u ا/∅/و · ū/uu/oo او/و/و · e/ai اے/ی/ے · o/au او/و/و · kurzes a i u wird mitten im Wort nicht geschrieben, langes ā ī ū schon · Ziffern ۰–۹ · Backslash trennt Buchstabenpaare (d\\h)`
});

/* ---------- Beispiele und Hinweise für Bosnisch-Arabisch (Arebica) ---------- */
Object.assign(EXAMPLES, {
  bsar: ['Sva ljudska bića rađaju se slobodna i jednaka u dostojanstvu i pravima. Ona su obdarena razumom i sviješću i treba da jedno prema drugome postupaju u duhu bratstva',
         'Teheran je glavni i najveći grad Irana, sjedište Teheranske pokrajine i jedan od najvećih gradova svijeta',
         'a e i o u b c č ć d dž đ f g h j k l lj m n nj p r s š t v z ž']
});
Object.assign(NOTES, {
  bsar: `Bosnisch in Arebica, der arabischen Schrift für das Bosnische (Čauševićs Matufovica; heute historisch): Eingabe in der bosnischen Latinica · b ب · c ڄ · č/ch چ · ć ڃ · d د · dž/dzh ج · đ/dj ݗ · f ف · g غ · h ح · j ي · k ق · l ل · lj ڵ · m م · n ن · nj ݩ · p پ · r ر · s س · š/sh ش · t ت · v و · z ز · ž/zh ژ · Alle Vokale werden geschrieben: a آ am Wortanfang, sonst ا · e ە · i اٖى (Alif, darunter das Zeichen \u0656, dann ى; auch das Wort „i“ = und) · o ۉ · u ۆ · Die Buchstabentabelle und die Beispieltexte folgen der bosnischen Wikipedia-Seite zur Arebica; eine andere Schreibweise dort (مۉلٖىمۉ) setzt das Zeichen \u0656 direkt unter den vorigen Konsonanten · Ziffern ٠–٩ · Backslash trennt Buchstabenpaare (d\\ž ergibt د ژ statt ج)`
});

/* ---------- Beispiele und Hinweise für Belarussisch-Arabisch (Kitab) ---------- */
Object.assign(EXAMPLES, {
  bear: ['Jak majem bydła svajo hadavać: hod ad hodu ŭ čysty čaćvier u les pajdźi j vyrubaj lipavaje dreva i źdźiary łyka.',
         'I tuju holuju lipu ŭłažy ŭ dupło, tolki kab nie zamokła. A z tym łykam pajdźi dadomu i schavaj na vidu.',
         "b p v f m l ł n ń r h g ch č š ž dž dz dź d z ź s ś t tj c ć k kj j ŭ ' a e i o u y"]
});
Object.assign(NOTES, {
  bear: `Belarussisch in arabischer Schrift (Kitab, „Arabica“ der Lipka-Tataren), Eingabe in der Łacinka. Die Schrift war nie genormt; dies ist eine Näherung. Buchstaben nach den Tabellen der Wikipedia: b ب · p پ · v/ŭ/w و · f ف · m م · l/ł ل · n/ń ن · r ر · h ه · g غ · ch ح · č چ · š ش · ž ژ · dž ج · dz/dź ࢮ · d د · c ࢯ · ć س · j/y/i ی · ' ع · Weich/hart: z ض / ź ز · s ص / ś ث · t ط / tj ت · k ق / kj ك · als weich gilt auch z s t c k vor i (ia, ie, iu, io, i) · Vokale: o u ← و · i y j ← ی · a e werden nicht geschrieben, am Wortanfang steht ا als Träger · Vokalzeichen (Fatha, Damma, Kasra) und Sukun werden nicht gesetzt · Die Weichheitsregel vor i, die Behandlung von a e und die Ziffern ٠–٩ sind Annahmen, die Buchstabentabelle selbst ist belegt · Backslash trennt Buchstabenpaare (d\\z)`
});

/* ---------- Beispiele und Hinweise für IPA (Eingabe in X-SAMPA) ---------- */
Object.assign(EXAMPLES, {
  xs: ['"vIZ@n, "fA:D@r\\, SIp, TIn, DEn',
       'p_hEn t_Sa d_Zu k_pa t_s\\a b_<arU d_<arU J\\_<aro',
       'mB\\}_H ma_L ma_H_T ma_B_L ma_R_F ma<T> ma<BT> ma<HTH> |\\i:|\\i:|\\i O\\ !\\a =\\ |\\|\\a']
});
Object.assign(NOTES, {
  xs: `IPA, eingegeben in X-SAMPA (J. C. Wells, 1995). Groß- und Kleinschreibung zählt: S = ʃ, s = s · Backslash gehört zum Symbol (r\\ = ɹ, h\\ = ɦ) und ist hier kein Trenner · Der Bindestrich - trennt Symbole und erscheint nicht in der Ausgabe · Affrikaten: tS ergibt t und ʃ nebeneinander, t_S ergibt t͡ʃ mit Bindebogen · Zusatzzeichen folgen dem Symbol: _h ʰ, _0 ̥, _~ oder ~ ̃, _j oder ' ʲ, _w ʷ, : ː, " ˈ, % ˌ · Töne als Zusatzzeichen: _T _H _M _L _B, _R und _F, Konturen _H_T, _B_L, _R_F · Tonlinien in spitzen Klammern: <T> ˥ <H> ˦ <M> ˧ <L> ˨ <B> ˩, Folgen werden Buchstabe für Buchstabe aneinandergehängt (<HT> ergibt ˦˥, die Tabelle der Quelle nennt ˧˥) · <R> und <F> sind Gesamtanstieg und -abfall · Ziffern 1 bis 9 sind Vokale (1 ɨ, 2 ø, 3 ɜ, 4 ɾ, 5 ɫ, 6 ɐ, 7 ɤ, 8 ɵ, 9 œ) · I\\ ergibt ᵻ und U\\ ergibt ᵿ (nicht im IPA) · Mehrdeutig: _k, _m, _n sind Zusatzzeichen, nicht Bindebogen zwischen Buchstaben · Unverändert bleiben: < und > allein, _1 bis _6, *, / und alle Zeichen ohne X-SAMPA-Bedeutung · ! wird zu ꜜ und ^ zu ꜛ`
});

/* ---------- Beispiele und Hinweise für Westarmenisch ---------- */
Object.assign(EXAMPLES, {
  hyw: ["parew, inch' behs es? law em, shnorhagal em.",
        "Yerewan, Behyrut', P'ariz, Bak'u",
        "p b p' t d t' k g k' ts dz ts' ch j ch' kh gh zh sh rr eh e' oh ye u w &"]
});
Object.assign(NOTES, {
  hyw: `Westarmenisch in der klassischen Rechtschreibung, Eingabe nach der westarmenischen Aussprache in der Art der BGN/PCGN-Umschrift. Gegenüber dem Ostarmenischen sind die Verschlusslaute vertauscht: p ergibt բ, b ergibt պ, t ergibt դ, d ergibt տ, k ergibt գ, g ergibt կ, ts oder c ergibt ձ, dz ergibt ծ, j ergibt ճ, ch ergibt ջ · Aspirierte mit Apostroph oder Ersatzbuchstaben: p' oder ph ergibt փ, t' oder th թ, k' oder q ք, ts' oder c' ց, ch' չ · Vokale: e ե, eh oder ē է, e' oder ë oder ə ը, o ո, oh oder ô օ, u ու · w ergibt ւ, y յ, ye ե, & die Ligatur և · Es wird nach Buchstaben getippt: h ergibt հ und y յ, auch wenn յ am Wortanfang wie h gesprochen wird · Mit Backslash trennst du Kombinationen (t\\s ergibt դս statt ձ) · Die Zuordnung ist pragmatisch und nicht von Muttersprachlern geprüft`
});

/* ---------- Beispiele und Hinweise für Ottomanisch ---------- */
Object.assign(EXAMPLES, {
  ota: ['istānbūl, kitāb, ʿṡmānlī, merḥabā, ṣabāḥ.',
        'dastūr, ṭarīḳ, ḳalem, ġāzī, ẕikr, ʿaṣr, ẓarf',
        'b p t ṡ c ç ḥ ḫ d ẕ r z j s ş ṣ ḍ ṭ ẓ ʿ ġ f ḳ k g ñ l m n v h y ā ī ū'],
  otm: ['Türkçe, ʿṡmânlı, merḥabâ, İstanbul, kitâb, s.abâḥ.',
        'su, göz, k.uş, ev, ot, dost, o, ben',
        'ş ç ğ ı ö ü â î û ñ s.a d.a t.a z.a h.a k.a s_ z_ x']
});
Object.assign(NOTES, {
  ota: `Ottomanisch in arabischer Schrift, buchstabengetreue Umschrift (İslâm-Ansiklopedisi- und Library-of-Congress-Art), von rechts nach links. Konsonanten: b ب, p پ, t ت, ṡ ث, c ج, ç چ, ḥ ح, ḫ خ, d د, ẕ ذ, r ر, z ز, j ژ, s س, ş ش, ṣ ص, ḍ ض, ṭ ط, ẓ ظ, ʿ ع, ġ غ, f ف, ḳ ق, k ك, g گ, ñ ڭ, l ل, m م, n ن, v و, h ه, y ي, ' ء · ASCII-Ersatz: s_ ṡ, z_ ẕ, x ḫ, h. ḥ, s. ṣ, d. ḍ (auch ż), t. ṭ, z. ẓ, k. oder q ḳ, \` ʿ, ğ ġ, n~ ñ · Der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt; am Wortende nimm ṣ ḍ ṭ ẓ ḥ ḳ (Tasten über der Eingabe) · Vokale: ā ergibt ا (am Wortanfang آ), ī ي, ū و; a e ı i werden nur am Wortanfang als ا geschrieben, u o ö ü ergeben و (am Wortanfang او); Vokalzeichen und Sukun werden nicht gesetzt · Backslash trennt Kombinationen (d\\. statt d.) · Die Schrift war nie genormt, die Zuordnung ist eine Näherung und nicht von Muttersprachlern geprüft`,
  otm: `Ottomanisch in arabischer Schrift, Eingabe in modernem Türkisch (ş ç ğ ı ö ü, â î û), von rechts nach links. Das ist eine Näherung: Die osmanische Schreibung ist nicht aus der heutigen Aussprache ableitbar. Regeln: Konsonanten wie in der Umschrift (b p t c ç d r z j s ş f k g l m n v h y ğ); Vokale a e ı i werden mitten im Wort nicht geschrieben, am Wortanfang steht ا, am Wortende ergeben a und e ه, ı und i ي; o ö u ü ergeben و (am Wortanfang او); â ergibt ا, î ي, û و · Die Wahl zwischen den arabischen Konsonanten nimmt der Konverter nicht ab: Mit Punkt tippst du ص (s.), ض (d.), ط (t.), ظ (z.), ح (h.), ق (k.), mit Unterstrich ث (s_) und ذ (z_), dazu x خ, \` ع (z. B. \`a), ' ء, ñ oder n~ ڭ · Der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt; am Wortende nimm ṣ ḍ ṭ ẓ ḥ ḳ · Backslash trennt Kombinationen · Beispiele wie kitâb (كتاب) und merḥabâ (مرحبا) zeigen, dass lange Vokale und arabische Buchstaben von Hand gesetzt werden müssen · Nicht von Muttersprachlern geprüft`
});

/* ---------- Beispiele und Hinweise für Tsakonisch ---------- */
Object.assign(EXAMPLES, {
  tsa: ["Grou'sa na'mou e'nni ta Tsakw'nika.", "sh tsh t' k' p' tz' rz", "Tsakwnia', Lewni'dio, Pra'stos, Kosma's"],
  tsc: ["Grou'sa na'mou e'nni ta Tsakw'nika.", "sh tsh t' k' p' tz' rz nn ll", "Tsakwnia', Lewni'dio, Pra'stos, Kosma's"]
});
Object.assign(NOTES, {
  tsa: `Tsakonisch in griechischer Schrift, Laienschreibung mit Digraphen für Laute, die das Neugriechische nicht hat. Normale Buchstaben wie bei Neugriechisch (Akzent mit ' nach dem Vokal, w ω, ē η, y υ, u und ou ου, au und eu αυ und ευ, ēu ηυ). Kurztasten: sh σχ (ʃ), tsh τσχ (tʃ), t' τθ, k' κχ, p' πφ (behauchte Verschlusslaute), tz' τζ, rz ρζ (ergibt sich aus r und z). sh ist immer σχ; σ und η tippst du als sē · Es gibt keine amtliche Norm; die Schreibung folgt der Beschreibung bei Wikipedia und bei Nicholas · Nicht von Muttersprachlern geprüft`,
  tsc: `Tsakonisch in griechischer Schrift, Zeichen nach der Rechtschreibung von Thanasis Costakis (Kombinationszeichen auf griechischen Buchstaben). Normale Buchstaben wie bei Neugriechisch (u und ou ου, au und eu αυ und ευ, ēu ηυ). Kurztasten: sh σ̌ (ʃ), tsh σ̓ (tʃ), t' τ̔, k' κ̔, p' π̔ (behauchte Verschlusslaute), tz' τζ̌, nn ν̇ (n), ll λ̣ (l), rz ρζ · nn und ll werden immer so umgesetzt; für zwei einzelne ν oder λ trenne mit Backslash (n\\n) · Die Quellen weichen bei ν und λ untereinander ab; hier gilt die Tabelle der englischen Wikipedia (ν̇ = n, λ̣ = l) · Nicht von Muttersprachlern geprüft`
});
/* ---------- Beispiele und Hinweise für Jawi und Pegon ---------- */
Object.assign(EXAMPLES, {
  "jawi": [
    "api, padi, ikan, ubat, enam, éloq, méja.",
    "bahasa Melayu, kita, tiga, laut, main, buih, keenam, seorang",
    "wang, kembang, emaq, léwah, anak2, 12 3"
  ],
  "pegj": [
    "kaki, omah, tembung, kraton, mbah.",
    "nyuwun, dhuwur, indhonésia, anggota2, kai kau kaé kao kaê kaè kéi koi",
    "a i u é è o e ng ny dh th b c d f g h j k l m n p r s t w y"
  ],
  "pegs": [
    "imah, cai, kaki, pamajikan, urang sunda.",
    "basa sunda, hiji, dua, tilu",
    "a i u é è o e eu ng ny b c d f g h j k l m n p r s t w y"
  ]
});
Object.assign(NOTES, {
  "jawi": "Jawi: Malaiisch in arabischer Schrift, Eingabe in Rumi (lateinische Schreibung), von rechts nach links. Konsonanten: b ب, p ڤ, t ت, c چ, j ج, d د, r ر, z ز, s س, f ف, k ک, g ݢ, l ل, m م, n ن, w و, h ه, y ي, v ۏ, ng ڠ, ny ڽ, sy ش, kh خ, gh غ, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع (der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt) · Vokale nach den üblichen Regeln der Schreibung: a steht am Wortanfang als ا, mitten im Wort in offener Silbe als ا und in geschlossener gar nicht (makan ماکن), am Wortende als ا (bei zweisilbigen Wörtern wie mata مات entfällt es nach b t p s g n ny c k j m y); e (Pepet) steht am Wortanfang als ا, mitten im Wort nicht und am Ende als ى; é (Taling) ergibt ي (am Anfang اي); i ergibt ي, o und u ergeben و · Hamza: ai, au und oi mitten im Wort in geschlossener Silbe stehen mit ء (laut لاءوت, main ماءين), in offener Silbe ohne; ui ergibt وءي (buih بوءيه); aa ergibt ء nach dem ersten a (permintaan ڤرمينتاءن); nach ke- und se- vor einem Wort mit Vokal am Anfang ersetzt ئ das Alif (keenam کئنم, seindah سئنده, seorang سئورڠ) · k ergibt immer ک; am Silbenende einheimischer Wörter schreibt man ق, dafür q tippen (éloq ايلوق) · Ausnahmen wie ada اد, dia دي, kita کيت, tiga تيݢ und suka سوک sind als Wortliste eingebaut (nur ohne Affixe) · Wiederholung: anak2 ergibt انک٢ · Ziffern bleiben westlich; Satzzeichen ⹁ ⁏ ؟ · Backslash trennt Kombinationen (n\\g) · Das ist eine Näherung: Die Schreibung hat viele Ausnahmen, und Wörter mit Affixen werden als ein Wort behandelt. Das Hamza steht hier als eigener Buchstabe ء wie in der malaysischen Schreibung; die Beispiele der Library of Congress setzen es teils auf einen Träger. Nicht von Muttersprachlern geprüft",
  "pegj": "Pegon (Javanisch): Javanisch in arabischer Schrift, kahle Form (keine Vokalzeichen außer Pepet und Fatha bei é und o), Eingabe in lateinischer Schreibung, von rechts nach links. Konsonanten: b ب, c چ, d د, dh ڎ, f ف, g ڮ, h ه, j ج, k ك, l ل, m م, n ن, ng ڠ, ny ۑ, p ڤ, r ر, s س, t ت, th ڟ, v ۏ, w و, y ي, z ز, kh خ, gh غ, sy ش, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع (der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt) · Vokale nach einem Konsonanten: a ا, i ي, u و, é und è َي (mit Fatha), o َو (mit Fatha), e (Pepet) ۤ · Am Wortanfang: a أ, i إ, u أو, é إي, è أي, o او, e اۤ · Vokalfolgen nach einem Konsonanten: ai كاي, au كاو, aé كاَي, ao كاَو, aê كاۤ, aè كاٰي, éi كَيِ, oi كَوِ · ia ergibt ييا und ua ووا (Annahme) · Am Wortanfang bekommen Nasal plus Verschlusslaut ein vorangestelltes اَ (mbah اَمباه), andere Konsonantenfolgen Pepet nach dem ersten Konsonanten (kraton كۤراتَون) · Wiederholung: anggota2 ergibt ٢; Ziffern in arabisch-indischer Form · Quelle der Vokalfolgen und Anfangsformen: indonesische Wikipedia „Abjad Pegon“ · Noch nicht umgesetzt: weitere Vokalfolgen (zum Beispiel aa, ae, ea) und die vokalisierte Form mit Kasra, Damma und Sukun · Backslash trennt Kombinationen · Nicht von Muttersprachlern geprüft",
  "pegs": "Pegon (Sundanesisch): Sundanesisch in arabischer Schrift, kahle Form wie beim Javanischen, Eingabe in lateinischer Schreibung, von rechts nach links. Unterschiede zum Javanischen: p und f ergeben beide ف, es gibt kein dh und th. Konsonanten: b ب, c چ, d د, f ف, g ڮ, h ه, j ج, k ك, l ل, m م, n ن, ng ڠ, ny ۑ, p ف, r ر, s س, t ت, v ۏ, w و, y ي, z ز, kh خ, gh غ, sy ش, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع (der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt) · Vokale, Vokalfolgen, Wortanfang, Cluster und Wiederholung wie beim Javanischen; e und eu ergeben ۤ · Offen: die genaue Schreibung von eu und weitere Vokalfolgen sowie die vokalisierte Form · Backslash trennt Kombinationen · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Rejang und Lontara ---------- */
Object.assign(EXAMPLES, {
  "rej": [
    "rejang, bangsa, kandang, tangga, kan, kar, kah, pak",
    "ka kai kau kea keu ke ki ku ko",
    "a i u e o ai au ea eu ng ny mb ngg nd nj k g t d n p b m c j s r l y w h"
  ],
  "bug": [
    "ugi, bugis, lapa, lappa, pale, palé, jajiangngi",
    "mpa ngka nca nra ka ga nga pa ba ma ta da na ca ja nya ya ra la wa sa ha",
    "a i u é e o, ka ki ku ké ke ko."
  ]
});
Object.assign(NOTES, {
  "rej": "Rejang: Schrift der Rejang auf Sumatra, Eingabe in lateinischer Schreibung, von links nach rechts. Konsonanten (mit inhärentem a): k, g, ng, t, d, n, p, b, m, c, j, ny, s, r, l, y, w, h; mit Nasal davor: mb, ngg, nd, nj · Vokale: a ist inhärent, am Wortanfang steht ꥆ; i ꥇ, u ꥈ, e ꥉ, o ꥋ, ai ꥊ, au ꥌ, ea ꥎ, eu ꥍ; andere Anfangsvokale bekommen ꥆ davor · Endkonsonanten: n ꥐ, ng ꥏ, r ꥑ, h ꥒ (auch für den Stimmritzenverschluss); alle anderen Konsonanten am Silbenende bekommen das Virama ꥓ · Ziffern und Satzzeichen bleiben lateinisch · Backslash trennt Kombinationen (ke\\ng) · Quelle: r12a, Rejang orthography notes (Entwurf) · Nicht von Muttersprachlern geprüft",
  "bug": "Lontara (Bugis): Schrift der Bugis und Makassar auf Sulawesi, hier nach der Bugis-Schreibung, Eingabe in lateinischer Schreibung, von links nach rechts. Konsonanten (mit inhärentem a): k, g, ng, p, b, m, t, d, n, c, j, ny, y, r, l, w, s, h; mit Nasal davor: mp ᨇ, nc ᨏ, ngk ᨃ, nr ᨋ · Vokale: a ist inhärent; i ᨗ, u ᨘ, é ᨙ, o ᨚ, e (Schwa) ᨛ; Anfangsvokale bekommen ᨕ davor · Endkonsonanten und Verdopplungen schreibt die Schrift nicht: Sie werden weggelassen (lappa und lapa ergeben beide ᨒᨄ), ebenso ein einzelner Konsonant ohne Vokal · Komma und Punkt ᨞, Ziffern bleiben lateinisch · Offen: eine eigene Variante für Makassar ohne die Nasalbuchstaben · Backslash trennt Kombinationen · Quelle: r12a, Buginese orthography notes · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Wolofal ---------- */
Object.assign(EXAMPLES, {
  "wol": [
    "wolof, bët, kepp, dugub, caabi, ceh",
    "jàmm, waaw, ndox, buur, xale, ñaan, ŋaam",
    "a à e é ë i o ó u aa ii uu ëë, b c d f g h j k l m n ñ ŋ p q r s t w x y"
  ]
});
Object.assign(NOTES, {
  "wol": "Wolofal: Wolof in arabischer Schrift (Ajami), Eingabe in der lateinischen Wolof-Schreibung, von rechts nach links. Konsonanten: b ب, c ݖ, d د, f ف, g گ, h ه, j ج, k ک, l ل, m م, n ن, ñ ݧ, ŋ ݝ, p ݒ, q ق, r ر, s س, t ت, w و, x خ, y ي · Vokale stehen als Zeichen am Konsonanten: a ◌َ, à ◌ࣵ, e ◌ࣹ, é ◌ࣺ, ë ◌ࣴ, i ◌ِ, o ◌ࣷ, ó ◌ࣸ, u ◌ُ · Lange Vokale (Doppelbuchstabe) bekommen einen Stützbuchstaben: aa ا, ii ي, uu و, ëë ع (mit dem Zeichen davor und danach); am Wortanfang steht ا als Träger und für langes a آ · Ein Konsonant ohne Vokal am Silbenende bekommt Sukun (◌ْ), außer ein Nasal vor einem Verschlusslaut (mb, nd, nj, ng …); ein doppelter Konsonant bekommt Shadda (◌ّ) · Ziffern arabisch-indisch (Annahme), Satzzeichen ، ؛ ؟ · Backslash trennt Kombinationen · Offen: lange Vokale mit Akzent (ée, óo) und Buchstaben für arabische Fremdwörter · Quelle: r12a, Wolof orthography notes (Entwurf), und Wikipedia, Wolofal alphabet · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Hausa Ajami ---------- */
Object.assign(EXAMPLES, {
  "hau": [
    "hausa, harshen hausa, ɗaki, ƙasa, ƴa, kai, gida",
    "b'aure, d'aki, k'asa, 'ya, shiga, tsada, kasuwa",
    "a e i o u aa ee ii oo uu ai au, b ɓ t d ɗ c j k ƙ g f s z h m n w r l y ƴ sh ts kw gw ƙw"
  ]
});
Object.assign(NOTES, {
  "hau": "Hausa Ajami: Hausa in arabischer Schrift (Warsh-Schreibung im Kano-Stil), Eingabe in der lateinischen Boko-Schreibung, von rechts nach links. Konsonanten: b ب, ɓ ݑ, t ت, d د, ɗ ط, c ث, j ج, k ک, ƙ ࢼ, g غ, ʼ ع, f ࢻ, s س, z ز, h ح, m م, n ࢽ, w و, r ر, l ل, y ی, ƴ ۑ, sh ش, ts ڟ, kw ݣ, gw ࣃ, ƙw ࣄ · Eingabehilfen: b' d' k' 'y ergeben ɓ ɗ ƙ ƴ, ein einzelnes ' ergibt ʼ · Vokale: a ◌َ, e ◌ٜ, i ◌ِ, o und u ◌ُ; lange Vokale als Doppelbuchstabe mit Stützbuchstaben (aa ا, ii ی, ee ی, uu و, oo و); ai und au ergeben das Zeichen a plus ی bzw. و mit Sukun · Am Wortanfang steht ا als Träger (Annahme) · Doppelte Konsonanten bekommen Shadda (◌ّ), ein Konsonant ohne Vokal Sukun (◌ْ) · Ziffern arabisch-indisch, Satzzeichen ، ؛ ؟ (Annahme) · Backslash trennt Kombinationen (s\\h) · Offen: Hamza-Formen und die genaue Schreibung der Anfangsvokale; h steht als ح (r12a), manche Quellen schreiben ه · Quellen: r12a, Hausa (ajami) orthography notes; Wikipedia, Hausa Ajami; Unicode-Vorschlag N4959 · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Meetei Mayek ---------- */
Object.assign(EXAMPLES, {
  "mni": [
    "meitei mayek, mitei mayek, kok sam lai",
    "mit, huk, chil, yaang, ngou, khou, thou, til, wai",
    "a e i o u aa ei ou, k s l m p n c t kh ng th w y h ph g jh r b j d gh dh bh, +e +o +ii +uu"
  ]
});
Object.assign(NOTES, {
  "mni": "Meetei Mayek: Schrift des Manipuri (Meitei), Eingabe in lateinischer Umschrift, von links nach rechts. Buchstaben: k ꯀ, s ꯁ, l ꯂ, m ꯃ, p ꯄ, n ꯅ, c (auch ch) ꯆ, t ꯇ, kh ꯈ, ng ꯉ, th ꯊ, w ꯋ, y ꯌ, h ꯍ, ph ꯐ, g ꯒ, jh ꯓ, r ꯔ, b ꯕ, j ꯖ, d ꯗ, gh ꯘ, dh ꯙ, bh ꯚ · Vokale: a ist inhärent; am Wortanfang a ꯑ, i ꯏ, u ꯎ, e ꯑꯦ, o ꯑꯣ; nach einem Konsonanten aa ꯥ, i ꯤ, u ꯨ, e ꯦ, o ꯣ, ou ꯧ, ei ꯩ; ai und au ergeben ꯥ plus ꯏ bzw. ꯎ (so schreibt man lai ꯂꯥꯏ), ṅ ergibt das Zeichen Nung ꯪ · Das Wort yang schreibt man ꯌꯥꯡ, also mit aa: yaang · Am Silbenende stehen Endbuchstaben (Lonsum): k ꯛ, l ꯜ, m ꯝ, p ꯞ, n ꯟ, t ꯠ, ng ꯡ; andere Konsonanten ohne Vokal bekommen den Vokalkiller Apun Iyek ꯭ · Erweiterungsblock (Unicode Meetei Mayek Extensions): ç ꫢ, ñ ꫣ, ṭ ꫤ, ṭh ꫥ, ḍ ꫦ, ḍh ꫧ, ṇ ꫨ, ś ꫩ, ṣ ꫪ; mit vorangestelltem + die Vokale +e ꫠ, +o ꫡ und die Zeichen +ii ꫫ, +uu ꫬ, +aai ꫭ, +au ꫮ, +aau ꫯ · Ziffern ꯰ bis ꯹, ein Punkt am Satzende ergibt ꯫ · Backslash trennt Kombinationen · Offen: Endbuchstabe ꯢ, Satzzeichen des Erweiterungsblocks, Schreibung der Anfangsvokale e und o (hier die moderne Form mit ꯑ) · Quellen: Wikipedia, Meitei script; Omniglot; Unicode-Tabellen Meetei Mayek und Meetei Mayek Extensions · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Shavian ---------- */
Object.assign(EXAMPLES, {
  "shaw": [
    "həloh werld",
    "dhə kwik brown foks jumps ohvər dhə leizee dog",
    "p t k f th s sh ch y ng b d g v dh z zh j w h l m r n, i e a ə o ü ow ah ee ei ai u oh oo oi aw ar or air er ər ear ia ew"
  ]
});
Object.assign(NOTES, {
  "shaw": "Shavian (Shaw-Alphabet) für Englisch: Eingabe nach Lautwert in Latein, nicht nach der englischen Schreibung (brown, kwik, dhə) · Konsonanten wie im Deseret: th dh sh zh ch ng; Vokale ee ei ai ah aw oh oo oi ow ew u ü · Laute mit r sind eigene Buchstaben: ar or air er ər (oder axr) ear; ia ergibt den Buchstaben Ian · ə (oder ax) ergibt Ado · Mit \\ trennst du, wenn zwei Buchstaben einzeln bleiben sollen (a\\r statt ar) · Es gibt keine Groß- und Kleinschreibung; Eigennamen beginnen mit dem Namenpunkt (U+00B7, direkt eintippen) · Die Wörter the, of, and, to, for schreibt man mit den Einzelbuchstaben dh, v, n, t, f · Quellen: Wikipedia, Shavian alphabet; Unicode-Tabelle Shavian · Nicht von Muttersprachlern geprüft, die Eingabe ist eine pragmatische Lautschrift"
});
/* ---------- Beispiele und Hinweise für Altungarisch ---------- */
Object.assign(EXAMPLES, {
  "hung": [
    "magyar nyelv, székely rovásírás",
    "Szeged, Győr, Pécs, Debrecen, Budapest, Miskolc, Nyíregyháza",
    "a á b c cs d e é ë f g gy h i í j k l ly m n ny o ó ö ő p r s sz t ty u ú ü ű v z zs"
  ]
});
Object.assign(NOTES, {
  "hung": "Altungarisch (Rovás): Eingabe in ungarischer Schreibung, die Ausgabe läuft von rechts nach links wie in Unicode vorgesehen · cs gy ly ny sz ty zs haben eigene Zeichen, dz und dzs entstehen aus d + z bzw. zs · Lange Vokale mit Akzent (á é í ó ő ú ű) oder doppelt (aa ee ii oo uu), ö und ü auch als oe und ue; ë ergibt das geschlossene e · ö und ü schreibt die Nikolsburger Form, ű die Rudimenta-Form; Unicode kennt je zwei Varianten und die Zuordnung hängt von der Rechtschreibung ab (Forrai) · Großbuchstaben ergeben die Großformen, eine moderne Neuerung · Ligaturen (AMB, ENC, AND, EMP, ENT, AK, UNK, US, ECH), Zahlzeichen und die Buchstaben q w x y fehlen · Mit \\ trennst du Kombinationen · Quellen: Unicode-Tabelle Old Hungarian; Wikipedia, Old Hungarian script · Nicht von Muttersprachlern geprüft"
});
/* ---------- Beispiele und Hinweise für Osage ---------- */
Object.assign(EXAMPLES, {
  "osge": [
    "Wažaže ie",
    "Pawhuska, Oklahoma, Wažaže Nation",
    "a ai aį ə e eį i o oį u, br č hč h hy k hk ky l m n p hp s š t ht c hc ch ð w x ɣ z ž"
  ]
});
Object.assign(NOTES, {
  "osge": "Osage: Eingabe in der lateinischen Osage-Schreibung · Nasalvokale mit Ogonek (ą ǫ į) ergeben Vokal plus Nasalpunkt, aį eį oį eigene Buchstaben; ə steht für Ə · Längenzeichen (Makron), Hochton (Akut) und Doppelakut bleiben als Kombinationszeichen stehen · č ist CHA, ch die aspirierte Verbindung TSHA, c steht für ts; hč hk hp ht hc sind die voraspirierten Buchstaben, k' p' c' die Ejektive · kx kš px pš tx sind Folgen aus zwei Buchstaben · sh zh dh gh ersetzen š ž ð ɣ · Großbuchstaben ergeben die Großformen, Ziffern und Satzzeichen bleiben lateinisch · Quellen: Wikipedia, Osage script; Unicode-Tabelle Osage · Nicht von Muttersprachlern geprüft"
});
/* ---------- Hinweise auf die Besonderheiten gekürzt (ab 1.5.1) ---------- */
/* Was die Schemaübersicht schon zeigt (Buchstaben, Vokalformen), steht hier nicht mehr. Diese Einträge überschreiben
   die längeren Fassungen in 37-notes-a.js und den 39-Dateien. Fremde Schriftzeichen stehen als \u-Escapes. */
Object.assign(NOTES, {
  "jawi": "Jawi: Malaiisch in arabischer Schrift, Eingabe in Rumi, rechts nach links · Der Punkt in h. s. d. t. z. gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt · a steht am Wortanfang und in offener Silbe als \u0627, in geschlossener nicht (makan \u0645\u0627\u06A9\u0646), am Wortende zweisilbiger Wörter nach b t p s g n ny c k j m y nicht (mata \u0645\u0627\u062A) · e: am Anfang \u0627, am Ende \u0649, sonst nichts · Hamza: ai au oi in geschlossener Silbe mit \u0621 (laut \u0644\u0627\u0621\u0648\u062A), ui \u0648\u0621\u064A, aa = a + \u0621 (permintaan \u06A4\u0631\u0645\u064A\u0646\u062A\u0627\u0621\u0646), \u0626 nach ke-/se- vor Vokal · q = \u0642 am Silbenende (\u00E9loq) · Wortliste: ada dia kita tiga suka · anak2 → \u0627\u0646\u06A9\u0662 · , ; ? → \u2E41 \u204F \u061F, Ziffern bleiben westlich · \\ trennt · Näherung, nicht geprüft",
  "pegj": "Pegon (Javanisch): kahle Form (Vokalzeichen nur Pepet und Fatha bei \u00E9 und o), rechts nach links · Der Punkt in h. s. d. t. z. gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt · Nach Konsonant: \u00E9 \u00E8 \u064E\u064A, o \u064E\u0648, e \u06E4 · Wortanfang: a \u0623, i \u0625, u \u0623\u0648, \u00E9 \u0625\u064A, \u00E8 \u0623\u064A, o \u0627\u0648, e \u0627\u06E4 · Folgen: ai \u0643\u0627\u064A, au \u0643\u0627\u0648, a\u00E9 \u0643\u0627\u064E\u064A, ao \u0643\u0627\u064E\u0648, a\u00EA \u0643\u0627\u06E4, a\u00E8 \u0643\u0627\u0670\u064A, \u00E9i \u0643\u064E\u064A\u0650, oi \u0643\u064E\u0648\u0650; ia und ua sind Annahmen · Anfang: Nasal + Verschlusslaut mit \u0627\u064E (mbah), sonst Pepet (kraton) · anggota2 → \u0662 · Quelle: id.wikipedia „Abjad Pegon“ · \\ trennt · Offen: weitere Vokalfolgen, vokalisierte Form · nicht geprüft",
  "pegs": "Pegon (Sundanesisch): wie Pegon (Javanisch), kahle Form, rechts nach links · Unterschiede: p und f ergeben beide \u0641, es gibt kein dh und th, e und eu ergeben \u06E4 · Vokale, Folgen, Wortanfang, Cluster, Wiederholung und der Punkt in h. s. d. t. z. wie beim Javanischen · \\ trennt · Offen: genaue Schreibung von eu, weitere Vokalfolgen, vokalisierte Form · nicht geprüft",
  "mni": "Meetei Mayek (Manipuri), lateinische Umschrift, links nach rechts · a ist inhärent; am Wortanfang a \uABD1, i \uABCF, u \uABCE, e \uABD1\uABE6, o \uABD1\uABE3; nach Konsonant aa \uABE5, i \uABE4, u \uABE8, e \uABE6, o \uABE3, ou \uABE7, ei \uABE9; ai au = \uABE5 + \uABCF bzw. \uABCE (lai \uABC2\uABE5\uABCF; yang = yaang) · \u1E45 \uABEA · Am Silbenende Lonsum (k \uABDB, l \uABDC, m \uABDD, p \uABDE, n \uABDF, t \uABE0, ng \uABE1), sonst Apun Iyek \uABED · Erweiterungsblock mit vorangestelltem +: +e +o +ii \uAAEB +uu \uAAEC +aai \uAAED +au \uAAEE +aau \uAAEF · Ziffern \uABF0–\uABF9, Punkt am Satzende \uABEB · \\ trennt · Offen: Lonsum \uABE2, Satzzeichen des Erweiterungsblocks, Anfangsvokale e o · nicht geprüft",
  "xs": "IPA, eingegeben in X-SAMPA (J. C. Wells, 1995) · Groß-/Kleinschreibung zählt (S = \u0283) · Der Backslash gehört zum Symbol (r\\ = \u0279), der Bindestrich - trennt Symbole und erscheint nicht · tS = t + \u0283, t_S = t\u0361\u0283 · Zusatzzeichen folgen dem Symbol (_h \u02B0, ~ \u0303, _j \u02B2, : \u02D0, \" \u02C8, % \u02CC) · Töne: _T _H _M _L _B _R _F, Konturen _H_T; Tonlinien <T> <H> <M> <L> <B>, <HT> = \u02E6\u02E5 · Ziffern 1–9 sind Vokale · I\\ \u1D7B, U\\ \u1D7F (nicht im IPA) · Unverändert: < > allein, _1 bis _6, *, / · ! → \uA71C, ^ → \uA71B",
  "hau": "Hausa Ajami (Warsh-Schreibung im Kano-Stil), Eingabe in der Boko-Schreibung, rechts nach links · b' d' k' 'y = \u0253 \u0257 \u0199 \u01B4, einzelnes ' = \u02BC · Vokalzeichen: a \u25CC\u064E, e \u25CC\u065C, i \u25CC\u0650, o u \u25CC\u064F; lange Vokale mit Stützbuchstaben (aa \u0627, ii ee \u06CC, uu oo \u0648); ai au = a + \u06CC bzw. \u0648 mit Sukun · Wortanfang: \u0627 als Träger (Annahme) · Doppelter Konsonant Shadda \u25CC\u0651, Konsonant ohne Vokal Sukun \u25CC\u0652 · Ziffern arabisch-indisch, , ; ? → \u060C \u061B \u061F (Annahme) · \\ trennt · Offen: Hamza-Formen, Anfangsvokale; h = \u062D (r12a), manche Quellen \u0647 · Quellen: r12a, Wikipedia, Unicode N4959 · nicht geprüft",
  "wol": "Wolofal (Wolof, Ajami), Eingabe in der Wolof-Schreibung, rechts nach links · Vokale als Zeichen am Konsonanten (a \u25CC\u064E, \u00E0 \u25CC\u08F5, e \u25CC\u08F9, \u00E9 \u25CC\u08FA, \u00EB \u25CC\u08F4, i \u25CC\u0650, o \u25CC\u08F7, \u00F3 \u25CC\u08F8, u \u25CC\u064F); lange Vokale mit Stützbuchstaben (aa \u0627, ii \u064A, uu \u0648, \u00EB\u00EB \u0639, Zeichen davor und danach); am Wortanfang \u0627 als Träger, langes a \u0622 · Konsonant ohne Vokal am Silbenende Sukun \u25CC\u0652 (nicht Nasal vor Verschlusslaut: mb nd nj ng), doppelter Konsonant Shadda \u25CC\u0651 · Ziffern arabisch-indisch, , ; ? → \u060C \u061B \u061F (Annahme) · \\ trennt · Offen: lange Vokale mit Akzent, arabische Fremdwörter · Quellen: r12a, Wikipedia · nicht geprüft",
  "otm": "Ottomanisch in arabischer Schrift, Eingabe in modernem Türkisch, rechts nach links, Näherung (die osmanische Schreibung folgt nicht der heutigen Aussprache) · a e \u0131 i mitten im Wort nicht, am Anfang \u0627, am Ende a e = \u0647 und \u0131 i = \u064A; o ö u ü = \u0648 (am Anfang \u0627\u0648); \u00E2 \u0627, \u00EE \u064A, \u00FB \u0648 · Arabische Buchstaben tippst du selbst (s. d. t. z. h. k. s_ z_ x ` \u00F1) · Der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt; am Wortende \u1E63 \u1E0D \u1E6D \u1E93 \u1E25 \u1E33 nehmen · \\ trennt · nicht geprüft",
  "ota": "Ottomanisch in arabischer Schrift, buchstabengetreue Umschrift (IA und Library of Congress), rechts nach links · ASCII-Ersatz für Sonderbuchstaben: s_ z_ x h. s. d. t. z. k. ` \u011F n~ · Der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt; am Wortende \u1E63 \u1E0D \u1E6D \u1E93 \u1E25 \u1E33 nehmen (Tasten über der Eingabe) · \u0101 \u0627 (am Anfang \u0622), \u012B \u064A, \u016B \u0648; a e \u0131 i nur am Wortanfang als \u0627; u o ö ü \u0648 (am Anfang \u0627\u0648) · keine Vokalzeichen, kein Sukun · \\ trennt (d\\. statt d.) · nie genormt, Näherung, nicht geprüft",
  "sd": "Sindhi (arabische Schrift), Umschrift nach Library of Congress mit ASCII-Alternativen des Indus-Roman-Sindhi · Groß-/Kleinschreibung zählt bei s t d z h · kh = behauchtes \u06A9 (wie in der LoC-Tabelle), \u062E schreibt man x; der Indus-Roman-Sindhi nimmt kh für \u062E · Kurzes a i u steht mitten im Wort nicht, langes \u0101 \u012B \u016B schon · Ziffern \u06F0–\u06F9 wie bei Urdu · \\ trennt (d\\h)",
  "pnb": "Shahmukhi (Punjabi in arabischer Schrift), Umschrift mit \u0101 wie bei Urdu, ohne amtlichen Standard · Groß-/Kleinschreibung zählt bei s t d z h · Aspiration: bh ph th \u1E6Dh jh chh dh \u1E0Dh \u1E5Bh lh mh nh oder \u02B0 hinter jedem Konsonanten · kh \u06A9\u06BE und gh \u06AF\u06BE sind behaucht (im Urdu-Schema steht kh für \u062E, hier x) · Kurzes a i u steht mitten im Wort nicht, langes \u0101 \u012B \u016B schon · Ziffern \u06F0–\u06F9 · \\ trennt (d\\h)",
  "fa": "Persisch (Umschrift mit \u00E2): Groß-/Kleinschreibung zählt bei s t d z h · Ezafe: -e am Wortende wird nicht geschrieben (H\u00E2l-e shom\u00E2 → \u062D\u0627\u0644 \u0634\u0645\u0627), -ye → \u06CC · Kurzes a e o steht mitten im Wort nicht (ket\u00E2b → \u06A9\u062A\u0627\u0628), am Wortanfang \u0627, am Wortende a e → \u0647 und o → \u0648 · \u00E2/aa lang (am Anfang \u0622), i und u gelten als lang · Apostroph im Wort = Madda oder Hamza-Träger (qor'\u00E2n → \u0642\u0631\u0622\u0646, sa'al → \u0633\u0623\u0644, mas'ol → \u0645\u0633\u0624\u0644, 'esm → \u0625\u0633\u0645) · Tanwin: +an +in +un am Wortende (ketab+an → \u06A9\u062A\u0628\u064B\u0627) · Schalter „Vokalzeichen setzen“: Fatha, Kasra, Damma, Sukun, Schadda (ketab-e → \u06A9\u0650\u062A\u064E\u0628\u0650) · \\ trennt · nicht geprüft",
  "ur": "Urdu (Umschrift mit \u0101): Groß-/Kleinschreibung zählt bei s t d z h · Aspiration: bh ph th \u1E6Dh jh chh dh \u1E0Dh \u1E5Bh lh mh nh oder \u02B0 hinter jedem Konsonanten (k\u02B0 → \u06A9\u06BE, weil kh für \u062E steht) · Kurzes a i u steht mitten im Wort nicht, langes \u0101 \u012B \u016B (auch aa ii/ee uu/oo) schon · e/ai am Wortende → \u06D2 · Apostroph im Wort = Madda oder Hamza-Träger (mas'ul → \u0645\u0633\u0624\u0644) · Tanwin: +an +in +un am Wortende (kitab+an → \u06A9\u062A\u0628\u064B\u0627) · Schalter „Vokalzeichen setzen“: Fatha, Kasra, Damma, Sukun, Schadda (kitab → \u06A9\u0650\u062A\u064E\u0628) · Anzeige in Naskh, in der Praxis Nastaliq · \\ trennt · nicht geprüft",
  "ps": "Paschto (Umschrift mit \u0101): Groß-/Kleinschreibung zählt bei s t d z h · Ringbuchstaben \u067C \u0689 \u0693 \u06BC mit \u1E6D \u1E0D \u1E5B \u1E47 oder tt dd rr nn · e → \u06D0 (wird immer geschrieben) · Kurzes a i u steht mitten im Wort nicht, langes \u0101 \u012B \u016B schon · Apostroph im Wort = Madda oder Hamza-Träger · Tanwin: +an +in +un am Wortende · Schalter „Vokalzeichen setzen“: Fatha, Kasra, Damma, Sukun, Schadda für kurzes a i u · \\ trennt · nicht geprüft",
  "ckb": "Kurdisch (Sorani) in Hawar-Umschrift: Groß-/Kleinschreibung zählt bei s t d z h · Vokale sind immer Buchstaben, nur kurzes i steht mitten im Wort nicht · Am Wortanfang steht \u0626 vor dem Vokal, ' → \u0621/\u0626 · Tanwin: +an +in +un am Wortende (dil+in → \u062F\u0644\u064D) · Schalter „Vokalzeichen setzen“: Kasra, Sukun, Schadda (dil → \u062F\u0650\u0644) · Madda und Hamza-Träger gibt es für Sorani nicht · \\ trennt · nicht geprüft",
  "bear": "Belarussisch in arabischer Schrift (Kitab, „Arabica“ der Lipka-Tataren), Eingabe in der \u0141acinka, nie genormt, Näherung · Weich/hart: z \u0636 / \u017A \u0632 · s \u0635 / \u015B \u062B · t \u0637 / tj \u062A · k \u0642 / kj \u0643; als weich gilt auch z s t c k vor i (ia ie iu io i) · o u ← \u0648 · i y j ← \u06CC · a e werden nicht geschrieben, am Wortanfang steht \u0627 als Träger · keine Vokalzeichen und kein Sukun · Annahmen: Weichheit vor i, Behandlung von a e, Ziffern \u0660–\u0669; die Buchstabentabelle ist belegt (Wikipedia) · \\ trennt (d\\z)",
  "bsar": "Bosnisch in Arebica (\u010Cau\u0161evi\u0107s Matufovica, heute historisch), Eingabe in der bosnischen Latinica · Alle Vokale werden geschrieben: a \u0622 am Wortanfang, sonst \u0627 · e \u06D5 · i \u0627\u0656\u0649 (Alif, darunter das Zeichen \u0656, dann \u0649; auch das Wort „i“ = und) · o \u06C9 · u \u06C6 · Tabelle und Beispiele folgen der bosnischen Wikipedia-Seite zur Arebica; eine andere Schreibweise dort setzt \u0656 direkt unter den vorigen Konsonanten · Ziffern \u0660–\u0669 · \\ trennt (d\\\u017E = \u062F \u0698 statt \u062C)",
  "hyw": "Westarmenisch in der klassischen Rechtschreibung, Eingabe nach der westarmenischen Aussprache (BGN/PCGN-Art) · Gegenüber dem Ostarmenischen sind die Verschlusslaute vertauscht (p = \u0562, b = \u057A, t = \u0564, d = \u057F, k = \u0563, g = \u056F) · Aspirierte mit Apostroph oder Ersatzbuchstaben (p' ph, t' th, k' q, ts' c) · & = Ligatur \u0587 · Es wird nach Buchstaben getippt (h = \u0570, y = \u0575, auch wenn \u0575 am Wortanfang wie h klingt) · \\ trennt (t\\s = \u0564\u057D statt \u0571) · nicht geprüft",
  "mnt": "Lateinische Umschrift (oe/ö, ue/ü, sh/\u0161, ch/\u010D, gh/\u03B3 gleichwertig) · Der Konverter schreibt nur die Grundbuchstaben, Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 bis ~4 = Variantenwähler · ~0 = Vokaltrenner (bain~0a) · + = schmales Leerzeichen vor Suffixen · = → \u180A (Nirugu) · _ = ZWJ · @ \u1800 · , . : am Wortende → \u1802 \u1803 \u1804 · Ziffern → \u1810–\u1819 · \\ trennt (n\\g) · Ausgabe senkrecht, Zeilen von links nach rechts · keine Rechtschreibprüfung (q vor Hintervokalen, g vor Vordervokalen setzt du selbst)",
  "mnc": "Möllendorff-Umschrift; Zeichen für chinesische Lehnwörter: k' g' h' ts' ts dz \u017E/zh sy c'y jy \u00EF · Apostrophe wie ' \u02BD \u2018 \u2019 sind gleichwertig · Anlaut-, Mittel- und Auslautformen setzt die Schriftart; die Unterscheidung von ka/ke, ga/ge, ha/he und ta/te erledigt sie nicht immer, dann hilft ~1 bis ~4 · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → \u1802 \u1803 \u1804 · Ziffern → \u1810–\u1819 · \\ trennt · Ausgabe senkrecht, Zeilen von links nach rechts",
  "sib": "Sibe (Xibe), Möllendorff-artige Umschrift; Zeichen für Lehnwörter: g' h' ts' ts dz \u017E/zh sy \u00EF · Die Zuordnung folgt den Unicode-Namen des Sibe-Blocks, keine geprüfte Orthografie · Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 bis ~4 = Variantenwähler · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → \u1802 \u1803 \u1804 · Ziffern → \u1810–\u1819 · \\ trennt · Ausgabe senkrecht, Zeilen von links nach rechts",
  "tod": "Todo (Oiratisch), lateinische Umschrift · Lange Vokale als Doppelbuchstaben (aa ee ii oo uu oeoe/öö ueue/üü) = Vokal + Längenzeichen \u1843 · Die Zuordnung folgt den Unicode-Namen des Todo-Blocks, keine geprüfte Orthografie · Anlaut-, Mittel- und Auslautformen setzt die Schriftart · ~1 bis ~4 = Variantenwähler · ~0 = Vokaltrenner · + = schmales Leerzeichen · , . : am Wortende → \u1802 \u1803 \u1804 · Ziffern → \u1810–\u1819 · \\ trennt · Ausgabe senkrecht, Zeilen von links nach rechts",
  "bo": "Wylie-Umschrift · a (= \u0F68) ist in der Silbe inhärent · Sanskrit-Konsonanten T Th D N Sh · Vokale i u e o, lang ai au A I U · M \u0F7E · H \u0F7F · Stapel: Vorsilben (g d b m '), Überbuchstaben (r l s) und Unterbuchstaben (y r l w) setzt der Konverter nach den Regeln der tibetischen Rechtschreibung selbst (bkra → \u0F56\u0F40\u0FB2, rgya → \u0F62\u0F92\u0FB1, lha → \u0F63\u0FB7) · + erzwingt einen Stapel (pad+me → \u0F54\u0F51\u0FA8\u0F7A, k+Sha → \u0F40\u0FB5) · . schreibt zwei Konsonanten nebeneinander · Leerzeichen zwischen Silben → Tsheg \u0F0B · / → \u0F0D · // → \u0F0D\u0F0D · @ # → \u0F04 \u0F05 · _ → Leerzeichen · Ziffern → \u0F20–\u0F29",
  "si": "Singhalesisch: Vokale als Anlaut eigene Buchstaben, sonst Vokalzeichen · Groß-/Kleinschreibung zählt bei k kh g gh · c ch j jh · T Th D Dh N (Retroflexe) · t th d dh n · sh \u0DC1 · Sh \u0DC2 · L \u0DC5 · Prenasalisierte ng nj nD nd mb (n\\d trennt) · M \u0D82 (Anusvara) · H \u0D83 (Visarga) · Konsonant ohne Vokal bekommt Hal (\u0DCA) · vor r und y entstehen Rakaransaya und Yansaya (kra → \u0D9A\u0DCA\u200D\u0DBB) · + erzwingt eine Ligatur (k+Sha → \u0D9A\u0DCA\u200D\u0DC2) · Ziffern bleiben · \\ trennt",
  "ii": "Nuosu-Umschrift (Pinyin): Jede Silbe ist ein Zeichen, 1165 Silben · Endbuchstaben t, x, p wählen die Tonvariante, ohne Endung = mittlerer Ton (a at ax ap · nuo nuot nuox nuop) · Anlaut-Digraphen (bb dd gg ddz hx hl nz zh ch sh ny) sind Teil der Silbe · Eingabe wird kleingeschrieben · Silben, die es nicht gibt, bleiben als Latein stehen · ' oder \\ trennt Silben (nu'o) · , . am Wortende → \uFF0C \u3002 · \uA015 (wu) ist das Wiederholungszeichen",
  "my": "Silbe = Konsonant + Medialen + Vokal + Endkonsonant + Ton · Medialen direkt nach dem Konsonanten: y → \u103B · r → \u103C · w → \u103D · H (Großbuchstabe) → \u103E · Vokale: aa ii uu i u e ai o au/aw · Endkonsonant nur vor Konsonant oder Wortende (ng ny k c t n p m s, mit Asat) · ' → \u1037 · : → \u1038 · M (Großbuchstabe nach Silbe) → \u1036 · + → Stapelzeichen · , . → \u104A \u104B · Ziffern → \u1040–\u1049 · \\ trennt",
  "phags": "Phags-pa in tibetischer Umschrift · Der Vokal a ist nach einem Konsonanten eingeschlossen (ka → \uA840) und wird nur am Silbenanfang oder nach \\ als Buchstabe \uA85D geschrieben · | und || → Shad \uA876 \uA877 · Phags-pa wurde traditionell senkrecht geschrieben, hier läuft die Ausgabe waagerecht · Die Zuordnung ist vereinfacht und nicht von Fachleuten geprüft, die Mongolisch- und Chinesisch-Verwendung ist nicht abgebildet",
  "bopo": "Eingabe ist Hanyu Pinyin, Ausgabe Bopomofo (Zhuyin): Töne mit Ziffern (ni3 hao3; 1 = ohne Zeichen, 2 \u02CA, 3 \u02C7, 4 \u02CB, 5 = leichter Ton \u02D9 vor der Silbe) oder mit Tonzeichen (n\u01D0 h\u01CEo) · ü als ü, v oder u: (nü, nv, lüe, lve) · ' trennt Silben (xi'an) · Mehrere Silben ohne Trennzeichen werden zerlegt (zhongguo), bei mehrdeutigen Folgen nicht immer richtig · zhi chi shi ri zi ci si ohne Vokal · ju qu xu → \u3110\u3129 \u3111\u3129 \u3112\u3129 · , . ? ! ; am Wortende → \uFF0C \u3002 \uFF1F \uFF01 \uFF1B · Umschrift von Pinyin, keine Aussprachekontrolle",
  "tsa": "Tsakonisch in griechischer Schrift, Laienschreibung mit Digraphen für Laute, die das Neugriechische nicht hat · Buchstaben wie bei Neugriechisch (Akzent mit ' nach dem Vokal, w \u03C9, h \u03B7, y \u03C5) · Kurztasten: sh \u03C3\u03C7, tsh \u03C4\u03C3\u03C7, t' \u03C4\u03B8, k' \u03BA\u03C7, p' \u03C0\u03C6, tz' \u03C4\u03B6, rz \u03C1\u03B6 · sh ersetzt s + h (\u03B7); für \u03C3 und \u03B7 einzeln trenne mit \\ (s\\h) · keine amtliche Norm; die Schreibung folgt Wikipedia und Nicholas · nicht geprüft",
  "tsc": "Tsakonisch in griechischer Schrift, Zeichen nach Thanasis Costakis (Kombinationszeichen auf griechischen Buchstaben) · Buchstaben wie bei Neugriechisch · Kurztasten: sh \u03C3\u030C, tsh \u03C3\u0313, t' \u03C4\u0314, k' \u03BA\u0314, p' \u03C0\u0314, tz' \u03C4\u03B6\u030C, nn \u03BD\u0307, ll \u03BB\u0323, rz \u03C1\u03B6 · nn und ll werden immer so umgesetzt; für zwei einzelne \u03BD oder \u03BB trenne mit \\ (n\\n) · Die Quellen weichen bei \u03BD und \u03BB ab; hier gilt die Tabelle der englischen Wikipedia · nicht geprüft",
  "olck": "Ol Chiki (Santali): x steht für das Aspirationszeichen \u1C77, \u1E6D \u1E0D \u1E47 \u1E5B lassen sich auch als tt dd nn rr tippen (\\ trennt, wenn der Buchstabe wirklich doppelt vorkommt) · | → \u1C7E · || → \u1C7F · Ziffern 0–9 → \u1C50–\u1C59 · Die Zuordnung ist eine pragmatische Umschrift, die Santali-Rechtschreibung ist nicht geprüft",
  "run2": "Jüngeres Futhark (langzweigige Runen der Wikingerzeit) · Die 16 Runen decken viele Laute zusammen ab (k/g, t/d, b/p, i/e, u/o), die Schreibung ist daher mehrdeutig · \u0280 oder \u0155 ergibt die Rune Yr \u16E6 · . : → \u16EB \u16EC · x \u16B4\u16CB · ng \u16BE\u16B4 · Kurzzweig- und gepunktete Runen sind nicht enthalten · pragmatische Transliteration, keine geprüfte Rechtschreibung",
  "dsrt": "Deseret (Phonetik des Englischen, keine feste Norm) · Großgeschriebene Buchstaben ergeben die große Form · Die Zuordnung ist pragmatisch, nicht anhand historischer Quellen geprüft",
  "lisu": "Lisu (Fraser-Alphabet), Umschrift nach den Unicode-Namen der Buchstaben · Töne: ^1 bis ^6 → \uA4F8 \uA4F9 \uA4FA \uA4FB \uA4FC \uA4FD · , . → \uA4FE \uA4FF · Jeder Laut ist ein eigener Buchstabe (ba = \uA4D0 + \uA4EE), die Lisu-Rechtschreibung ist nicht geprüft",
  "linb": "Linear B (mykenisch-griechische Silbenschrift): Eingabe als übliche Umschrift mit Bindestrichen (wa-na-ka, po-ti-ni-ja) · Bindestriche werden entfernt, | → Wortpunkt (\u{10101}) · Ideogramme und Zahlen sind nicht enthalten",
  "bug": "Lontara (Bugis), nach der Bugis-Schreibung, Eingabe in lateinischer Schreibung, links nach rechts · Konsonanten (mit inhärentem a): k g ng p b m t d n c j ny y r l w s h; mit Nasal davor mp nc ngk nr · Vokale: a inhärent, i u \u00E9 o e (Schwa); Anfangsvokale bekommen \u1A15 davor · Endkonsonanten und Verdopplungen schreibt die Schrift nicht: Sie werden weggelassen (lappa und lapa ergeben beide \u1A12\u1A04), ebenso ein einzelner Konsonant ohne Vokal · Komma und Punkt \u1A1E, Ziffern bleiben lateinisch · Offen: eigene Variante für Makassar ohne die Nasalbuchstaben · \\ trennt · Quelle: r12a · nicht geprüft",
  "rej": "Rejang (Sumatra), Eingabe in lateinischer Schreibung, links nach rechts · Konsonanten (mit inhärentem a): k g ng t d n p b m c j ny s r l y w h; mit Nasal davor mb ngg nd nj · Vokale: a inhärent, am Wortanfang steht \uA946; i u e o ai au ea eu; andere Anfangsvokale bekommen \uA946 davor · Endkonsonanten: n \uA950, ng \uA94F, r \uA951, h \uA952 (auch für den Stimmritzenverschluss); alle anderen am Silbenende bekommen das Virama \uA953 · Ziffern und Satzzeichen bleiben lateinisch · \\ trennt (ke\\ng) · Quelle: r12a · nicht geprüft",
  "hung": "Altungarisch (Rov\u00E1s): Eingabe in ungarischer Schreibung, Ausgabe von rechts nach links wie in Unicode vorgesehen · dz und dzs entstehen aus d + z bzw. zs · Lange Vokale mit Akzent oder doppelt (aa ee ii oo uu), ö und ü auch als oe und ue · ö und ü: Nikolsburger Form, \u0171: Rudimenta-Form (Unicode kennt je zwei Varianten, die Zuordnung hängt von der Rechtschreibung ab) · Großbuchstaben ergeben die Großformen, eine moderne Neuerung · Ligaturen (AMB, ENC, AND, EMP, ENT, AK, UNK, US, ECH), Zahlzeichen und q w x y fehlen · \\ trennt · nicht geprüft",
  "shaw": "Shavian (Shaw-Alphabet) für Englisch: Eingabe nach Lautwert in Latein, nicht nach der englischen Schreibung (brown, kwik, dh\u0259) · Laute mit r sind eigene Buchstaben (ar or air er \u0259r ear); ia ergibt Ian · \u0259 oder ax ergibt Ado · \\ trennt (a\\r statt ar) · Keine Groß- und Kleinschreibung; Eigennamen beginnen mit dem Namenpunkt (U+00B7, direkt eintippen) · the, of, and, to, for schreibt man mit dh, v, n, t, f · Quellen: Wikipedia, Unicode · nicht geprüft, pragmatische Lautschrift",
  "osge": "Osage: Eingabe in der lateinischen Osage-Schreibung · Nasalvokale mit Ogonek (\u0105 \u01EB \u012F) ergeben Vokal plus Nasalpunkt, a\u012F e\u012F o\u012F eigene Buchstaben; \u0259 steht für \u018F · Längenzeichen (Makron), Hochton (Akut) und Doppelakut bleiben als Kombinationszeichen stehen · \u010D ist CHA, ch die aspirierte Verbindung TSHA, c steht für ts; h\u010D hk hp ht hc voraspiriert, k' p' c' Ejektive · kx k\u0161 px p\u0161 tx sind Folgen aus zwei Buchstaben · sh zh dh gh ersetzen \u0161 \u017E \u00F0 \u0263 · Großbuchstaben ergeben die Großformen · Quellen: Wikipedia, Unicode · nicht geprüft"
});
/* ---------- Hinweis f\u00fcr Arabisch, Umschrift (1.6.0) ---------- */
/* Fremde Schriftzeichen stehen als \u-Escapes. */
Object.assign(NOTES, {
  "ar": "Hocharabisch aus DIN 31635 mit ASCII-Ersatz und Arabizi \u00B7 Gro\u00DF-/Kleinschreibung z\u00E4hlt bei S T D Z H \u00B7 Kurze Vokale nur mit dem Schalter \u201EVokalzeichen setzen\u201C, ein doppelter Konsonant ist ein Buchstabe \u00B7 Vokal am Anfang = Hamza-Tr\u00E4ger (\u0623 \u0625), \u02BE\u0101 = \u0622 \u00B7 al- = \u0627\u0644, ash-shams mit Schadda; wa- bi- li- fa- ka- mit Bindestrich \u00B7 Wortende: \u00E2 \u00E1 \u00FD y_ = \u0649, \u1E97 t_ ah = \u0629 \u00B7 Arabizi nur im Wort (2 3 3' 5 6 6' 7 8 9 9') \u00B7 Tanwin: +an +in +un \u00B7 \\ trennt \u00B7 nicht gepr\u00FCft"
});
/* ---------- Hinweis für Altungarisch (1.7.0) ---------- */
/* Überschreibt den Eintrag in 39p-notes-short.js. Fremde Schriftzeichen stehen als \u-Escapes. */
Object.assign(NOTES, {
  "hung": "Altungarisch (Rov\u00E1s): Eingabe in ungarischer Schreibung, Ausgabe von rechts nach links wie in Unicode vorgesehen \u00B7 dz und dzs entstehen aus d + z bzw. zs \u00B7 Lange Vokale mit Akzent oder doppelt (aa ee ii oo uu), \u00F6 und \u00FC auch als oe und ue \u00B7 \u00F6 und \u00FC: Nikolsburger Form, \u0171: Rudimenta-Form (Unicode kennt je zwei Varianten) \u00B7 Gro\u00DFbuchstaben ergeben die Gro\u00DFformen \u00B7 q = k, w = v, x = k + sz, y = i \u00B7 Ligaturen automatisch: amb enc and ak unk emp ent ch us (\\ trennt: a\\k) \u00B7 Zahlen mit #: #2024 (Zeichen f\u00FCr 1 5 10 50 100 1000, Einer und Zehner additiv, ab 200 mit dem Faktor davor, bis 999999) \u00B7 nicht gepr\u00FCft"
});
/* ---------- Neugriechisch (el): Hinweis und Beispiele (ab 1.8.2) ---------- */
/* Diese Einträge überschreiben die älteren Fassungen in 36-examples-a.js und 37-notes-a.js
   (Entscheidungen E1 bis E16 in docs/urs-1.8.2/el-eingabe.md). */
Object.assign(EXAMPLES, {
  el: ["Kalēme'ra! Ei'mai apo' tēn Ella'da kai agapw' tē filosofi'a.",
       "O ko'smos ei'nai o'morfos kai o chro'nos pe'rnaei grē'gora. Eucharistw' poly'.",
       "a' e' ē' e:' ee' i' o' y' w' i: y: i:' y:' u u' ou ou' au eu au' eu' ēu ē e: ee b th ph ch ps ks"]
});
Object.assign(NOTES, {
  el: `Akzent mit ' (a' → ά) · η = ē, e: oder ee (mit ' → ή; ēu → ηυ), h allein bleibt Latein · u und ou → ου (u' → ού), au und eu → αυ und ευ (au' → αύ), υ sonst nur mit y (y' → ύ, y: → ϋ, y:' → ΰ) · i: → ϊ, i:' → ΐ · b am Wortanfang → μπ, sonst β (wie v) · x/ks → ξ · th ph ch ps → θ φ χ ψ, \\ trennt (p\\sa → πσα, a\\u → αου) · σ am Wortende → ς · ? → ; · ; → · · "…" → «…» · Nicht von Muttersprachlern geprüft.`
});
/* ---------- Beispiele und Hinweise fuer Arvanitisch (aat) ---------- */
Object.assign(EXAMPLES, {
  aat: ["a b c \u00e7 d dh e \u00eb f g gj h hj i j k l ll lj m n nj o p q r rr s sh t th u v x xh y z zh", "Shqip\u00ebria, gjuha, \u00e7aj, xhaxha, shum\u00eb", "Arb\u00ebri, gjak, thesar"]
});
Object.assign(NOTES, {
  aat: `Arvanitisch in griechischer Schrift, Eingabe nach der albanischen Rechtschreibung. Kurztasten: c \u03c4\u03c3, \u00e7 \u03c4\u03c3\u0308, dh \u03b4, \u00eb und e' \u03b5\u0330, gj \u03b3\u0307, h \u03c7, hj \u03c7\u0307, j \u03f3, lj \u03bb\u0307, nj \u03bd\u0307, q \u03ba\u0307, rr \u03c1\u0307, sh \u03c3\u0308, th \u03b8, u \u0223, x d\u03c3, xh d\u03c3\u0308, zh \u03b6\u0307 \u00b7 b, d und u ergeben lateinische Buchstaben (b, d, \u0223), nicht griechische \u00b7 Schluss-Sigma: \u03c3 am Wortende wird \u03c2, ein einzelnes \u03c3 bleibt \u03c3 \u00b7 Die Quelle ist nur Wikipedia (Albanian alphabet, Lingua Arbanitica, \u0391\u03c1\u03b2\u03b1\u03bd\u03af\u03c4\u03b9\u03ba\u03b1) \u00b7 Nicht von Muttersprachlern gepr\u00fcft`
});
/* ---------- Beispiele und Hinweise fuer Pontisch (pnt) ---------- */
Object.assign(EXAMPLES, {
  pnt: ["a b g d e z th i k l m n o p r s t u f ch ps sh tsh tzh ia io x w", "pontiaka', rwmai'ika, kala'tsheman, ganeu'w, do'nti", "the'kw, ospito'pon, cha'son, e'morfa, ega'pesa"]
});
Object.assign(NOTES, {
  pnt: `Pontisch in griechischer Schrift, Eingabe wie Neugriechisch. Kurztasten: sh \u03c7\u030c, tsh \u03c4\u03c3\u030c, tzh \u03c4\u03b6\u030c, ia \u03b9\u03b1, io \u03b9\u03bf, u \u03c5 (u' \u03cd), ou \u03bf\u03c5 \u00b7 Das Ha\u010dek ist das kombinierende Zeichen U+030C \u00b7 Schluss-Sigma: \u03c3 am Wortende wird \u03c2, auch vor dem Ha\u010dek (\u03c4\u03c2\u030c); vor einem Apostroph bleibt \u03c3 \u00b7 Die Quelle ist Wikipedia (Pontic Greek) \u00b7 Nicht von Muttersprachlern gepr\u00fcft`
});
/* ---------- Hinweis fuer N'Ko (nko), E21 (docs/urs-1.8.6/nko.md) ---------- */
/* Ueberschreibt den kuerzeren Eintrag in 37-notes-a.js. Fremde Schriftzeichen stehen als \u-Escapes. */
Object.assign(NOTES, {
  nko: "Alphabet, rechts nach links, Vokale als eigene Buchstaben \u00B7 e \u2192 \u07CB \u00B7 \u025B \u2192 \u07CD \u00B7 o \u2192 \u07CF \u00B7 \u0254 \u2192 \u07D0 \u00B7 n vor Vokal \u2192 \u07E3, sonst \u07D2 (auch n' und \u014B) \u00B7 ny/\u0272 \u2192 \u07E2 \u00B7 gb/g \u2192 \u07DC \u00B7 ch/c \u2192 \u07D7 \u00B7 j \u2192 \u07D6 \u00B7 T\u00F6ne: \u00E1 \u2192 \u07EB \u00B7 \u00E0 \u2192 \u07EC \u00B7 \u01CE \u2192 \u07ED \u00B7 \u00E2 \u2192 \u07EE \u00B7 \u0101 \u2192 \u07EF \u00B7 ~ hinter Vokal oder Ziffer \u2192 \u07F2 \u00B7 \u00E4 \u00F6 \u00FC \u2192 \u07F3 \u00B7 + mit K\u00FCrzel f\u00FCr seltene Zeichen: +dg \u07D1 \u00B7 +nw \u07E0 \u00B7 +nyw \u07E7 \u00B7 +jj \u07E8 \u00B7 +jc \u07E9 \u00B7 +jr \u07EA (archaisch) \u00B7 +h \u07F4 \u00B7 +l \u07F5 \u00B7 +gbak \u07F7 \u00B7 +, +( +) +[ +] \u00B7 Ziffern \u2192 \u07C0\u2013\u07C9 \u00B7 , ! ? ; \u2192 \u07F8 \u07F9 \u061F \u061B \u00B7 Nicht von Muttersprachlern gepr\u00FCft."
});
/* Hinweis zu Makedonisch (mk): ueberschreibt den Eintrag in 37-notes-a.js (docs/urs/makedonisch/makedonisch.md, K12).
   Nur ASCII, Zeichen als Codepoints. */
Object.assign(NOTES, {
  mk: `c \u2192 \u0446 \u00B7 gj/\u01F5 \u2192 \u0453 \u00B7 kj/\u1E31 \u2192 \u045C \u00B7 dz \u2192 \u0455 \u00B7 lj, nj, dzh \u00B7 q \u2192 \u043A\u0432 (qu \u2192 \u043A\u0432) \u00B7 w \u2192 \u0432 \u00B7 x \u2192 \u043A\u0441 \u00B7 y \u2192 \u0458 vor a e i o u, sonst \u0438 \u00B7 \\ trennt (l\\j)`
});
/* ---------- Beispiele und Hinweise fuer Thai (Paiboon, thp), docs/urs/thai/thai.md E22, E33 ---------- */
Object.assign(EXAMPLES, {
  thp: ["Pom5 gin Kaao3", "chaai yaai Kaao daao", "Neuai2 leeri bpriao3"]
});
Object.assign(NOTES, {
  thp: "Paiboon (Wiktionary-Fassung) \u00b7 Silben mit - oder \\ trennen \u00b7 Ton: 1 mittel, 2 tief, 3 fallend, 4 hoch, 5 steigend oder Akzent ` ^ ' ~ \u00b7 Gro\u00dfbuchstabe am Silbenanfang w\u00e4hlt die hohe Klasse, # schaltet Varianten weiter (k# \u0e02, k## \u0e06) \u00b7 ia, eua, ua kurz, iia, eeua, uua lang \u00b7 a# Ro han (ga#m \u0e01\u0e23\u0e23\u0e21), am# \u25cc\u0e31\u0e21, ai# \u0e43, or# \u25cc\u0e47\u0e2d nur mit Endkonsonant \u00b7 reu# \u0e24 \u00b7 + \u0e46, * \u0e2f, $ \u0e3f \u00b7 Das erste Leerzeichen ergibt ZWSP \u00b7 Nicht lesbare Silben bleiben lateinisch \u00b7 Quelle: Wiktionary"
});
/* Zusätzliche Beispielsätze: seit v53 haben alle Schriften genau drei Beispiele, dieser Block ist leer */
const EXTRA_EXAMPLES = {
};
for (const id in EXTRA_EXAMPLES) {
  const list = EXAMPLES[id] || (EXAMPLES[id] = []);
  for (const x of EXTRA_EXAMPLES[id]) if (!list.includes(x)) list.push(x);
}

/* ---------- Beispiele der Schriften aus v65 ---------- */
Object.assign(EXAMPLES, {
  "tkr": ["Tsakhur — Dagestan.","Mikik, Gel'mets, Dagestan.","gh h q kj xq xj k| p| t| ts| ch| dj a| o| u| y|"],
  "ddo": ["Tsez — Dagestan, Tsunta, Kidero.","Tsunta, Kidero, Dagestan.","ā gh h q kj xq lq l| k| p| t| ts| ch| x|"],
  "kjj": ["Xinalug, Azerbajdjan, Kuba.","Kuba, Xinalug, Gyulyustan.","ae oe ue ə gh q kj xq xj lq kh x| k| p| t| ts| ch| dj dz w"],
  "ani": ["Andi — Dagestan.","Botlikh, Rikvani, Dagestan.","gh h q kj xq xj lq lj zq g| k| p| t| ts| ch| kk ss"],
  "udi": ["udin muz — Azerbajdjan.","Nidj, Oguz, Gabala.","ae oe ue a\" gh h q xq dj dj| zh| k| p| t| ts| ch| sh| c` ch` kg"],
  "ttt": ["Zhuhuri — Derbent.","Derbent, Kuba, Dagestan.","gh h g| xj ue ch zh sh"],
  "yrk": ["nenehcya` vada","Salekhard, Yamal, Nadym.","ng ñ ` `` eh ya yu yo ye y"],
  "kca": ["Khanty — Khanty-Mansijsk.","Salekhard, Surgut, Kazym.","ng ñ oe ö ue ü ê tj ă ə lj nj lh"],
  "mns": ["Man'si — Khanty-Mansijsk.","Sos'va, Tavda, Ob'.","ng a_ e_ i_ o_ u_ y_ eh_ yu_ ya_ yo_ ā ē ī ō ū"],
  "sel": ["Sel'kup — Tomsk, Yamal.","Tazovskij, Tomsk, Krasnosel'kup.","ng ñ oe ö"],
  "eve": ["Even — Magadan, Yakutiya.","Okhot\\sk, Kamchatka, Amur.","ng ñ oe ö ō e"],
  "gld": ["Nanaj — Khabarovsk.","Amur, Sikhoteh-Alin', Khabarovsk.","yo yu ya ye yje ' \" eh x c shch"],
  "itl": ["Itel'men — Kamchatka, Tigil'.","Kamchatka, Tigil', Kovran.","ă ŏ w q ng lh lj nj h ə k` p` t` ch` q`"],
  "dlg": ["Dolgan — Tajmyr, Khatan\\ga.","Dudinka, Norilsk, Tajmyr.","ng ñ oe ö ue ü h e ye"],
  "kpy": ["nymylan — chav`chyvehn.","Kamchatka, Palana, Ossora.","q ng v` g` eh ya yu yo ye y"],
  "alr": ["nəməl\"u","Vyvenka, Khajlino, Kamchatka.","ə gh q ng g` v` \""],
  "niv": ["nivxgu","Sakhalin, Nikolaevsk, Amur.","gq gh ghq k` q q` ng p` t` r^ xh xq"],
  "neg": ["Neghida hehsehnin","Khabarovsk, Amur, Nikolaevsk.","gh nj eh"],
  "ude": ["Udieh — Khabarovsk.","Bikin, Iman, Primor'e.","dz ng nj ə w"],
  "tof": ["Tofa — Tofalarija.","Irkut\\sk, Nizhneudinsk, Gutara.","gh ə ï i_ q ng oe ö ue ü h dj"],
  "ess": ["Ungazigqmit","Chukotka, Provideniya, Novoye Chaplino.","gq q lq nq ng w xh"],
  "krl": ["Dyadya Rimusan Suarnat","Petrozavodsk, Kondopoga, Sortavala.","ä ö ü ae oe ue"],
  "sjd": ["Kīllt sām' kīll","Lovozero, Murmansk, Kola.","ā ǟ ē ī ō ū ä ë lh mh nh ng rh jh h x"],
  "gag": ["Gagauz, Komrat, Moldova.","Komrat, Chadyr-Lunga, Moldova.","ä ö ü dj dzh ç ş zh y j"],
  "wbl": ["x^ik zik","Pamir, Khorog, Badakhshan.","w g^ d^ t^ x^ d~ t~ zh~ ch~ j~ sh~ gh q h j dz ə yj"],
  "bs": ["Bosna i Hercegovina, Sarajevo, Banja Luka.","Bosanski jezik se piše latinicom i ćirilicom.","č ć š ž đ dž lj nj"]
});

/* ---------- Beispiele für Arabisch, Umschrift (eigene Sätze) ---------- */
Object.assign(EXAMPLES, {
  "ar": ["mar\u1E25ab\u0101 bikum", "al-\u02BFarabiyyah lughah jam\u012Blah", "kayfa 7aaluka y\u0101 \u1E63ad\u012Bq\u012B"]
});
/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 2: arabische Schriften) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. */
Object.assign(EXAMPLES, {
  xej: ["Zhongguo, Huizu, Xiao'erjing", "Lanzhou, Linxia, Xi'an, Yinchuan, Xining, Wuzhong, Guyuan", "ba pa ma fa da ta na la ga ka ha ji qi xi zhi chi shi ri zi ci si"],
  ugar: ["uyghur tili", "Ürümchi, Qeshqer, Turpan, Xoten, Aqsu, Ghulja, Qumul", "a b p t j ch x d r z zh s sh gh f q k g ng l m n h o u ö ü w é e i y"],
  kkar: ["qazaq tili", "Ile, Altay, Tarbaghatay, Qaramay, Kuytun", "a ae b v g gh d e zh z iy k q l m n ng o oe p r s t w u ue f x h H ch sh y i iyw iya"],
  shi: ["tashlHit", "agadir, tiznit, tarudant, tafrawt, warzazat", "a i u b t j H x d r z Z s sh S D T gh ` f q k g l m n h w y"],
  ks: ["kaaeshur", "srinagar, anantnag, baramula, sopor, pahalgam, gulmarg", "a aa i ii y yy u uu e ee o oo ae aae oe ooe, p b t d tt dd k g ph th tth kh ts tsh ch chh j s z sh h m n w r rr l q x f gh S T D Z H"],
  sw: ["kiswahili", "mombasa, zanzibar, lamu, kilwa, tanga, pemba", "a e i o u b p t th j ch kh d dh r z s sh gh f v k g l m n ng' ny w h y"]
});
Object.assign(NOTES, {
  xej: "Eingabe in Pinyin. Das Programm zerlegt jedes Wort selbst in Silben; ' oder - trennt von Hand (xi'an). Zwischen den Silben steht ein ZWNJ. v und ü gelten gleich, Tonzahlen (ma3) und Tonzeichen (mǎ) entfallen. Arabische Wörter stehen in [eckigen Klammern] oder mit @ vor einem Wort (Eingabe wie bei Arabisch). Der Schalter „Schreibung von q und j“ wählt Moschee-System oder Linxia. Silben ohne Eintrag in der Tabelle (ei, eng, den, kei) und das r-Suffix fehlen; solche Stücke bleiben lateinisch. Nicht von Muttersprachlern geprüft.",
  ugar: "Eingabe in der uigurischen Lateinschrift (ULY): ch gh ng sh zh und q x j y h w; die Vokale a e é i o ö u ü schreibst du immer aus. ASCII-Ersatz: ee für é, oe für ö, ue für ü. Das Hamza ئ steht automatisch am Wortanfang und nach einem Vokal; \\ davor unterdrückt es. ' oder \\ trennt Buchstaben (n'g statt ڭ), ' wird sonst weggelassen. Nicht von Muttersprachlern geprüft.",
  kkar: "ASCII-Eingabe mit Digraphen (gh ng zh ch sh), H = ح, x = خ, h = ھ; zusätzlich werden ä ö ü ğ ñ ş ç akzeptiert. Die Wortmarke ٴ für weiche Wörter setzt das Programm selbst, wenn nur vordere Vokale (ae oe ue i) vorkommen und weder a o u y noch q gh noch e k g; \\ am Wortanfang unterdrückt sie, ~ erzwingt sie. \\ trennt auch Digraphe (n\\g), ' wird weggelassen. Х schreiben die Quellen teils mit ح, teils mit خ. ц (ts), ё (iyo) und э (e) sind abgeleitet, nicht belegt. Nicht von Muttersprachlern geprüft.",
  shi: "Backtick ` ergibt ع, \\ trennt. g ergibt ݣ, Z und ẓ ergeben ڞ, Z~ das gewöhnliche ظ. Die Großbuchstaben S T D H sind emphatisch (ص ط ض ح), auch am Wortanfang: Namen klein schreiben; ebenso ṣ ṭ ḍ ḥ. Angenommen werden ɣ γ (غ), ɛ ε (ع), c š (ش), ž (ژ), ṛ (ر). a steht nur am Wortanfang und -ende (ا), i und u sind Buchstaben (ي و), am Anfang mit ا; aa ergibt immer ا. ' wird weggelassen. Nicht von Muttersprachlern geprüft.",
  ks: "Vokalzeichen stehen immer (Teil der Rechtschreibung): a aa i ii u uu e ee o oo, y yy für ɨ, ae aae oe ooe. y vor einem Vokal ist der Halbvokal ی; \\ trennt (y\\a). tt dd rr ergeben ٹ ڈ ڑ, ts ژ, ch چ; aspiriert ph th tth kh tsh chh. Lehnlaute: q x f gh, ` für ع, S T D Z H, s~ ث, z~ ذ. ' nach einem Konsonanten ergibt ؠ, ~ nach einem Vokal die Nasalierung. Nicht umgesetzt: Jazm über -r/-j, feine Zeichenreihenfolge. Nicht von Muttersprachlern geprüft.",
  sw: "Die Vokalzeichen (Schalter, Standard an) sind a e i o u als ◌َ ◌ٖ ◌ِ ◌ٗ ◌ُ; Betonungsträger gibt es nicht. Hamza am Wortanfang und nach Vokalen setzt das Programm selbst. t~ d~ ergeben ٹ ڈ, T D S Z H ط ض ص ظ ح, Backtick ع. ' macht aspiriert (p' t' k' ch'). mb nd ng nj sind Vorgenasale, m\\b ein silbisches m, ng' ergibt نݝ. \\ trennt (t\\h). Keine einheitliche Norm. Nicht von Muttersprachlern geprüft."
});
/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 3: Brahmi-Schriften) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. */
Object.assign(EXAMPLES, {
  "new": ["nepaal, kaaThamaaNDau, lalitapur, bhak^tapur, kiir^tipur, thimi", "paTan, banepaa, dhulikhel, nagarkoT, panauti", "ka kha ga gha ~Na ~Nha ca cha ja jha ~na ~nha Ta Tha Da Dha Na ta tha da dha na nha pa pha ba bha ma mha ya ra rha la lha wa sha Sha sa ha qa za fa x GY kRi kRRi kLi kLLi kaM kaH ka.N k^ |"]
});
Object.assign(NOTES, {
  "new": "Newa (Prachalit) für Nepal Bhasa, Eingabe nach Hindi-Konvention (kh, Th, N, sh, Sh). Murmellaute: ~Nh ~nh nh mh rh lh; \\ trennt (n\\h), ^ setzt das Virama. Vokalisches R und L: Ri RRi Li LLi. x und GY sind Konjunkte, q K G z f .D .Dh bilden Nukta-Formen (für Newar nicht belegt). Ziffern bleiben unverändert. Nicht von Muttersprachlern geprüft."
});
/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 3: Lepcha) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. */
Object.assign(EXAMPLES, {
  lep: ["roong ring, mayel lyang, kalimpong, sikkim", "gangtok, namchi, pelling, tashiding, yuksom", "ka kla kha ga gla nga ca cha ja nya ta tha da na pa pla pha fa fla ba bla ma mla tsa tsha dza za ya ra la ha hla va sa sha wa Ta Tha Da ka kaa ki ko koo ku kuu ke kra kya krya kak kam kal kan kap kar kat kang king ka^ ki^ 'a 'i 'ya #0123456789"]
});
Object.assign(NOTES, {
  lep: "Lepcha (Róng) mit Latein-Eingabe nach r12a und Wikipedia. Konsonant plus Vokal (a = inhärent) ist eine Silbe. Konsonant ohne Vokal nach einer Silbe: Endzeichen (k m l n p r t ng); y und r vor dem Vokal: Zeichen unter dem Buchstaben; kl gl pl fl bl ml hl: eigene Buchstaben; z = dz; ^ = RAN, ' = Träger ᰣ (auch mit y/r: 'ya). T Th D: ṭ ṭh ḍ (nur groß). #12 ergibt Lepcha-Ziffern. \\ trennt. Nicht von Muttersprachlern geprüft."
});
/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 3: Batak) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. */
REGIONS.find((r) => r.name === "Südostasien").ids.push("bbc");
SCRIPTGROUPS.find((g) => g.name === "Indonesische Schriften").ids.push("bbc");
SCRIPT_OF.bbc = "Indonesische Schriften";
Object.assign(EXAMPLES, {
  bbc: ["toba, samosir, balige, parapat, tarutung, siborongborong", "horas, mauliate, hita, dongan, tondi, ambar, sombaon, nyaman", "a i u e é è ê o, ka ha ba pa ta da ga ja sa ma na nga nya ra la wa ya ca fa va za qa ki ku ke ko, kak kah kang kam kan kap kar kat, ka\\ng"]
});
Object.assign(NOTES, {
  bbc: "Batak (Toba), Eingabe in lateinischer Schreibung. a ist inhärent; i und u am Anfang ergeben ᯤ ᯥ, e é è ê ergeben ᯩ. Ein Konsonant ohne Vokal bekommt den Pangolat ᯲; nur ng und h am Silbenende werden zu ᯰ ᯱ. h und k ergeben beide ᯂ. Fremdlaute: f v → p, z → j, c → ᯚ᯦, q → k. nd und mb sind zwei Buchstaben. \\ trennt (ka\\ng). Ziffern und Satzzeichen bleiben. Nicht von Muttersprachlern geprüft."
});
/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 4: Todhri, Alttürkisch) ---------- */
/* Eigene Wörter und Namen, nicht von Muttersprachlern geprüft. */
Object.assign(EXAMPLES, {
  todr: ["shqip, mirë, faleminderit, bukuri, shtëpi, ndihmë, mbrëmje", "gjuha, ngjyrë, xhaketë, nxënës, kristi, çaj, zhurmë, rrugë, llampë, dhe", "a b c ç d dh e ë f g gj h i j k l ll m n nj o p q r rr s sh t th u v x xh y z zh, mb nd ng ngj nx nxh sht st sk ps, as~ hj jy, γ ϛ ξ χ ψ ω, n\\d"],
  otk: ["tengri, bilge kagan, oguz, otuz, kul tegin", "bashliq, tashi, otuz, oq, ötüken, qilich, anchi, alt, qant", "a ae i ii o u oe ue e, b d g gh l n r s t y j k q, ch sh ng ny z m p, ich iiq nch lt nt ash bash ot oq oek, b~ba t~a, a\\sh"]
});
Object.assign(NOTES, {
  todr: "Todhri (Albanisch, 18. Jh.), Eingabe nach dem modernen albanischen Alphabet. Digraphen dh gj ll nj rr sh th xh zh; ç = c~ oder ç, ë = e~ oder ë. Vorgenasale (mb nd ng ngj nx nxh) und Cluster (sht st sk ps) setzt das Programm automatisch, \\ verhindert das (n\\d). as~ = AS, hj = HJ, jy = JY; auch γ ϛ ξ χ ψ ω. Ziffern, Satzzeichen und Akzente bleiben. Nicht von Muttersprachlern geprüft.",
  otk: "Alttürkisch (Orkhon), von rechts nach links. Vokale a o u i e, ae oe ue (ä ö ü), ii (ı); alle Vokale werden geschrieben. Hart oder weich folgt aus dem ersten Vokal des Wortes (ohne Vokal hart); ~ nach dem Konsonanten erzwingt weich (t~). k/q und g/gh sind je ein Paar; ch sh ng ny z m p. Ligaturen automatisch (ich iiq nch lt nt ash bash ot ut oq uq oek), \\ trennt. Leerzeichen werden zum Trenner U+205A. Nur Orkhon-Zeichen, dazu e als Yenisei-Zeichen. Nicht von Muttersprachlern geprüft."
});
/* ---------- Beispiele und Hinweise 1.8.1 (Imperial Aramaic, Kyprische Silbenschrift) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. */
Object.assign(EXAMPLES, {
  armi: ["'rm, mlk, byt, 'b, 'm", "dmsq, bbl, nynwh, 'shwr", "' b g d h w z H T y k l m n s ` p C q r sh t"],
  cprt: ["a-to-ro-po-se", "pa-po-se, ku-ri-o-ne, ta-ma-so-se, sa-la-mi-ne, ki-ti-o-ne", "a e i o u ja jo ka ke ki ko ku la le li lo lu ma me mi mo mu na ne ni no nu pa pe pi po pu ra re ri ro ru sa se si so su ta te ti to tu wa we wi wo xa xe za zo"]
});
Object.assign(NOTES, {
  armi: "Imperial Aramaic (Reichsaramäisch), von rechts nach links. Eingabe wie bei Phönizisch: ' b g d h w z H T y k l m n s ` p C q r sh t; H T C stehen für ḥ ṭ ṣ, Backtick für ʿ, ' für ʾ. Gro\u00df- und Kleinschreibung wird nur bei h und H sowie t und T unterschieden. Die Schrift hat keine Vokalzeichen; Vokale bleiben unverändert. \\ trennt (s\\h). Nicht von Muttersprachlern geprüft.",
  cprt: "Kyprische Silbenschrift, von rechts nach links. Eingabe silbenweise wie bei Linear B (a-to-ro-po-se); - und \\ werden nicht ausgegeben. 55 Zeichen: a e i o u, ja jo und die Reihen k l m n p r s t w (wu fehlt), xa xe, za zo. Bei Silben ohne Zeichen (ze) bleibt der Konsonant lateinisch, der Vokal wird zum Zeichen (z𐠁). Nicht von Muttersprachlern geprüft."
});
/* ---------- Selkupisch (sel): Beispiele und Hinweis, Runde 3 (#67) ---------- */
/* Ueberschreibt EXAMPLES.sel aus 40a-examples-v65.js. Fremde Zeichen stehen als \u-Escapes. */
Object.assign(EXAMPLES, {
  sel: ["Sel'kup \u2014 Tomsk, Yamal.", "Tazovskij, Tomsk, Krasnosel'kup.", "ng \u00F1 q \u0259 \u00FC ue \u00E4 ae \u00EF i: o: \u00F6 oe a= ya="]
});
Object.assign(NOTES, {
  sel: "Nordselkupisch (Taz): ng/\u00F1 \u2192 \u04C8 \u00B7 q \u2192 \u04C4 \u00B7 \u0259 \u2192 \u04D9 \u00B7 \u00F6/oe \u2192 \u04E7 \u00B7 o: \u2192 \u04E9 \u00B7 \u00FC/ue \u2192 \u04F1 \u00B7 \u00E4/ae \u2192 \u04D3 \u00B7 \u00EF/i: \u2192 \u0456 \u00B7 = hinter einem Vokal setzt den Makron f\u00FCr lange Vokale (a= \u2192 \u0430\u0304, o:= \u2192 \u04E9\u0304, ya= \u2192 \u044F\u0304) \u00B7 Doppelpunkt nach i oder o und = nach einem Vokal werden mitgewandelt, \\ davor l\u00E4sst sie stehen (o\\:, a\\=) \u00B7 ue ergibt \u04F1, f\u00FCr \u0443 + \u0435 schreibe u\\e \u00B7 S\u00FCdselkupisch fehlt \u00B7 Nicht von Muttersprachlern gepr\u00FCft."
});
/* ---------- Chantisch (kca): Beispiele und Hinweis, Runde 3 (#86) ---------- */
/* Ueberschreibt EXAMPLES.kca aus 40a-examples-v65.js. Fremde Zeichen stehen als \u-Escapes. */
Object.assign(EXAMPLES, {
  kca: ["Khanty \u2014 Khanty-Mansijsk.", "Salekhard, Surgut, Kazym.", "w ng \u00f1 oe \u00f6 ue \u00fc \u00ea tj \u0103 \u0259 lj nj lh"]
});
Object.assign(NOTES, {
  kca: "Nordchantisch (Kasym): ng/\u00f1 \u2192 \u04c8 \u00b7 \u00f6/oe \u2192 \u04e9 \u00b7 \u00fc/ue \u2192 \u045e \u00b7 \u00ea \u2192 \u0454 \u00b7 \u0103 \u2192 \u04d1 \u00b7 \u0259 \u2192 \u04d9 \u00b7 tj \u2192 \u1c8a (Tje) \u00b7 lj \u2192 \u0459 \u00b7 nj \u2192 \u045a \u00b7 lh \u2192 \u0513 \u00b7 v/w \u2192 \u0432 \u00b7 ja jo ju je und ya yo yu ye ergeben \u044f \u0451 \u044e \u0435, f\u00fcr \u0439 + Vokal schreibe j\\a, j\\o, j\\u, j\\e \u00b7 f\u00fcr \u0442 + \u0439, \u043b + \u0439, \u043d + \u0439, \u0443 + \u0435 schreibe t\\j, l\\j, n\\j, u\\e \u00b7 Tje ist neu im Unicode (2024) und fehlt in manchen Schriften \u00b7 Nicht von Muttersprachlern gepr\u00fcft."
});
/* ---------- Ewenkisch (evn) und Ewenisch (eve): Beispiele und Hinweise, Makron (#70) ---------- */
/* Beispiel 1 und 2 bleiben, Beispiel 3 zeigt die neuen Eingaben. Fremde Zeichen stehen als \u-Escapes. */
EXAMPLES.evn = [EXAMPLES.evn[0], EXAMPLES.evn[1], "ng \u00f1 ya yu yo e ye aa ee ii yaa jee yy a\\a"];
EXAMPLES.eve = [EXAMPLES.eve[0], EXAMPLES.eve[1], "ng \u00f1 oe \u00f6 \u014d e aa ee yaa jee \u00f6\u00f6 oeoe"];
Object.assign(NOTES, {
  evn: "Ewenkisch (Evenki): ng/\u00f1 \u2192 \u04c8 \u00b7 e \u2192 \u044d immer, \u0435 nur \u00fcber ye/je \u00b7 ya yu yo ye und ja ju jo je \u2192 \u044f \u044e \u0451 \u0435 \u00b7 y \u2192 \u044b \u00b7 w \u2192 \u0432 \u00b7 Lange Vokale mit dem kombinierenden Makron: Vokal + Makron tippen oder verdoppeln: aa ee ii oo uu yy \u2192 \u0430\u0304 \u044d\u0304 \u0438\u0304 \u043e\u0304 \u0443\u0304 \u044b\u0304, yaa/jaa \u2192 \u044f\u0304, yee/jee \u2192 \u0435\u0304, yuu/juu \u2192 \u044e\u0304, yoo/joo \u2192 \u0451\u0304 \u00b7 Aa und AA ergeben \u0410\u0304 \u00b7 a\\a trennt zwei gleiche Vokale ohne L\u00e4nge \u00b7 shch \u2192 \u0449, \" \u2192 \u044a, ' \u2192 \u044c f\u00fcr Lehnw\u00f6rter \u00b7 Nicht von Muttersprachlern gepr\u00fcft",
  eve: "Ewenisch (Even): ng/\u00f1 \u2192 \u04c8 \u00b7 oe/\u00f6 \u2192 \u04e9 \u00b7 \u014d \u2192 \u043e\u0304 \u00b7 e \u2192 \u044d immer, \u0435 nur \u00fcber ye/je \u00b7 ya yu yo ye und ja ju jo je \u2192 \u044f \u044e \u0451 \u0435 \u00b7 y \u2192 \u044b \u00b7 w \u2192 \u0432 \u00b7 Lange Vokale mit dem kombinierenden Makron: Vokal + Makron tippen oder verdoppeln (aa ee ii oo uu yy, yaa yee yuu yoo auch mit j) \u00b7 \u00f6\u00f6 und oeoe \u2192 \u04e9\u0304 \u00b7 a\\a trennt zwei gleiche Vokale ohne L\u00e4nge \u00b7 Die offizielle Orthographie markiert die L\u00e4nge nicht \u00b7 Nicht von Muttersprachlern gepr\u00fcft"
});
const VOWELS = "аеёиіоуыэюяәөүӣӯӕұӑӗӳӧӱӓӥ";

const ruYe = (atStart, afterVowel, prev) =>
  (atStart || afterVowel || "ьъ".includes(prev)) ? "е" : "ье";
const eStart = (atStart) => atStart ? "э" : "е";

const CTX = {
  ru: {
    e:  (atStart, afterVowel) => (atStart || afterVowel) ? "э" : "е",
    ye: ruYe,
    je: ruYe
  },
  be: {
    e:  () => "э",
    ye: ruYe,
    je: ruYe
  },
  uz: { e: eStart },
  ky: { e: eStart },
  tg: { e: eStart }
};
CTX.tt = CTX.ru;
CTX.myv = CTX.ru;
CTX.mdf = CTX.ru;
["kk","ba","cv","ce","os","av","kbd","xal","kv","udm","mhr","alt","kjh","tk","kaa","ug","krc","kum","abq","mrj","ckt","cjs"].forEach(id => { CTX[id] = { e: eStart }; });
/* Neugriechisch: b am Wortanfang μπ, sonst β (prüft den vorigen Ausgabebuchstaben selbst; Entscheidung E2) */
CTX.el = { b: (atStart, afterVowel, prev) => /\p{L}/u.test(prev || "") ? "β" : "μπ" };
/* Armenisch hy und hyw: Gro\u00dfschrift bei \u00f6 und \u00fc nur, wenn das Wort aus mindestens zwei Buchstaben besteht und alle gro\u00df sind (A19, W12) */
const hyWortGross = (text, i) => {
  if (!/\p{Lu}/u.test(text[i])) return false;
  let n = 1, a = i - 1, b = i + 1;
  while (a >= 0 && /\p{L}/u.test(text[a])) { if (!/\p{Lu}/u.test(text[a])) return false; n++; a--; }
  while (b < text.length && /\p{L}/u.test(text[b])) { if (!/\p{Lu}/u.test(text[b])) return false; n++; b++; }
  return n >= 2;
};
CTX.hy = {
  "\u00f6": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0545\u0548" : "\u0575\u0578",
  "\u00fc": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0545\u0548\u0552" : "\u0575\u0578\u0582"
};
CTX.hyw = {
  "\u00f6": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u0537\u0555" : "\u0567\u0585",
  "\u00fc": (atStart, afterVowel, prev, text, i) => hyWortGross(text, i) ? "\u053b\u0552" : "\u056b\u0582"
};

const keysOf = {};
/* Akzente bei ru, be, uk, bg und mk nach docs/urs/akzent-slawisch/akzent-slawisch.md (E13 bis E30) und
   akzent-slawisch-zeichenliste.md. Die Datei laeuft nach 41-context.js (CTX) und vor 43-keysof.js (Schluesselliste).
   Karten und CTX-Eintraege werden ersetzt statt veraendert, damit tt, myv und mdf unberuehrt bleiben (E13).
   Das Zeichen U+00B4 (und bei bg und mk der Backtick) wird nur hinter einem Vokal zum Kombinationszeichen
   (E18), sonst bleibt es ein loses Zeichen (E24). Nur ASCII, Zeichen als Codepoints. */
(() => {
  const ACUTE = "\u0301", GRAVE = "\u0300", TOTTASTE = "\u00b4";
  const grave = (extra) => Object.assign({
    "\u00e0": "\u0430", "\u00e8": "\u0435", "\u00ec": "\u0438", "\u00f2": "\u043e", "\u00f9": "\u0443",
    "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0438", "\u00f3": "\u043e", "\u00fa": "\u0443"
  }, extra);
  const be = {
    "\u00e1": "\u0430", "\u00e9": "\u044d", "\u00ed": "\u0456", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u044b"
  };
  for (const p of ["i", "j", "y"]) {
    be[p + "\u00e9"] = "\u0435"; be[p + "\u00e1"] = "\u044f"; be[p + "\u00fa"] = "\u044e"; be[p + "\u00f3"] = "\u0451";
  }
  const AKZENT = {
    ru: { vowels: "\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f", mark: ACUTE, backtick: false,
      keys: { "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0438", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u044b" } },
    be: { vowels: "\u0430\u0435\u0451\u0456\u043e\u0443\u044b\u044d\u044e\u044f", mark: ACUTE, backtick: false, keys: be },
    uk: { vowels: "\u0430\u0435\u0454\u0438\u0456\u0457\u043e\u0443\u044e\u044f", mark: ACUTE, backtick: false,
      keys: { "\u00e1": "\u0430", "\u00e9": "\u0435", "\u00ed": "\u0456", "\u00f3": "\u043e", "\u00fa": "\u0443", "\u00fd": "\u0438" } },
    bg: { vowels: "\u0430\u0435\u0438\u043e\u0443\u044a\u044e\u044f", mark: GRAVE, backtick: true,
      keys: grave({ "\u1ef3": "\u044a", "\u00fd": "\u044a" }) },
    mk: { vowels: "\u0430\u0435\u0438\u043e\u0443\u0440\u043b", mark: GRAVE, backtick: true,
      keys: grave({ "\u0155": "\u0440", "\u013a": "\u043b" }) }
  };
  for (const id of Object.keys(AKZENT)) {
    const z = AKZENT[id];
    const add = {};
    add[TOTTASTE] = z.mark;
    if (z.backtick) add["`"] = z.mark;
    for (const k of Object.keys(z.keys)) add[k] = z.keys[k] + z.mark;
    SCHEMES[id].map = Object.assign({}, SCHEMES[id].map, add);
    const onVowel = (atStart, afterVowel, prev) => (prev && z.vowels.includes(prev.toLowerCase())) ? z.mark : null;
    const ctx = Object.assign({}, CTX[id] || {});
    ctx[TOTTASTE] = onVowel;
    if (z.backtick) ctx["`"] = onVowel;
    CTX[id] = ctx;
  }
  /* Jotierung bei ru und uk (#306, #313, docs/urs/akzent-slawisch/akzent-slawisch.md, J1 bis J10).
     ru: ia, io, iu, ie nach J11 (E5, E6), j nach Konsonant ergibt \u044c nach E8. uk: ia und iu ergeben ja und ju (J14), io ist kein Schluessel mehr (J5); je ergibt das Zeichen fuer je,
     ie ergibt i und e getrennt, ii ergibt i und das Zeichen fuer ji (J9). Die Formen mit Akzent (ja, ju, jo, je, ji)
     werden vorkomponiert zerlegt; bei ru folgen je und ye dem Kontext je (ruYe). */
  const PRE = { a: "\u00e1", e: "\u00e9", i: "\u00ed", o: "\u00f3", u: "\u00fa" };
  const YA = "\u044f", YU = "\u044e", YE = "\u0435", YO = "\u0451", UE = "\u0454", UI = "\u0457";
  const JOT = {
    ru: {
      plain: { ia: "\u0438\u0430", io: "\u0438\u043e", iu: "\u0438\u0443", ie: "\u0438\u0435" },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, jo: YO, yo: YO },
      ye: true,
      iot: true,
      softJ: true
    },
    uk: {
      plain: { je: UE, ie: "\u0456\u0435", ii: "\u0456\u0457" },
      acc: { ja: YA, ju: YU, ya: YA, yu: YU, ia: YA, iu: YU, ji: UI, yi: UI, je: UE, ye: UE }
    }
  };
  for (const id of Object.keys(JOT)) {
    const j = JOT[id];
    const map = Object.assign({}, SCHEMES[id].map, j.plain);
    const ctx = Object.assign({}, CTX[id] || {});
    for (const k of Object.keys(j.acc)) map[k.slice(0, -1) + PRE[k.slice(-1)]] = j.acc[k] + ACUTE;
    if (j.ye) {
      const base = ctx.je;
      for (const p of ["j", "y"]) {
        map[p + PRE.e] = YE + ACUTE;
        ctx[p + PRE.e] = (atStart, afterVowel, prev) => base(atStart, afterVowel, prev) + ACUTE;
      }
    }
    if (j.iot) {
      const IOT = { a: [YA, "\u0438\u0430"], o: [YO, "\u0438\u043e"], u: [YU, "\u0438\u0443"], e: [YE, "\u0438\u0435"] };
      for (const v of Object.keys(IOT)) {
        const jot = IOT[v][0], sep = IOT[v][1];
        const pick = (atStart, afterVowel, prev) => (atStart || afterVowel || "\u044c\u044a".includes(prev)) ? jot : sep;
        ctx["i" + v] = pick;
        map["i" + PRE[v]] = sep + ACUTE;
        ctx["i" + PRE[v]] = (atStart, afterVowel, prev) => pick(atStart, afterVowel, prev) + ACUTE;
      }
    }
    if (j.softJ) {
      const KONS = "\u0431\u0432\u0433\u0434\u0436\u0437\u043a\u043b\u043c\u043d\u043f\u0440\u0441\u0442\u0444\u0445\u0446\u0447\u0448\u0449";
      ctx.j = (atStart, afterVowel, prev) => (prev && KONS.includes(prev.toLowerCase())) ? "\u044c" : "\u0439";
    }
    SCHEMES[id].map = map;
    CTX[id] = ctx;
  }
  /* uk: jo und yo (J8, J10). Wortanfang und nach Vokal: j plus o. Nach dem Weichheitszeichen nur o. Nach einem anderen
     Konsonanten: Weichheitszeichen plus o. Nach j-Zeichen, Hartzeichen und anderen Zeichen: j plus o. Mit Akzent steht
     U+0301 immer hinter dem o. */
  const UK_VOWELS = "\u0430\u0435\u0454\u0438\u0456\u0457\u043e\u0443\u044e\u044f";
  const JO = "\u0439\u043e", SOFT_O = "\u044c\u043e", ONLY_O = "\u043e";
  const ukJo = (atStart, afterVowel, prev) => {
    const p = (prev || "").toLowerCase();
    if (atStart || UK_VOWELS.includes(p)) return JO;
    if (p === "\u044c") return ONLY_O;
    return (/\p{L}/u.test(p) && p !== "\u0439" && p !== "\u044a") ? SOFT_O : JO;
  };
  const ukMap = Object.assign({}, SCHEMES.uk.map);
  const ukCtx = Object.assign({}, CTX.uk);
  for (const p of ["j", "y"]) {
    ukMap[p + "o"] = JO;
    ukCtx[p + "o"] = ukJo;
    ukMap[p + PRE.o] = JO + ACUTE;
    ukCtx[p + PRE.o] = (atStart, afterVowel, prev) => ukJo(atStart, afterVowel, prev) + ACUTE;
  }
  /* uk: yy vor a, u, e, i mit Akzent (E11, J13): Akut hinter dem ganzen Ergebnis (E21). */
  const YY = { a: "\u0438\u044f", u: "\u0438\u044e", e: "\u0438\u0454", i: "\u0438\u0457" };
  for (const v of Object.keys(YY)) ukMap["yy" + PRE[v]] = YY[v] + ACUTE;
  SCHEMES.uk.map = ukMap;
  CTX.uk = ukCtx;
})();
/* Bulgarisch: jo und yo nach einem Konsonanten ergeben \u044c\u043e (E33 in docs/urs/akzent-vor-vokal/akzent-vor-vokal.md).
   Die Datei laeuft nach 42-slawisch-akzent.js und vor 43-keysof.js. Am Wortanfang und nach einem Vokal gibt die
   Kontextfunktion null zurueck, dann gelten die kuerzeren Schluessel j, y und o wie bisher. Nur ASCII, Zeichen als Codepoints. */
(() => {
  const VOKALE = "\u0430\u0435\u0438\u043e\u0443\u044a\u044e\u044f";
  const nachKonsonant = (atStart, afterVowel, prev) =>
    (prev && /\p{L}/u.test(prev) && !VOKALE.includes(prev.toLowerCase())) ? "\u044c\u043e" : null;
  SCHEMES.bg.map = Object.assign({}, SCHEMES.bg.map, { jo: "\u044c\u043e", yo: "\u044c\u043e" });
  const ctx = Object.assign({}, CTX.bg || {});
  ctx.jo = nachKonsonant;
  ctx.yo = nachKonsonant;
  CTX.bg = ctx;
})();
/* Gagausisch (gag, Kyrillisch): Karte und Kontext nach docs/urs/gagausisch/ (F1 bis F5, Abschnitte B und C, Version 1.8.5).
   Die alte Karte in 33a-cyrillic-v65.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js). Konverter und Nachbearbeitung: 48d-gagausisch.js.
   y (F4): j-Laut (U+0439), wenn ein Vokalbuchstabe davor oder danach steht, sonst U+044B; yy am Wortanfang oder nach Vokal = U+0439 U+044B,
   nach Konsonant = U+044B U+0439. Nur ASCII, Zeichen als Codepoints. */
SCHEMES.gag.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "d": "\u0434",
  "e": "\u0435", "z": "\u0437", "k": "\u043a", "l": "\u043b",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f",
  "r": "\u0440", "s": "\u0441", "t": "\u0442", "u": "\u0443",
  "f": "\u0444", "g": "\u0433", "h": "\u0445", "i": "\u0438",
  "j": "\u0436", "zh": "\u0436", "\u0131": "\u044b", "y": "\u0439",
  "yy": "\u0439\u044b", "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ya_": "\u044f", "yu_": "\u044e", "yo_": "\u0451", "ye": "\u0435",
  "\u00e4": "\u04d3", "ae": "\u04d3", "\u00f6": "\u04e7", "oe": "\u04e7",
  "\u00fc": "\u04f1", "ue": "\u04f1", "c": "\u04c2", "dj": "\u04c2",
  "dzh": "\u04c2", "\u00e7": "\u0447", "ch": "\u0447", "\u015f": "\u0448",
  "\u0219": "\u0448", "sh": "\u0448", "shch": "\u0449", "\u015f\u00e7": "\u0449",
  "\u0219\u00e7": "\u0449", "\u0163": "\u0446", "\u021b": "\u0446", "tz": "\u0446",
  "\u00ea": "\u044d", "e_": "\u044d", "\"": "\u044a", "'": "\u044c",
  "w": "\u0432", "q": "\u043a", "qu": "\u043a\u0432", "x": "\u043a\u0441"
};
SCHEMES.gag.type = "gag";
(() => {
  const VOKAL_NACH = /[aeiou\u0131\u0130\u00e4\u00f6\u00fc\u00ea]/i;
  CTX.gag = {
    y: (atStart, afterVowel, prev, text, i) =>
      (afterVowel || VOKAL_NACH.test((text || "").charAt((i || 0) + 1))) ? "\u0439" : "\u044b",
    yy: (atStart, afterVowel) => (atStart || afterVowel) ? "\u0439\u044b" : "\u044b\u0439"
  };
})();
/* Tschetschenisch (ce, Kyrillisch) und Inguschisch (inh): Karte, Kontext und Beispiele nach docs/urs/tschetschenisch/ (T1 bis T17)
   und docs/urs/inguschisch/ (I3, I9). Die alte Karte in 04-cyrillic-more.js bleibt unveraendert; diese Datei ersetzt sie nach
   41-context.js (CTX) und vor dem Aufbau der Schluesselliste (43-keysof.js). inh uebernimmt die neue Karte von ce ohne Ausnahme (I9).
   Entfallen gegenueber der alten Karte: ja, jo, ju, je, eh, ts, sch und der Apostroph allein (der Backtick ergibt U+044C, T11).
   Palochka: jede einzelne Palochka ergibt U+04C0 (T9); der Umgebungsmodus (Button) folgt separat.
   e (T5): U+044D am Wortanfang, nach einem Vokal und nach einem Nicht-Buchstaben, sonst U+0435; ie ergibt immer U+0435.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.ce.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432",
  "g": "\u0433", "d": "\u0434", "e": "\u0435",
  "z": "\u0437", "i": "\u0438", "y": "\u0439",
  "k": "\u043a", "l": "\u043b", "m": "\u043c",
  "n": "\u043d", "o": "\u043e", "p": "\u043f",
  "r": "\u0440", "s": "\u0441", "t": "\u0442",
  "u": "\u0443", "f": "\u0444", "x": "\u0445",
  "c": "\u0446", "q": "\u043a\u0445", "h": "\u0445\u04c0",
  "j": "\u04c0", "\u0131": "\u044b",
  "zh": "\u0436", "\u01b6": "\u0436", "ch": "\u0447",
  "\u00e7": "\u0447", "sh": "\u0448", "\u015f": "\u0448",
  "shch": "\u0449", "\u015f\u00e7": "\u0449",
  "ae": "\u0430\u044c", "\u00e4": "\u0430\u044c", "oe": "\u043e\u044c",
  "\u00f6": "\u043e\u044c", "ueoe": "\u043e\u044c", "\u00fc\u00f6": "\u043e\u044c",
  "ue": "\u0443\u044c", "\u00fc": "\u0443\u044c",
  "gh": "\u0433\u04c0", "\u0121": "\u0433\u04c0", "kh": "\u043a\u04c0",
  "ph": "\u043f\u04c0", "th": "\u0442\u04c0", "xh": "\u0445\u044c",
  "\u1e8b": "\u0445\u044c", "q'": "\u043a\u044a", "q\u0307": "\u043a\u044a",
  "c'": "\u0446\u04c0", "\u010b": "\u0446\u04c0", "ch'": "\u0447\u04c0",
  "\u00e7\u0307": "\u0447\u04c0", "|": "\u04c0",
  "ie": "\u0435", "uo": "\u043e", "ii": "\u0438\u0439",
  "qq": "\u043a\u043a\u0445", "qq'": "\u043a\u043a\u044a", "`": "\u044c",
  "``": "\u044a",
  "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ye": "\u0439\u0435", "yae": "\u0439\u0430\u044c", "y\u00e4": "\u0439\u0430\u044c",
  "yue": "\u0439\u0443\u044c", "y\u00fc": "\u0439\u0443\u044c", "ya_": "\u044f",
  "yu_": "\u044e", "yo_": "\u0451", "yae_": "\u044f\u044c",
  "y\u00e4_": "\u044f\u044c", "yue_": "\u044e\u044c", "y\u00fc_": "\u044e\u044c"
};
(() => {
  const eKontext = (atStart, afterVowel) => (atStart || afterVowel) ? "\u044d" : "\u0435";
  CTX.ce = { e: eKontext };
  SCHEMES.inh.map = Object.assign({}, SCHEMES.ce.map);
  CTX.inh = { e: eKontext };
  EXAMPLES.ce = ["Marsha doghiila! Noxchiin mott \u2014 Barkalla.",
  "Marsha doghiila, Noxchiin mott! Barkalla, Noxchiin mott.",
  "gh kh ph th c' ch' q q' h xh, ae oe ue, ya_ yae_ ii"];
  EXAMPLES.inh = ["Ghalghay mott \u2014 Magas.",
  "Nazran`, Malgobek, Ingushetiya_.",
  "q q' xh x gh kh ph th c' ch' ae yae_ ii"];
})();
/* Awarisch (av, Kyrillisch): Karte, Kontext und Palochka nach docs/urs/awarisch/ (AV1 bis AV9).
   Die alte Karte in 04-cyrillic-more.js bleibt unveraendert (kbd nutzt dieselbe Zeile); diese Datei ersetzt sie nach
   41-context.js (CTX, e am Wortanfang ergibt U+044D, sonst U+0435) und vor dem Aufbau der Schluesselliste (43-keysof.js).
   Palochka (AV4, palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe folgt oder das Wortende eines
   komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF. Das Dropdown (Nur gross, Nur klein) folgt mit #170.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.av.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "w": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "h": "\u0433\u044c", "g'": "\u0433\u04cf",
  "d": "\u0434", "e": "\u0435", "ye": "\u0435", "yo": "\u0451",
  "zh": "\u0436", "z": "\u0437", "i": "\u0438", "j": "\u0439",
  "k": "\u043a", "q'": "\u043a\u044a", "tl'": "\u043a\u044c", "k'": "\u043a\u04cf",
  "kk": "\u043a\u043a", "kk'": "\u043a\u04cf\u043a\u04cf",
  "l": "\u043b", "tl": "\u043b\u04cf", "lh": "\u043b\u044a", "llh": "\u043b\u044a\u043b\u044a",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "r": "\u0440",
  "s": "\u0441", "ss": "\u0441\u0441", "t": "\u0442", "t'": "\u0442\u04cf",
  "u": "\u0443", "f": "\u0444",
  "x": "\u0445", "xx": "\u0445\u0445", "qx": "\u0445\u044a", "x'": "\u0445\u044c",
  "xx'": "\u0445\u044c\u0445\u044c", "xh": "\u0445\u04cf",
  "c": "\u0446", "cc": "\u0446\u0446", "c'": "\u0446\u04cf", "cc'": "\u0446\u04cf\u0446\u04cf",
  "ch": "\u0447", "cch": "\u0447\u0447", "ch'": "\u0447\u04cf", "cch'": "\u0447\u04cf\u0447\u04cf",
  "sh": "\u0448", "shch": "\u0449", "sch": "\u0449",
  "``": "\u044a", "`": "\u044c",
  "y": "\u044b", "eh": "\u044d", "yu": "\u044e", "ya": "\u044f"
};
(() => {
  const P = "\u04cf", PU = "\u04c0";
  const istBuchstabe = (ch) => !!ch && /[\p{L}\p{M}]/u.test(ch);
  const istGross = (ch) => !!ch && /\p{Lu}/u.test(ch);
  const wortendeGross = (text, i, len) => {
    if (istBuchstabe(text[i + len])) return false;
    if (!/^\p{Lu}+$/u.test(text.substr(i, len).replace(/[^\p{L}]/gu, ""))) return false;
    for (let j = i - 1; j >= 0 && /\p{L}/u.test(text[j]); j--) if (!istGross(text[j])) return false;
    return true;
  };
  const palochka = (key) => (atStart, afterVowel, prev, text, i) => {
    const gross = istGross(text[i + key.length]) || wortendeGross(text, i, key.length);
    return SCHEMES.av.map[key].split(P).join(gross ? PU : P);
  };
  CTX.av = Object.assign({}, CTX.av);
  for (const key of Object.keys(SCHEMES.av.map)) {
    if (SCHEMES.av.map[key].indexOf(P) >= 0) CTX.av[key] = palochka(key);
  }
})();
/* Tsesisch (ddo, Kyrillisch): Karte, Kontext und Palochka nach docs/urs/tsesisch/ (E1 bis E15, F1 bis F8).
   Die alte Karte in 33a-cyrillic-v65.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js), wie 42d-awarisch.js.
   Palochka (E9, palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe folgt oder das Wortende
   eines komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.ddo.map = {
  "a": "\u0430", "aa": "\u0430\u0304", "\u0101": "\u0430\u0304", "b": "\u0431", "v": "\u0432", "w": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "h": "\u0433\u044c", "g'": "\u0433\u04cf",
  "d": "\u0434", "e": "\u0435", "ye": "\u0435", "yo": "\u0451",
  "zh": "\u0436", "z": "\u0437", "i": "\u0438", "j": "\u0439",
  "k": "\u043a", "q'": "\u043a\u044a", "tl'": "\u043a\u044c", "k'": "\u043a\u04cf",
  "l": "\u043b", "tl": "\u043b\u04cf", "lh": "\u043b\u044a",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "p'": "\u043f\u04cf", "r": "\u0440",
  "s": "\u0441", "t": "\u0442", "t'": "\u0442\u04cf", "u": "\u0443", "f": "\u0444",
  "x": "\u0445", "kh": "\u0445", "qx": "\u0445\u044a", "xh": "\u0445\u04cf",
  "c": "\u0446", "ts": "\u0446", "c'": "\u0446\u04cf", "ts'": "\u0446\u04cf",
  "ch": "\u0447", "ch'": "\u0447\u04cf", "sh": "\u0448", "shch": "\u0449", "sch": "\u0449",
  "``": "\u044a", "`": "\u044c", "y": "\u044b", "eh": "\u044d", "yu": "\u044e", "ya": "\u044f",
  "jo": "\u0439\u043e", "ju": "\u0439\u0443", "ja": "\u0439\u0430", "je": "\u0439\u0435",
  "'": "\u04cf", "''": "'"
};
(() => {
  const P = "\u04cf", PU = "\u04c0";
  const istBuchstabe = (ch) => !!ch && /[\p{L}\p{M}]/u.test(ch);
  const istGross = (ch) => !!ch && /\p{Lu}/u.test(ch);
  const wortendeGross = (text, i, len) => {
    if (istBuchstabe(text[i + len])) return false;
    if (!/^\p{Lu}+$/u.test(text.substr(i, len).replace(/[^\p{L}]/gu, ""))) return false;
    for (let j = i - 1; j >= 0 && /\p{L}/u.test(text[j]); j--) if (!istGross(text[j])) return false;
    return true;
  };
  const palochka = (key) => (atStart, afterVowel, prev, text, i) => {
    const gross = istGross(text[i + key.length]) || wortendeGross(text, i, key.length);
    return SCHEMES.ddo.map[key].split(P).join(gross ? PU : P);
  };
  CTX.ddo = Object.assign({}, CTX.ddo, { e: (atStart) => atStart ? "\u044d" : "\u0435" });
  for (const key of Object.keys(SCHEMES.ddo.map)) {
    if (SCHEMES.ddo.map[key].indexOf(P) >= 0) CTX.ddo[key] = palochka(key);
  }
})();
/* Karatschai-Balkarisch (krc, Kyrillisch): Karte, Kontext und Beispiele nach docs/urs/karatschai-balkarisch/ (E6 bis E11, E19, E20; Issue #453).
   Die alte Karte in 32-cyrillic-kartvelian.js bleibt unveraendert; diese Datei ersetzt sie nach 41-context.js (CTX)
   und vor dem Aufbau der Schluesselliste (43-keysof.js). Eine Schreibweise nach der Zeitung (E19).
   Entfallen gegenueber der alten Karte: ja, jo, ju, je (j ergibt jetzt U+0436, E6/E11).
   y (E7): U+0439, wenn ein Vokalbuchstabe davor oder danach steht, sonst U+044B; yy am Wortanfang oder nach Vokal = U+0439 U+044B,
   nach Konsonant = U+044B U+0439. e (E8, F7 Option A): U+044D am Wortanfang und nach Nicht-Buchstaben (auch Bindestrich), sonst U+0435.
   w zaehlt nicht als Vokalbuchstabe (E7); kyrillische Vokalbuchstaben zaehlen nach F6 (davor und danach).
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.krc.map = {
  "a": "\u0430", "b": "\u0431", "v": "\u0432", "g": "\u0433",
  "d": "\u0434", "e": "\u0435", "z": "\u0437", "i": "\u0438",
  "k": "\u043a", "l": "\u043b", "m": "\u043c", "n": "\u043d",
  "o": "\u043e", "p": "\u043f", "r": "\u0440", "s": "\u0441",
  "t": "\u0442", "u": "\u0443", "f": "\u0444", "h": "\u0445",
  "x": "\u0445", "kh": "\u0445", "gh": "\u0433\u044a", "\u011f": "\u0433\u044a",
  "c": "\u0434\u0436", "dj": "\u0434\u0436", "j": "\u0436", "zh": "\u0436",
  "y": "\u044b", "yy": "\u0439\u044b", "\u0131": "\u044b", "q": "\u043a\u044a",
  "\u00f1": "\u043d\u0433", "w": "\u0443", "ts": "\u0446", "\u00e7": "\u0447",
  "ch": "\u0447", "sh": "\u0448", "\u015f": "\u0448", "shch": "\u0449",
  "sch": "\u0449", "ya": "\u0439\u0430", "yu": "\u0439\u0443", "yo": "\u0439\u043e",
  "ye": "\u0435", "ya_": "\u044f", "yu_": "\u044e", "yo_": "\u0451",
  "\u00fc": "\u044e", "ue": "\u044e", "\u00e4": "\u044f", "ae": "\u044f",
  "\u00f6": "\u0451", "oe": "\u0451", "eh": "\u044d", "\"": "\u044a",
  "'": "\u044c"
};
(() => {
  const VOKAL_NACH = /[aeiou\u0131\u0130\u00e4\u00f6\u00fc\u0430\u0435\u0451\u0438\u043e\u0443\u044b\u044d\u044e\u044f]/i;
  const davor = (afterVowel, text, i) => {
    let j = (i || 0) - 1;
    while (j >= 0 && text.charAt(j) === "\\") j--;
    return afterVowel && !(j >= 0 && /w/i.test(text.charAt(j)));
  };
  CTX.krc = {
    e: (atStart) => atStart ? "\u044d" : "\u0435",
    y: (atStart, afterVowel, prev, text, i) =>
      (davor(afterVowel, text, i) || VOKAL_NACH.test((text || "").charAt((i || 0) + 1))) ? "\u0439" : "\u044b",
    yy: (atStart, afterVowel, prev, text, i) => (atStart || davor(afterVowel, text, i)) ? "\u0439\u044b" : "\u044b\u0439"
  };
  EXAMPLES.krc = ["Adamla erkin bolub tuwad\u0131la.",
  "C\u0131l, colda, curtnu, quwan\u00e7.",
  "c gh q \u00f1 \u011f \u015f \u00e7 \u0131 w, ya_ yu_ yo_, yy"];
})();
/* Kabardinisch (kbd, Kyrillisch): Tastenzuordnung nach docs/urs/kabardinisch/kabardinisch.md (K1 bis K19).
   Ersetzt die alte Karte aus 04-cyrillic-more.js nach 41-context.js und vor 43-keysof.js.
   e ergibt immer U+0435 (K19): der Eintrag in CTX entfaellt.
   Palochka nach K15 und K20 (docs/urs-1.8.8/palochka.md B3, Standard): U+04C0, wenn direkt danach ein Grossbuchstabe
   folgt oder das Wortende eines komplett grossgeschriebenen Wortes erreicht ist, sonst U+04CF. Das Dropdown
   (Nur gross, Nur klein) folgt mit #170. Die Grossschreibung bei mehrzeichiger Ausgabe (K18) regelt die Engine.
   Nur ASCII, Zeichen als Codepoints. */
SCHEMES.kbd.map = {
  "a": "\u044d", "aa": "\u0430", "eh": "\u044d", "b": "\u0431", "v": "\u0432",
  "g": "\u0433", "gh": "\u0433\u044a", "d": "\u0434", "dj": "\u0434\u0436",
  "e": "\u0435", "je": "\u0435", "ja": "\u0435", "jo": "\u0451", "ju": "\u044e", "jaa": "\u044f",
  "zh": "\u0436", "zh`": "\u0436\u044c", "z": "\u0437",
  "i": "\u0438", "jy": "\u0438", "yj": "\u0438", "j": "\u0439",
  "k": "\u043a", "q": "\u043a\u044a", "kx": "\u043a\u0445\u044a", "k'": "\u043a\u04cf",
  "l": "\u043b", "lh": "\u043b\u044a", "l'": "\u043b\u04cf", "lh'": "\u043b\u04cf",
  "m": "\u043c", "n": "\u043d", "o": "\u043e", "p": "\u043f", "p'": "\u043f\u04cf",
  "r": "\u0440", "s": "\u0441", "t": "\u0442", "t'": "\u0442\u04cf",
  "u": "\u0443", "w": "\u0443", "f": "\u0444", "f'": "\u0444\u04cf",
  "x": "\u0445", "kh": "\u0445", "xh": "\u0445\u044a", "h": "\u0445\u044c",
  "ts": "\u0446", "c": "\u0446", "ts'": "\u0446\u04cf", "c'": "\u0446\u04cf",
  "ch": "\u0447", "ch'": "\u0447\u04cf", "sh": "\u0448",
  "sh`": "\u0449", "sh'": "\u0449\u04cf", "sh`'": "\u0449\u04cf",
  "\"": "\u044a", "`": "\u044c", "y": "\u044b", "\u0131": "\u044b", "\u0259": "\u044b",
  "'": "\u04cf", "|": "\u04cf"
};
(() => {
  const P = "\u04cf", PU = "\u04c0";
  const istBuchstabe = (ch) => !!ch && /[\p{L}\p{M}]/u.test(ch);
  const istGross = (ch) => !!ch && /\p{Lu}/u.test(ch);
  const wortendeGross = (text, i, len) => {
    if (istBuchstabe(text[i + len])) return false;
    if (!/^\p{Lu}+$/u.test(text.substr(i, len).replace(/[^\p{L}]/gu, ""))) return false;
    for (let j = i - 1; j >= 0 && /\p{L}/u.test(text[j]); j--) if (!istGross(text[j])) return false;
    return true;
  };
  const palochka = (key) => (atStart, afterVowel, prev, text, i) => {
    const gross = istGross(text[i + key.length]) || wortendeGross(text, i, key.length);
    return SCHEMES.kbd.map[key].split(P).join(gross ? PU : P);
  };
  CTX.kbd = {};
  for (const key of Object.keys(SCHEMES.kbd.map)) {
    if (SCHEMES.kbd.map[key].indexOf(P) >= 0) CTX.kbd[key] = palochka(key);
  }
  const grossMehr = (key) => (atStart, afterVowel, prev, text, i) => {
    const res = SCHEMES.kbd.map[key];
    if (!istGross(text[i])) return res;
    const alles = istGross(text[i + 1]) || wortendeGross(text, i, 1);
    return { text: alles ? res.toUpperCase() : res.charAt(0).toUpperCase() + res.slice(1) };
  };
  for (const key of ["h", "q"]) CTX.kbd[key] = grossMehr(key);
})();
for (const id in SCHEMES)
  keysOf[id] = Object.keys(SCHEMES[id].map).sort((a,b) => b.length - a.length);

const isUpper  = c => c !== c.toLowerCase();
const isLetter = c => c.toLowerCase() !== c.toUpperCase();

const ASPIRATE_OF = { kh:"k", gh:"g", chh:"ch", Ch:"ch", jh:"j", Th:"T", Dh:"D", th:"t", dh:"d", ph:"p", bh:"b" };
const SHORT_VOWEL = new Set(["a", "i", "u"]);

function convertAbugida(text, id) {
  const s = SCHEMES[id], keys = keysOf[id];
  let out = "", pending = false, i = 0, lastShort = false, lastKey = null, lastStr = "";
  const inRange = (ch) => {
    if (!ch) return false;
    const n = ch.charCodeAt(0);
    return n >= s.range[0] && n <= s.range[1];
  };
  const closeWord = () => {
    if (pending && s.finalVirama) out += s.virama;
    pending = false; lastKey = null;
  };

  while (i < text.length) {
    const ch = text[i];
    if (ch === "\\") { pending = false; lastKey = null; i++; continue; }

    let hit = null;
    for (const k of keys) if (text.startsWith(k, i)) { hit = k; break; }
    if (!hit && s.dig != null && ch >= "0" && ch <= "9") { closeWord(); out += String.fromCodePoint(s.dig + (ch.charCodeAt(0) - 48)); i++; continue; }
    if (!hit) { closeWord(); out += ch; i++; continue; }
    i += hit.length;

    if (hit === "^") {
      if (pending) { out += s.virama; pending = false; }
      lastKey = null;
      continue;
    }
    if (s.cons[hit] !== undefined) {
      let str = s.cons[hit];
      const doubled = pending && s.addak && lastKey &&
        (lastKey === hit || ASPIRATE_OF[hit] === lastKey) &&
        out.length > lastStr.length && inRange(out.charAt(out.length - lastStr.length - 1));
      if (doubled) {
        out = out.slice(0, out.length - lastStr.length) + s.addak + str;
        lastKey = hit; lastStr = str; lastShort = true;
        continue;
      }
      if (pending) {
        out += s.virama;
        if (s.conjAlt[hit]) str = s.conjAlt[hit];
      }
      out += str;
      pending = true; lastKey = hit; lastStr = str; lastShort = true;
      continue;
    }
    lastKey = null;
    if (s.vow[hit]) {
      const [independent, matra] = s.vow[hit];
      if (pending) { out += matra; pending = false; }
      else out += independent;
      lastShort = SHORT_VOWEL.has(hit);
      continue;
    }
    if (s.signs[hit] !== undefined) {
      if (s.startAlt[hit] && !inRange(out.slice(-1))) {
        if (pending) out += s.virama;
        out += s.startAlt[hit];
        pending = true; lastKey = hit; lastStr = s.startAlt[hit]; lastShort = true;
        continue;
      }
      const useTippi = s.tippi && (hit === ".n" || hit === "M") && (pending || lastShort);
      pending = false;
      out += useTippi ? s.tippi : s.signs[hit];
      continue;
    }
    closeWord();
    out += s.punct[hit];
  }
  closeWord();
  return out;
}

const VI_VOW = "aăâeêioôơuưy";
const LETTER_RE = /\p{L}/u;

function renderViWord(word, tone) {
  const n = word.length;
  const isV = (i) => {
    const b = word[i].b;
    if (!VI_VOW.includes(b)) return false;
    if (b === "u" && i > 0 && word[i-1].b === "q") return false;
    if (b === "i" && i > 0 && word[i-1].b === "g" && i + 1 < n && VI_VOW.includes(word[i+1].b)) return false;
    return true;
  };
  let tIdx = -1;
  if (tone) {
    let s = -1, e = -1;
    for (let i = 0; i < n; i++) {
      if (isV(i)) { if (s < 0) s = i; e = i; }
      else if (s >= 0) break;
    }
    if (s >= 0) {
      const marked = [];
      for (let i = s; i <= e; i++) if ("ăâêôơư".includes(word[i].b)) marked.push(i);
      if (marked.length) tIdx = marked[marked.length - 1];
      else if (e === s) tIdx = s;
      else if (e - s === 1) {
        if (e < n - 1) tIdx = e;
        else tIdx = ["oa","oe","uy"].includes(word[s].b + word[e].b) ? e : s;
      } else tIdx = s + 1;
    }
  }
  let out = "";
  for (let i = 0; i < n; i++) {
    let ch = word[i].up ? word[i].b.toUpperCase() : word[i].b;
    if (i === tIdx) ch += TONES[tone];
    out += ch;
  }
  return out.normalize("NFC");
}

function convertTelex(text) {
  let out = "", word = [], tone = "", i = 0;
  const flush = () => { if (word.length) out += renderViWord(word, tone); word = []; tone = ""; };
  const hasV = () => word.some(w => VI_VOW.includes(w.b));
  const lastV = () => {
    for (let k = word.length - 1; k >= 0; k--) if (VI_VOW.includes(word[k].b)) return k;
    return -1;
  };
  const lit = (c) => word.push({ b: c.toLowerCase(), up: c !== c.toLowerCase() });

  while (i < text.length) {
    const c = text[i], lc = c.toLowerCase(), up = c !== lc;

    if (c === "\\") {
      i++;
      if (i < text.length) {
        const d = text[i];
        if (LETTER_RE.test(d)) lit(d); else { flush(); out += d; }
        i++;
      }
      continue;
    }
    if (!LETTER_RE.test(c)) { flush(); out += c; i++; continue; }
    i++;

    if ("sfrxjz".includes(lc) && hasV()) {
      if (lc === "z") { if (tone) { tone = ""; continue; } lit(c); continue; }
      if (tone === lc) { tone = ""; lit(c); continue; }
      tone = lc; continue;
    }
    if (lc === "w") {
      const li = lastV();
      if (li >= 0) {
        const v = word[li].b;
        if (v === "a") { word[li].b = "ă"; continue; }
        if (v === "o") {
          if (li > 0 && (word[li-1].b === "u" || word[li-1].b === "ư")) { word[li-1].b = "ư"; word[li].b = "ơ"; }
          else word[li].b = "ơ";
          continue;
        }
        if (v === "u") { word[li].b = "ư"; continue; }
        if (v === "ă" || v === "ơ" || v === "ư") {
          word[li].b = { "ă":"a", "ơ":"o", "ư":"u" }[v];
          lit(c); continue;
        }
      }
      word.push({ b:"ư", up }); continue;
    }
    if (lc === "d" && word.length && word[word.length-1].b === "d") { word[word.length-1].b = "đ"; continue; }
    if (lc === "d" && word.length && word[word.length-1].b === "đ") { word[word.length-1].b = "d"; lit(c); continue; }
    if ("aeo".includes(lc) && word.length) {
      const last = word[word.length-1], mod = { a:"â", e:"ê", o:"ô" }[lc];
      if (last.b === lc) { last.b = mod; continue; }
      if (last.b === mod) { last.b = lc; lit(c); continue; }
    }
    word.push({ b: lc, up });
  }
  flush();
  return out;
}

const ML_CHILLU = { "ന":"ൻ", "ണ":"ൺ", "ര":"ർ", "ല":"ൽ", "ള":"ൾ" };
function mlChillu(s) {
  return s.replace(/([നണരലള])\u0D4D(?![\u0D00-\u0D7F\u200C\u200D])/g, (m, c) => ML_CHILLU[c]);
}
/* ---------- Einheitliche Schema-Schnittstelle ----------
   Jedes Schema SCHEMES[id] bietet nach der Registrierung:
     id, label, group, rtl (boolean), vertical (boolean), type,
     convert(text, opts) -> string   (opts ist für spätere Optionen reserviert)
   Neue Schrift: Eintrag in SCHEMES, optional Konverter in CONVERTERS[type],
   Zuordnung in REGIONS und SCRIPTGROUPS; "npm test" prüft die Vollständigkeit. */
const CONVERTERS = {
  abugida: (t, id, sc) => convertAbugida(t, id),
  telex: (t, id, sc) => convertTelex(t),
  rota: (t, id, sc) => convertRota(t, sc),
  syllabic: (t, id, sc) => convertSyllabic(t, id),
  hangul: (t, id, sc) => convertHangul(t),
  kana: (t, id, sc) => convertKana(t, id),
  nko: (t, id, sc) => convertNko(t),
  adlam: (t, id, sc) => convertAdlam(t),
  vai: (t, id, sc) => convertVai(t),
  bassa: (t, id, sc) => convertBassa(t),
  garay: (t, id, sc) => convertGaray(t),
  medef: (t, id, sc) => convertMedef(t),
  egypt: (t, id, sc) => convertEgypt(t),
  phil: (t, id, sc) => convertPhil(t, id),
  nusa: (t, id, sc) => convertNusa(t, id),
  myanmar: (t, id, sc) => convertMyanmar(t),
  khmer: (t, id, sc) => convertKhmer(t),
  ntl: (t, id, sc) => convertNTL(t),
  tham: (t, id, sc) => convertTham(t),
  cmap: (t, id, sc) => convertCmap(t, id),
  thaana: (t, id, sc) => convertThaana(t),
  regeltyp11: (t, id, sc) => convertRegeltyp11(t, sc),
  regeltyp16: (t, id, sc) => convertRegeltyp16(t, sc),
  tibetan: (t, id, sc) => convertTibetan(t),
  sinhala: (t, id, sc) => convertSinhala(t),
  mongolian: (t, id, sc) => convertMongolian(t, id),
  yi: (t, id, sc) => convertYi(t),
  linb: (t, id, sc) => convertLinB(t),
  bopomofo: (t, id, sc) => convertBopomofo(t),
  phags: (t, id, sc) => convertPhags(t),
  perso: (t, id, sc) => convertPerso(t, id),
  kitab: (t, id, sc) => convertKitab(t),
  moldova: (t, id, sc) => convertMoldovan(t)
};
const POSTPROCESS = { ml: mlChillu };

/* ---------- IPA aus X-SAMPA: Konverter anmelden ---------- */
CONVERTERS.xsampa = (t, id, sc) => convertXsampa(t);

/* ---------- Ottomanisch: Konverter anmelden ---------- */
CONVERTERS.ottoman = (t, id, sc) => convertOttoman(t, id);

/* ---------- Tsakonisch: Konverter anmelden (Schluss-Sigma nach S1 bis S4 in docs/urs-allgemein/schluss-sigma.md) ---------- */
CONVERTERS.tsakonian = (t, id, sc, opts) => convertGeneric(t, id, sc, opts).replace(/(?<=[\p{L}\p{M}])\u03c3(?!\p{M}*['\p{L}])/gu, '\u03c2');

/* ---------- Jawi und Pegon: Konverter anmelden ---------- */
CONVERTERS.jawipegon = (t, id, sc) => convertJawiPegon(t, id);
/* ---------- Wolofal: Konverter anmelden ---------- */
CONVERTERS.wolofal = (t, id, sc) => convertWolofal(t);
/* ---------- Hausa Ajami: Konverter anmelden ---------- */
CONVERTERS.hausa = (t, id, sc) => convertHausa(t);
/* ---------- Meetei Mayek: Konverter anmelden ---------- */
CONVERTERS.meetei = (t, id, sc) => convertMeetei(t);
/* ---------- Option vowels: Vokalzeichen ein oder aus ---------- */
/* Madda und Hamza-Tr\u00e4ger (nicht Sorani) gelten immer; Vokalzeichen, Schadda, Sukun und Tanwin nur mit der Option. */
CONVERTERS.perso = (t, id, sc, opts) => sc.vocalize ? convertPersoVowels(t, id, !!(opts && opts.vowels)) : convertPerso(t, id);
for (const id of ["fa", "ur", "ps", "ckb"]) SCHEMES[id].vocalize = true;
/* ---------- Osage: Konverter anmelden ---------- */
CONVERTERS.osage = (t, id, sc) => convertOsage(t, id);
/* ---------- Arabisch B: Konverter und Option vowels ---------- */
/* Ohne die Option fehlen Fatha, Kasra, Damma, Sukun und Schadda; Tanwin, Hamza-Tr\u00e4ger und Madda gelten immer. */
CONVERTERS.arabb = (t, id, sc, opts) => convertArabicB(t, !!(opts && opts.vowels));
SCHEMES.ar.vocalize = true;
/* ---------- Altungarisch: Konverter mit Ligaturen-Schutz und Zahlzeichen ---------- */
/* Vor der Umwandlung: #-Zahlen in Zahlzeichen, Backslash vor us (vor z), ent (vor y) und enc (vor s), damit sz, ty und cs Digraphen bleiben. */
CONVERTERS.hungarian = (t, id, sc, opts) => convertGeneric(hungExtra.prepare(t), id);
/* ---------- Varianten-Schalter: Auswahlliste je Schema ---------- */
/* Ein Schema nennt variantTitle und variants [{ key, label }, ...]; der erste Eintrag ist der Standard. */
function pickVariant(id, key) {
  const sc = SCHEMES[id], list = sc && sc.variants;
  if (!list || !list.length) return "";
  return list.some((v) => v.key === key) ? key : list[0].key;
}

function convOptions(id, vowels, variantKey) {
  const sc = SCHEMES[id], opts = {};
  if (sc && sc.vocalize && vowels) opts.vowels = true;
  const v = pickVariant(id, variantKey);
  if (v && v !== sc.variants[0].key) opts.variant = v;
  return opts;
}
/* ---------- Konverter der Version 1.8.0 anmelden ---------- */
CONVERTERS.xej = (t, id, sc, opts) => convertXej(t, opts);
CONVERTERS.ugar = (t, id, sc) => convertUyghur(t);
CONVERTERS.kkar = (t, id, sc) => convertKazakhChina(t);
CONVERTERS.shi = (t, id, sc) => convertBerber(t);
CONVERTERS.ks = (t, id, sc) => convertKashmiri(t);
CONVERTERS.sw = (t, id, sc, opts) => convertSwahili(t, opts);
/* ---------- Konverter der Brahmi-Schriften (Version 1.8.0) anmelden ---------- */
CONVERTERS.lepcha = (t, id, sc) => convertLepcha(t);
/* ---------- Konverter der sonstigen Schriften (Version 1.8.0) anmelden ---------- */
CONVERTERS.todhri = (t, id, sc) => convertTodhri(t);
CONVERTERS.otk = (t, id, sc) => convertOldTurkic(t);
/* ---------- Konverter der Version 1.8.1 anmelden ---------- */
CONVERTERS.cprt = (t, id, sc) => convertCypriot(t);
/* ---------- Arvanitisch: Konverter anmelden (A25, A31, A33 bis A35) ---------- */
/* Eingabe nach NFC (A31), Ausgabe nicht. Kleines sigma (U+03C3) wird zu U+03C2, wenn im selben Wort davor ein Buchstabe steht (A34) und danach, nach den Kombinationszeichen U+0307, U+0308, U+0330, kein Buchstabe und kein weiteres Kombinationszeichen folgt (A33, A35). Das grosse Sigma bleibt. */
CONVERTERS.arvanitic = (t, id, sc, opts) => convertGeneric(String(t).normalize('NFC'), id, sc, opts)
  .replace(/(?<=[\p{L}\p{M}])\u03c3(?=[\u0307\u0308\u0330]*(?:[^\p{L}\p{M}]|$))/gu, '\u03c2');
/* ---------- Pontisch: Konverter anmelden (Schluss-Sigma nach S1 bis S4 in docs/urs-allgemein/schluss-sigma.md, P11) ---------- */
CONVERTERS.pontic = (t, id, sc, opts) => convertGeneric(t, id, sc, opts).replace(/(?<=[\p{L}\p{M}])\u03c3(?!\p{M}*['\p{L}])/gu, '\u03c2');
/* ---------- Thai (Paiboon): Konverter anmelden (docs/urs/thai/thai.md E33, E60, E65) ---------- */
CONVERTERS.paiboon = (t, id, sc, opts) => convertPaiboonDict(t, opts);
/* ---------- Sprachspezifische Satzzeichen (Nachbearbeitung der fertigen Ausgabe) ---------- */
/* Armenisch: ՞ (?) und ՜ (!) sitzen auf dem letzten Vokal des Wortes vor dem Zeichen, nicht am Satzende.
   Wer die Betonung woanders will, tippt das Zeichen direkt hinter den Vokal (inchpe?s). Punkt = ։, "…" = « ». */
const ARM_VOW = "\u0561\u0565\u0567\u0568\u056B\u0578\u0585";
function armPunct(s) {
  s = s.replace(/(\p{Script=Armenian}+)([?!])/gu, (m, w, p) => {
    const mark = p === "?" ? "\u055E" : "\u055C";
    for (let i = w.length - 1; i >= 0; i--) {
      if (ARM_VOW.includes(w[i])) {
        let j = i + 1;
        if (w[i] === "ո" && w[j] === "ւ") j++;
        return w.slice(0, j) + mark + w.slice(j);
      }
    }
    return w + mark;
  });
  return s.replace(/\.{3}/g, "\u2026").replace(/(?<!\d)\.(?!\d)/g, "\u0589").replace(/"([^"\n]*)"/g, "\u00AB$1\u00BB");
}
POSTPROCESS.hy = armPunct;
/* Griechisch: ? wird ; (Fragezeichen), ; wird · (Ano Teleia U+0387), "…" wird « »; Μπ vor einem Großbuchstaben wird ΜΠ (BAR → ΜΠΑΡ), Ου neben einem Großbuchstaben wird ΟΥ (KU → ΚΟΥ) */
POSTPROCESS.el = (s) => s.replace(/(?<=\p{Lu})Ου|Ου(?=\p{Lu})/gu, "ΟΥ").replace(/Μπ(?=\p{Lu})/gu, "ΜΠ").replace(/;/g, "\u0387").replace(/\?/g, ";").replace(/"([^"\n]*)"/g, "\u00AB$1\u00BB");
/* Danda statt Punkt: traditionell bei Hindi, Bengalisch, Punjabi und Odia (Gujarati und dravidische Sprachen behalten ".") */
const dandaPunct = (s) => s.replace(/(?<![.\d])\.(?![.\d])/g, "\u0964");
for (const id of ["hi", "bn", "pa", "or", "ne", "sa", "mai", "doi", "hne", "anp", "as"]) POSTPROCESS[id] = dandaPunct;

/* Montenegrinisch (cnr), M9 (F9) und M13: Konverter und Nachbearbeitung (docs/urs/montenegrinisch/montenegrinisch.md).
   lJ, nJ und dZ-caron (nur der zweite Buchstabe gross) werden vor der Umwandlung zu Lj, Nj und Dz-caron.
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
const CNR_PRE = [[/lJ/g, "Lj"], [/nJ/g, "Nj"], [/d\u017d/g, "D\u017e"]];
CONVERTERS.cnr = (t, id) => convertGeneric(CNR_PRE.reduce((s, [re, to]) => s.replace(re, to), t), id);
POSTPROCESS.cnr = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
/* Serbisch, Bosnisch und Makedonisch (sr, bs, mk): Konverter und Nachbearbeitung nach docs/urs/serbisch/serbisch.md (S6)
   und makedonisch.md (K5, K8). Die Konverter haengen am Typ (siehe 33b-slavic-q.js), die Nachbearbeitung an der Schema-Id.
   lJ, nJ und dZ-caron (nur der zweite Buchstabe gross) werden vor der Umwandlung zu Lj, Nj und Dz-caron;
   bei Makedonisch auch gJ, kJ und dZ zu Gj, Kj und Dz.
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
const SLAV_PRE = [[/lJ/g, "Lj"], [/nJ/g, "Nj"], [/d\u017d/g, "D\u017e"]];
const SLAV_PRE_MK = SLAV_PRE.concat([[/gJ/g, "Gj"], [/kJ/g, "Kj"], [/dZ/g, "Dz"]]);
const slavPre = (list, t) => list.reduce((s, [re, to]) => s.replace(re, to), t);
CONVERTERS.slavsr = (t, id) => convertGeneric(slavPre(SLAV_PRE, t), id);
CONVERTERS.slavmk = (t, id) => convertGeneric(slavPre(SLAV_PRE_MK, t), id);
const SLAV_POST = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
POSTPROCESS.sr = SLAV_POST;
POSTPROCESS.bs = SLAV_POST;
POSTPROCESS.mk = SLAV_POST;
/* Gagausisch (gag), F4, Abschnitt C: Konverter und Nachbearbeitung (docs/urs/gagausisch/).
   Grosses I mit Punkt (U+0130) wird vor der Umwandlung zu I (ergibt wie i den Buchstaben U+0418).
   Kc und Kv (aus X und Q) neben einem Grossbuchstaben werden KC und KV (XEROX, QATAR).
   Nur ASCII, Zeichen als Codepoints. */
CONVERTERS.gag = (t, id) => convertGeneric(t.replace(/\u0130/g, "I"), id);
POSTPROCESS.gag = (s) => s
  .replace(/(?<=\p{Lu})\u041A\u0441|\u041A\u0441(?=\p{Lu})/gu, "\u041A\u0421")
  .replace(/(?<=\p{Lu})\u041A\u0432|\u041A\u0432(?=\p{Lu})/gu, "\u041A\u0412");
function convertGeneric(text, id, schemeArg, opts) {
  const sc = SCHEMES[id];
  const vt = opts && opts.variant && sc.variantTables && sc.variantTables[opts.variant];
  const { finalSigma, noCase, upper } = sc, map = vt ? vt.map : sc.map, keys = vt ? vt.keys : keysOf[id], ctx = vt ? vt.ctx : (CTX[id] || {});
  text = text.replace(/[ʻʼ’‘]/g, "'");
  text = text.replace(/[\u201C\u201D]/g, '"');
  let out = "", i = 0;

  while (i < text.length) {
    if (text[i] === "\\") { i++; continue; }

    const prev = out.slice(-1);
    const atStart = !prev || (!isLetter(prev) && prev !== "’");
    const afterVowel = !!prev && VOWELS.includes(prev.toLowerCase());

    let hit = null, res = null, fest = false;
    for (const k of keys) {
      if (text.substr(i, k.length).toLowerCase() !== k) continue;
      if (ctx[k]) {
        const r = ctx[k](atStart, afterVowel, prev, text, i, out);
        if (r === null) continue;
        if (typeof r === "object") { res = r.text; fest = true; } else res = r;
      } else {
        res = map[k];
      }
      hit = k;
      break;
    }

    if (!hit) { out += text[i++]; continue; }

    const src = text.substr(i, hit.length);
    if (!fest && upper && upper[hit] && isUpper(src[0]) && !(sc.upperMid && (i === 0 || !/\p{L}/u.test(text[i - 1])))) res = upper[hit];
    if (!fest && !noCase && isLetter(src[0]) && isUpper(src[0])) {
      const allCaps = src.length > 1 && isLetter(src[1]) && isUpper(src[1]);
      res = allCaps ? res.toUpperCase() : res.charAt(0).toUpperCase() + res.slice(1);
    }
    out += res;
    i += hit.length;
  }

  if (finalSigma) out = out.replace(/(?<=[\p{L}\p{M}])\u03c3(?!\p{M}*['\p{L}])/gu, "\u03c2");
  return out;
}

/* Trenner +: Zwischen zwei Zeichen ohne Leerraum wirkt + wie \ (docs/urs-allgemein/trenner-plus.md, T2, T9 bis T11, T14, T15) */
const PLUS_OWN = new Set(["nko", "my", "si", "bo", "mnt", "mnc", "sib", "tod", "xs", "mni", "thp"]);
const TW_BEFORE = /[\p{L}\p{M}'`\\]/u;
const TW_END = /^(?:an|in|un)(?![\p{L}\p{M}'`\\])/iu;
const TW_END_ARN = /^(?:an|in|un)(?![\p{L}\p{M}\p{N}'`\u02BB\u02BC\u02BE\u02BF\\_-])/iu;
const TANWIN_END = { fa: TW_END, ur: TW_END, ps: TW_END, ckb: TW_END, ar: TW_END_ARN };
function plusToSeparator(text, id) {
  if (text.indexOf("+") < 0 || PLUS_OWN.has(id)) return text;
  const tw = TANWIN_END[id];
  return text.replace(/\+/g, (m, i) => {
    const prev = text[i - 1], next = text[i + 1];
    if (prev === undefined || next === undefined || /\s/.test(prev) || /\s/.test(next) || prev === "+" || prev === "\\") return m;
    if (tw && TW_BEFORE.test(prev) && tw.test(text.slice(i + 1))) return m;
    return "\\";
  });
}

/* Arabische Satzzeichen (docs/urs/arabisch/arabisch-schema.md, A10 bis A12): , ; ? ergeben U+060C, U+061B, U+061F; \, \; \? ergeben , ; ? */
const AR_PUNCT = { ",": "\u060C", ";": "\u061B", "?": "\u061F" };
const AR_KEEP = "\uE010\uE011\uE012";
let arabTiefe = 0;
function arabPunctVor(text) {
  return text.replace(/\\([,;?])/g, (m, c) => AR_KEEP[",;?".indexOf(c)]);
}
function arabPunctNach(text) {
  let r = text.replace(/[,;?]/g, (c) => AR_PUNCT[c]);
  if (arabTiefe === 0) r = r.replace(/[\uE010-\uE012]/g, (c) => ",;?"[AR_KEEP.indexOf(c)]);
  return r;
}

/* Ziffern (docs/urs-allgemein/eingabe-regeln.md, ER-Z1, ER-Z3, ER-Z17): # vor einer Ziffernfolge ergibt westliche Ziffern, das # entfaellt. Ein Schema hat eigene Ziffern, wenn es in OWN_DIGITS steht oder map die Schluessel 0 bis 9 hat. */
const OWN_DIGITS = new Set(["hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "mr", "ne", "sa", "mai", "doi", "hne", "anp", "as", "new", "th", "lo", "fa", "ur", "ps", "ckb", "sd", "pnb", "bsar", "ar", "arn", "bear", "ota", "otm", "wol", "hau", "jawi", "pegj", "pegs", "my", "km", "ntl", "tth", "jv", "ban", "sun", "bo", "nko", "adlm", "gara", "med", "mni", "thp", "si", "ks", "kkar", "shi", "sw", "xej", "ugar", "vai", "osm", "mnd", "mnt", "mnc", "sib", "tod", "olck"]);
const DIG_KEEP = "\uE020\uE021\uE022\uE023\uE024\uE025\uE026\uE027\uE028\uE029";
let ziffernTiefe = 0;
function hatEigeneZiffern(id) {
  if (OWN_DIGITS.has(id)) return true;
  const m = SCHEMES[id] && SCHEMES[id].map;
  return !!m && "0123456789".split("").every((d) => Object.prototype.hasOwnProperty.call(m, d));
}
function ziffernVor(text, id) {
  if (text.indexOf("#") < 0) return text;
  return text.replace(/#([0-9]+)/g, (m, z, i) => {
    if (id === "thp" && i > 0 && /[A-Za-z\u00C4\u00D6\u00DC\u00E4\u00F6\u00FC]/.test(text[i - 1])) return m;
    return Array.from(z, (d) => DIG_KEEP[+d]).join("");
  });
}
const ZIFFERN_NULL = { si: 0x0DE6, ks: 0x06F0, kkar: 0x06F0, ugar: 0x06F0, shi: 0x0660, sw: 0x0660, xej: 0x0660 };
function ziffernNach(text, id) {
  if (ziffernTiefe > 0) return text;
  const z = ZIFFERN_NULL[id];
  const t = z === undefined ? text : text.replace(/[0-9]/g, (d) => String.fromCodePoint(z + Number(d)));
  return t.replace(/[\uE020-\uE029]/g, (c) => String(c.charCodeAt(0) - 0xE020));
}

function convertScheme(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  const fn = CONVERTERS[sc.type] || convertGeneric;
  const arab = SCRIPT_OF[id] === "Arabische Schrift";
  const roh0 = plusToSeparator(String(text == null ? "" : text), id);
  const zif = hatEigeneZiffern(id);
  const roh1 = arab ? arabPunctVor(roh0) : roh0;
  const roh = zif ? ziffernVor(roh1, id) : roh1;
  const schutz = sc.quotes ? quotesSchuetzen(roh) : { text: roh };
  let r;
  if (arab) arabTiefe++;
  if (zif) ziffernTiefe++;
  try { r = fn(schutz.text, id, sc, opts || {}); } finally { if (arab) arabTiefe--; if (zif) ziffernTiefe--; }
  const post = POSTPROCESS[id];
  let out = post ? post(r) : r;
  if (arab) out = arabPunctNach(out);
  if (zif) out = ziffernNach(out, id);
  return sc.quotes ? quotesAnwenden(out, sc.quotes, schutz) : out;
}

function registerSchemes() {
  for (const id of Object.keys(SCHEMES)) {
    const sc = SCHEMES[id];
    sc.id = id;
    sc.rtl = !!sc.rtl;
    sc.vertical = !!sc.vertical;
    sc.convert = (text, opts) => convertScheme(text, id, opts);
  }
}
registerSchemes();

function convert(text, id, opts) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Unbekanntes Schema: " + id);
  return sc.convert(text, opts);
}

/* Regeltyp 15 (Kontextfunktion): Laufzeit fuer rules { sets, table } nach HS-W19 und SS-F38 (#863); Regeltyp 10 (hy): wholeWord und capital nach SS-F50 (#999) */
const R15_TRENNER = /['`\\]/;
const R15_HAT = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

function regeltyp15Menge(sets, wert) {
  return String(R15_HAT(sets, wert) ? sets[wert] : wert).toLowerCase();
}

function regeltyp15Bedingung(b, sets, laenge) {
  const felder = Object.keys(b);
  const name = felder[0];
  if (felder.length !== 1) throw new Error("Regeltyp 15: Bedingung mit genau einem Feld erwartet: " + JSON.stringify(b));
  const wert = b[name];
  if (name === "wordStart") return (atStart, afterVowel, prev, text, i) => atStart && !R15_TRENNER.test(text[i - 1] || "");
  if (name === "wordUpper") return (atStart, afterVowel, prev, text, i) => {
    let a = i, b = i + laenge;
    while (a > 0 && (isLetter(text[a - 1]) || R15_TRENNER.test(text[a - 1]))) a--;
    while (b < text.length && (isLetter(text[b]) || R15_TRENNER.test(text[b]))) b++;
    const buchstaben = [...text.slice(a, b)].filter((c) => isLetter(c));
    return buchstaben.length >= 2 && buchstaben.every((c) => isUpper(c));
  };
  if (name === "wordEnd") return (atStart, afterVowel, prev, text, i) => {
    const c = text[i + laenge];
    return c === undefined || (!isLetter(c) && !R15_TRENNER.test(c));
  };
  if (name === "escaped") return (atStart, afterVowel, prev, text, i) => text[i - 1] === "\\";
  if (name === "wholeWord") {
    const anfang = regeltyp15Bedingung({ wordStart: true }, sets, laenge), ende = regeltyp15Bedingung({ wordEnd: true }, sets, laenge);
    return (atStart, afterVowel, prev, text, i, out) => anfang(atStart, afterVowel, prev, text, i, out) && ende(atStart, afterVowel, prev, text, i, out);
  }
  if (name === "vowelBefore" || name === "charBefore") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev) => !!prev && menge.includes(prev.toLowerCase());
  }
  if (name === "letterBeforeExcept") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev) => !!prev && isLetter(prev) && !menge.includes(prev.toLowerCase());
  }
  if (name === "vowelAfter") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev, text, i) => {
      const c = text[i + laenge];
      return c !== undefined && menge.includes(c.toLowerCase());
    };
  }
  if (name === "charsBefore") {
    if (!Array.isArray(wert) || wert.length !== 2) throw new Error("Regeltyp 15: charsBefore braucht zwei Mengen");
    const erste = regeltyp15Menge(sets, wert[0]), zweite = regeltyp15Menge(sets, wert[1]);
    return (atStart, afterVowel, prev, text, i, out) => {
      if (text[i - 1] === "\\" || !prev || !erste.includes(prev.toLowerCase())) return false;
      const c = out.length > 1 ? out[out.length - 2] : "";
      const wortanfang = !c || (!isLetter(c) && c !== "\u2019");
      return (wortanfang && zweite.includes("^")) || (!!c && zweite.includes(c.toLowerCase()));
    };
  }
  throw new Error("Regeltyp 15: unbekannte Bedingung " + name);
}

/* Regeltyp 10 (hy): Grossform nach SS-F50 (capital): Grossbuchstabe am Anfang der Eingabe ergibt title, Grossschrift des Wortes ergibt upper */
function regeltyp15Gross(ctx, capital) {
  if (capital === undefined) return;
  if (!capital || !Array.isArray(capital.inputs) || typeof capital.title !== "string" || typeof capital.upper !== "string") throw new Error("Regeltyp 10: capital braucht inputs, title und upper");
  for (const key of capital.inputs) {
    if (!R15_HAT(ctx, key)) throw new Error("Regeltyp 10: capital nennt die Eingabe " + key + ", die Tabelle hat sie nicht");
    const orig = ctx[key], wortGross = regeltyp15Bedingung({ wordUpper: true }, {}, key.length);
    ctx[key] = (atStart, afterVowel, prev, text, i, out) => {
      const r = orig(atStart, afterVowel, prev, text, i, out);
      if (typeof r !== "string" || !isLetter(text[i]) || !isUpper(text[i])) return r;
      return { text: wortGross(atStart, afterVowel, prev, text, i, out) ? capital.upper : capital.title, keepCase: true };
    };
  }
}

function regeltyp15Ctx(rules) {
  const sets = (rules && rules.sets) || {}, table = (rules && rules.table) || {};
  const ctx = {};
  for (const key of Object.keys(table)) {
    const faelle = table[key].map((f) => {
      if (f.output !== null && typeof f.output !== "string") throw new Error("Regeltyp 15: output muss Zeichenkette oder null sein (Schluessel " + key + ")");
      if (f.keepCase !== undefined && typeof f.keepCase !== "boolean") throw new Error("Regeltyp 15: keepCase muss ein Wahrheitswert sein (Schluessel " + key + ")");
      return { pruefe: (f.when || []).map((b) => regeltyp15Bedingung(b, sets, key.length)), output: f.output, keepCase: f.keepCase === true };
    });
    ctx[key] = (atStart, afterVowel, prev, text, i, out) => {
      for (const f of faelle) {
        if (!f.pruefe.length || f.pruefe.some((p) => p(atStart, afterVowel, prev, text, i, out))) return f.keepCase && f.output !== null ? { text: f.output, keepCase: true } : f.output;
      }
      return null;
    };
  }
  regeltyp15Gross(ctx, rules && rules.capital);
  return ctx;
}

function regeltyp15Tabelle(t) {
  const map = t.map || {};
  const ctx = regeltyp15Ctx(t.rules);
  const keys = Object.keys(map).concat(Object.keys(ctx).filter((k) => !R15_HAT(map, k))).sort((a, b) => b.length - a.length);
  return { map, ctx, keys };
}

function regeltyp15Registrieren(schema) {
  const id = schema.id;
  const tab = regeltyp15Tabelle(schema);
  const sc = Object.assign({}, schema, { map: tab.map });
  if (Array.isArray(schema.variants)) {
    sc.variantTables = {};
    for (const v of schema.variants) if (v && v.map) sc.variantTables[v.key] = regeltyp15Tabelle(v);
  }
  SCHEMES[id] = sc;
  CTX[id] = tab.ctx;
  keysOf[id] = tab.keys;
  registerSchemes();
  return SCHEMES[id];
}
/* Regeltyp 16 (Thaana-Vokalisierung): Laufzeit fuer rules { consonants, vowels, sukun, alifu, separator, prenasal, doubling } nach HS-W21, SS-F36 und SS-F37 (#653; docs/urs/editor/editor.md E92, E93; docs/urs/dhivehi/dhivehi.md DV17) */
function regeltyp16Tabelle(schema) {
  const map = schema.map || {}, r = schema.rules || {};
  for (const f of ["consonants", "vowels", "sukun", "alifu", "separator"]) {
    if (typeof r[f] !== "string" || r[f] === "") throw new Error("Regeltyp 16: rules." + f + " fehlt oder ist keine Zeichenkette (Schema " + schema.id + ")");
  }
  const pn = r.prenasal || null;
  if (pn && (typeof pn.char !== "string" || !Array.isArray(pn.marks) || !Array.isArray(pn.before))) {
    throw new Error("Regeltyp 16: rules.prenasal braucht char, marks und before (Schema " + schema.id + ")");
  }
  const dp = r.doubling || null;
  if (dp && (typeof dp.char !== "string" || dp.char === "" || typeof dp.nasals !== "string" || typeof dp.nasalChar !== "string")) {
    throw new Error("Regeltyp 16: rules.doubling braucht char, nasals und nasalChar (Schema " + schema.id + ")");
  }
  const nachLaenge = {};
  let max = 0;
  for (const k of Object.keys(map)) {
    const zeichen = Array.from(k), aus = map[k], einzeln = Array.from(aus).length === 1;
    const art = einzeln && r.consonants.includes(aus) ? "K" : einzeln && r.vowels.includes(aus) ? "V" : "P";
    (nachLaenge[zeichen.length] = nachLaenge[zeichen.length] || []).push({ zeichen, aus, art });
    if (zeichen.length > max) max = zeichen.length;
  }
  return { r, pn, dp, nachLaenge, max };
}

function regeltyp16Finde(tab, t, i) {
  const passt = (e, vergleich) => e.zeichen.every((ch, m) => t[i + m] !== undefined && vergleich(t[i + m], ch));
  let exakt = null;
  for (let n = tab.max; n >= 1 && !exakt; n--) {
    exakt = (tab.nachLaenge[n] || []).find((e) => passt(e, (x, ch) => x === ch)) || null;
  }
  let klein = null;
  for (let n = tab.max; n >= 1 && !klein; n--) {
    if (exakt && n <= exakt.zeichen.length) break;
    klein = (tab.nachLaenge[n] || []).find((e) => (!exakt || e.art === exakt.art) && passt(e, (x, ch) => x.toLowerCase() === ch)) || null;
  }
  return klein || exakt;
}

function regeltyp16Vornasal(tab, t, i) {
  if (!tab.pn) return 0;
  for (const mark of tab.pn.marks) {
    const m = Array.from(mark);
    if (!m.every((ch, n) => t[i + n] === ch)) continue;
    const j = i + m.length;
    const treffer = tab.pn.before.find((b) => Array.from(b).every((ch, n) => t[j + n] === ch));
    if (!treffer) continue;
    const b = Array.from(treffer);
    if (tab.dp && b.every((ch, n) => t[j + b.length + n] === ch)) continue;
    return m.length;
  }
  return 0;
}

function convertRegeltyp16(text, sc) {
  const tab = sc.r16, r = tab.r;
  const t = Array.from(String(text).normalize("NFC"));
  const teile = [];
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (r.separator.includes(c)) { teile.push({ art: "S", aus: "" }); i++; continue; }
    const n = regeltyp16Vornasal(tab, t, i);
    if (n) { teile.push({ art: "N", aus: tab.pn.char }); i += n; continue; }
    const e = regeltyp16Finde(tab, t, i);
    if (e) {
      const eingabe = e.zeichen.join(""), letzte = teile[teile.length - 1];
      if (e.art === "K" && tab.dp && letzte && letzte.art === "K" && letzte.eingabe === eingabe && !letzte.gedoppelt) {
        teile[teile.length - 1] = { art: "P", aus: tab.dp.nasals.includes(e.aus) ? tab.dp.nasalChar : tab.dp.char };
        teile.push({ art: "K", aus: e.aus, eingabe, gedoppelt: true });
      } else teile.push({ art: e.art, aus: e.aus, eingabe });
      i += e.zeichen.length;
      continue;
    }
    teile.push({ art: "P", aus: c });
    i++;
  }
  let out = "";
  for (let k = 0; k < teile.length; k++) {
    const p = teile[k], next = teile[k + 1];
    if (p.art === "K") {
      if (next && next.art === "V") { out += p.aus + next.aus; k++; }
      else out += p.aus + r.sukun;
    } else if (p.art === "V") out += r.alifu + p.aus;
    else out += p.aus;
  }
  return out.normalize("NFC");
}

function regeltyp16Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp16" });
  sc.r16 = regeltyp16Tabelle(schema);
  SCHEMES[schema.id] = sc;
  registerSchemes();
  return SCHEMES[schema.id];
}
/* Regeltyp 11 (Tonziffer): Laufzeit fuer rules { digits, after, double, suppress } nach HS-W13 und SS-F32 (#618; docs/urs/lisu/lisu.md E3, E8, E10, E11) */
function regeltyp11Tabelle(schema) {
  const map = schema.map || {}, r = schema.rules || {};
  const einzeln = (s) => typeof s === "string" && Array.from(s).length === 1;
  const d = r.digits;
  if (!d || typeof d !== "object" || !Object.keys(d).length || !Object.keys(d).every((k) => /^[0-9]$/.test(k) && einzeln(d[k]))) {
    throw new Error("Regeltyp 11: rules.digits braucht Ziffern mit je einem Zeichen (Schema " + schema.id + ")");
  }
  const a = r.after;
  if (!a || !Array.isArray(a.ranges) || typeof a.chars !== "string" || !a.ranges.every((p) => Array.isArray(p) && p.length === 2 && einzeln(p[0]) && einzeln(p[1]))) {
    throw new Error("Regeltyp 11: rules.after braucht ranges und chars (Schema " + schema.id + ")");
  }
  if (!r.double || typeof r.double.first !== "string" || typeof r.double.second !== "string") {
    throw new Error("Regeltyp 11: rules.double braucht first und second (Schema " + schema.id + ")");
  }
  if (typeof r.suppress !== "string") throw new Error("Regeltyp 11: rules.suppress fehlt oder ist keine Zeichenkette (Schema " + schema.id + ")");
  const keys = Object.keys(map).map((k) => Array.from(k)).sort((x, y) => y.length - x.length);
  const bereiche = a.ranges.map((p) => [p[0].codePointAt(0), p[1].codePointAt(0)]);
  return { r, map, keys, bereiche, chars: Array.from(a.chars) };
}

function regeltyp11Ausloeser(tab, c) {
  const p = c.codePointAt(0);
  return tab.chars.includes(c) || tab.bereiche.some((b) => p >= b[0] && p <= b[1]);
}

function convertRegeltyp11(text, sc) {
  const tab = sc.r11, r = tab.r;
  const t = Array.from(String(text).replace(/[\u02bb\u02bc\u2019\u2018]/g, "'").replace(/[\u201c\u201d]/g, '"'));
  let out = "", davor = "", tonDavor = null, gesperrt = false, i = 0;
  while (i < t.length) {
    const c = t[i];
    if (c === "\\") { gesperrt = true; i++; continue; }
    if (Object.prototype.hasOwnProperty.call(r.digits, c)) {
      const doppelt = tonDavor !== null && r.double.first.includes(tonDavor) && r.double.second.includes(c);
      if (!gesperrt && davor !== "" && (regeltyp11Ausloeser(tab, davor) || doppelt)) {
        out += r.digits[c];
        davor = r.digits[c];
        tonDavor = c;
      } else {
        out += c;
        davor = c;
        tonDavor = null;
      }
      gesperrt = false;
      i++;
      continue;
    }
    const k = tab.keys.find((kk) => kk.every((ch, n) => t[i + n] !== undefined && t[i + n].toLowerCase() === ch));
    if (k) {
      const aus = tab.map[k.join("")];
      out += aus;
      davor = Array.from(aus).pop();
      i += k.length;
    } else {
      out += c;
      davor = c;
      i++;
    }
    tonDavor = null;
    gesperrt = false;
  }
  return out;
}

function regeltyp11Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp11" });
  sc.r11 = regeltyp11Tabelle(schema);
  SCHEMES[schema.id] = sc;
  registerSchemes();
  return SCHEMES[schema.id];
}
/* Regeltyp 13 (Intonationszeichen): Laufzeit fuer rules { marks, vowels, script, suppress } nach HS-W16, SS-F47 und W14 (#984) */
const R13_KLASSE = (zeichen) => "[" + Array.from(zeichen, (c) => "\\u{" + c.codePointAt(0).toString(16) + "}").join("") + "]";

function regeltyp13Tabelle(schema) {
  const r = schema.rules || {}, m = r.marks;
  const fehler = (t) => new Error("Regeltyp 13: " + t + " (Schema " + schema.id + ")");
  if (!m || typeof m !== "object" || !Object.keys(m).length) throw fehler("rules.marks fehlt oder ist leer");
  for (const k of Object.keys(m)) {
    if (Array.from(k).length !== 1 || typeof m[k] !== "string" || Array.from(m[k]).length !== 1) throw fehler("rules.marks braucht je ein Zeichen als Schluessel und als Wert");
  }
  for (const f of ["vowels", "script", "suppress"]) {
    if (typeof r[f] !== "string" || r[f] === "") throw fehler("rules." + f + " fehlt oder ist keine Zeichenkette");
  }
  if (Array.isArray(schema.variants) && schema.variants.length) throw fehler("Varianten werden noch nicht unterstuetzt");
  const zeichen = Object.keys(m);
  let wort;
  try { wort = new RegExp("(\\p{Script=" + r.script + "}+)(" + R13_KLASSE(zeichen.join("")) + ")", "gu"); }
  catch (e) { throw fehler("rules.script ist keine Schrift: " + r.script); }
  const schutz = new RegExp(R13_KLASSE(r.suppress) + "(" + R13_KLASSE(zeichen.join("")) + ")", "gu");
  return { r, zeichen, wort, schutz, vokale: Array.from(r.vowels) };
}

function convertRegeltyp13(text, sc, opts) {
  const tab = sc.r13;
  let t = String(text);
  let basis = 0xE000;
  while (tab.zeichen.some((z, i) => t.includes(String.fromCharCode(basis + i)))) basis++;
  const platz = (z) => String.fromCharCode(basis + tab.zeichen.indexOf(z));
  t = t.replace(tab.schutz, (m, z) => platz(z));
  let out = convertGeneric(t, sc.id, sc, opts || {});
  out = out.replace(tab.wort, (m, w, z) => {
    const mark = tab.r.marks[z], zeichen = Array.from(w);
    for (let i = zeichen.length - 1; i >= 0; i--) {
      if (tab.vokale.includes(zeichen[i])) {
        const j = i + 1;
        return zeichen.slice(0, j).join("") + mark + zeichen.slice(j).join("");
      }
    }
    return w + mark;
  });
  for (const z of tab.zeichen) out = out.split(platz(z)).join(z);
  return out;
}

CONVERTERS.regeltyp13 = (t, id, sc, opts) => convertRegeltyp13(t, sc, opts);

function regeltyp13Registrieren(schema) {
  const sc = Object.assign({}, schema, { type: "regeltyp13" });
  sc.r13 = regeltyp13Tabelle(schema);
  SCHEMES[schema.id] = sc;
  keysOf[schema.id] = Object.keys(sc.map || {}).sort((a, b) => b.length - a.length);
  registerSchemes();
  return SCHEMES[schema.id];
}

/* Regeltyp 13 als Nachbearbeitung eines schon registrierten Schemas (SS-F49): CTX und keysOf bleiben */
function regeltyp13Nachbearbeitung(id, schema) {
  const sc = SCHEMES[id];
  if (!sc) throw new Error("Regeltyp 13: Schema " + id + " ist nicht registriert");
  sc.r13 = regeltyp13Tabelle(schema);
  sc.type = "regeltyp13";
  registerSchemes();
  return SCHEMES[id];
}
/* Anfuehrungszeichen-Engine: Laufzeit fuer quotes { open, close } nach SS-F48 und AZ2 bis AZ11 (#370) */
function quotesPlatz(text, belegt) {
  let c = 0xE000;
  while (text.includes(String.fromCharCode(c)) || belegt.includes(String.fromCharCode(c))) c++;
  return String.fromCharCode(c);
}

function quotesSchuetzen(text) {
  const s = { text, platz: null, auf: null, zu: null };
  if (/\\"/.test(text)) {
    s.platz = quotesPlatz(text, []);
    s.text = s.text.replace(/\\"/g, s.platz);
  }
  if (/<<|>>/.test(s.text)) {
    s.auf = quotesPlatz(text, [s.platz]);
    s.zu = quotesPlatz(text, [s.platz, s.auf]);
    s.text = s.text.replace(/<<|>>/g, (m) => (m === "<<" ? s.auf : s.zu));
  }
  return s;
}

function quotesAnwenden(text, quotes, schutz) {
  const out = String(text).split("\n").map((zeile) => {
    const teile = [];
    let n = 0;
    for (let i = 0; i < zeile.length; i++) {
      if (zeile[i] !== '"') { teile.push(zeile[i]); continue; }
      if (zeile[i + 1] === '"') { teile.push('"'); i++; continue; }
      teile.push(null);
      n++;
    }
    let k = 0;
    return teile.map((t) => {
      if (t !== null) return t;
      const j = k++;
      if (j % 2 === 0) return j + 1 < n ? quotes.open : '"';
      return quotes.close;
    }).join("");
  }).join("\n");
  let r = out;
  if (schutz.platz) r = r.split(schutz.platz).join('"');
  if (schutz.auf) r = r.split(schutz.auf).join(quotes.open);
  if (schutz.zu) r = r.split(schutz.zu).join(quotes.close);
  return r;
}
/* ---------- Hilfsfunktion f\u00fcr den Live-Hinweis (auch im Web Worker genutzt) ---------- */
const MISS_LATIN = /\p{Script=Latin}/u, MISS_LETTER = /\p{L}/u;
function findMissingWords(words, id) {
  const list = [];
  if (SCHEMES[id] && SCHEMES[id].latinOut) return list;
  for (const w of words) {
    let out;
    try { out = convert(w, id); } catch (e) { continue; }
    if (MISS_LATIN.test(out) && MISS_LETTER.test(w)) list.push(w);
  }
  return list;
}

/* ---------- Ein zusammengeführtes Beispiel je Schrift (Oberfläche) ---------- */
/* EXAMPLES bleibt unverändert (Tests, golden.json, Markdown-Beispiel). */
const EXAMPLE_TEXTS = {};
for (const id of Object.keys(SCHEMES)) EXAMPLE_TEXTS[id] = (EXAMPLES[id] || []).join("\n");
/* Lader fuer Schemadateien (#653; docs/urs/editor/editor.md E11, E12, E78 bis E85).
   Holt src/schemes/<id>.json und traegt das Schema in SCHEMES ein. */
const SCHEMA_VERSION_MAX = 1;
const SCHEMA_ORDNER = "src/schemes/";
const geladeneSchemas = new Map();
let schemaManifest = null;

/* Schriften, die aus der Schemadatei laden und den Code-Eintrag ersetzen (E87, E88, E94; docs/urs/lisu/lisu.md E12; docs/urs/westarmenisch/westarmenisch.md W16; docs/urs/georgisch/georgisch.md G11; docs/urs/mingrelisch/mingrelisch.md M7; docs/urs/swanisch/swanisch.md S16); armi bleibt im Code */
const SCHEMA_AUS_DATEI = ["uk", "thaa", "lisu", "hyw", "hy", "ka", "xmf", "sva"];

function schemaAusDatei(id) {
  return SCHEMA_AUS_DATEI.includes(id);
}

function schemaDateiHolen(url) {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(url + ": HTTP " + res.status);
    return res.json();
  });
}

const LADER_REGELTYPEN = [10, 11, 13, 15, 16];

/* ruleType als Zahl oder als Liste (SS-F49; erlaubt: 13 und 15 sowie 10, 13 und 15) */
function regeltypenPruefen(def, id) {
  const fehler = (text) => new Error("Schema " + id + ": " + text);
  const nichtUnterstuetzt = (t) => fehler("Regeltyp " + t + " wird vom Lader noch nicht unterstuetzt");
  if (def.ruleType === undefined) return;
  if (!Array.isArray(def.ruleType)) {
    if (!LADER_REGELTYPEN.includes(def.ruleType)) throw nichtUnterstuetzt(def.ruleType);
    return;
  }
  const liste = def.ruleType;
  if (liste.length < 2 || liste.some((t, i) => !Number.isInteger(t) || (i > 0 && t <= liste[i - 1]))) throw fehler("ruleType als Liste braucht mindestens zwei ganze Zahlen in aufsteigender Reihenfolge (SS-F49)");
  const fremd = liste.find((t) => !LADER_REGELTYPEN.includes(t));
  if (fremd !== undefined) throw nichtUnterstuetzt(fremd);
  if (!["13,15", "10,13,15"].includes(liste.join(","))) throw fehler("Die Regeltypen " + liste.join(" und ") + " zusammen werden vom Lader noch nicht unterstuetzt (SS-F49)");
  if (Array.isArray(def.variants) && def.variants.length) throw fehler("Varianten werden bei mehreren Regeltypen noch nicht unterstuetzt (SS-F49)");
  const r = def.rules;
  if (!r || typeof r !== "object" || Array.isArray(r) || Object.keys(r).sort().join(",") !== liste.map(String).sort().join(",")) throw fehler("rules braucht bei einer Liste in ruleType je einen Eintrag pro Regeltyp (SS-F49)");
}

/* Regeltyp 10 und 15 teilen sich Laufzeit und Tabelle CTX (SS-F50): rules beider Regeltypen zu einer Tabelle vereinen */
function regeltyp10Zusammenfuehren(def) {
  const r10 = def.rules["10"], r15 = def.rules["15"];
  const fehler = (text) => new Error("Schema " + def.id + ": " + text + " (SS-F50)");
  const vereinen = (a, b, was) => {
    const aus = Object.assign({}, a);
    for (const k of Object.keys(b || {})) {
      if (Object.prototype.hasOwnProperty.call(aus, k)) throw fehler(was + " " + k + " steht in Regeltyp 10 und 15");
      aus[k] = b[k];
    }
    return aus;
  };
  if (r15.capital !== undefined) throw fehler("capital gehoert zu Regeltyp 10");
  return Object.assign({}, def, { ruleType: 15, rules: { sets: vereinen(r10.sets, r15.sets, "Menge"), table: vereinen(r10.table, r15.table, "Eingabe"), capital: r10.capital } });
}

function regeltypenRegistrieren(def) {
  if (!Array.isArray(def.ruleType)) return def.ruleType === 11 ? regeltyp11Registrieren(def) : def.ruleType === 13 ? regeltyp13Registrieren(def) : def.ruleType === 16 ? regeltyp16Registrieren(def) : regeltyp15Registrieren(def);
  const teil = (typ) => Object.assign({}, def, { ruleType: typ, rules: def.rules[String(typ)] });
  const t13 = teil(13);
  regeltyp13Tabelle(t13);
  regeltyp15Registrieren(def.ruleType.includes(10) ? regeltyp10Zusammenfuehren(def) : teil(15));
  return regeltyp13Nachbearbeitung(def.id, t13);
}

function schemaPruefen(def, id) {
  if (!def || typeof def !== "object" || def.id !== id) throw new Error("Schema " + id + ": Die Datei gehoert nicht zu dieser Kennung");
  if (!Number.isInteger(def.schemaVersion) || def.schemaVersion > SCHEMA_VERSION_MAX) {
    throw new Error("Schema " + id + ": Schemaversion nicht unterstuetzt (Datei: " + def.schemaVersion + ", Editor: " + SCHEMA_VERSION_MAX + ")");
  }
  regeltypenPruefen(def, id);
  if (def.quotes !== undefined) {
    const q = def.quotes;
    if (!q || typeof q !== "object" || typeof q.open !== "string" || q.open === "" || typeof q.close !== "string" || q.close === "") throw new Error("Schema " + id + ": quotes braucht open und close als nichtleere Zeichenketten (SS-F48)");
  }
}

function ladeSchema(id, holen) {
  if (geladeneSchemas.has(id)) return geladeneSchemas.get(id);
  const lesen = holen || schemaDateiHolen;
  const p = Promise.resolve(lesen(SCHEMA_ORDNER + id + ".json")).then((def) => {
    schemaPruefen(def, id);
    const sc = regeltypenRegistrieren(def);
    if (sc.group === undefined) sc.group = def.region;
    return sc;
  });
  geladeneSchemas.set(id, p);
  p.catch(() => geladeneSchemas.delete(id));
  return p;
}

function schemaManifestLesen(holen) {
  if (!schemaManifest) {
    const lesen = holen || schemaDateiHolen;
    schemaManifest = Promise.resolve(lesen(SCHEMA_ORDNER + "manifest.json")).catch((e) => { schemaManifest = null; throw e; });
  }
  return schemaManifest;
}

function schemaBereit(id, holen) {
  if (schemaAusDatei(id)) return ladeSchema(id, holen).then(() => undefined);
  if (SCHEMES[id]) return Promise.resolve();
  return schemaManifestLesen(holen).then((m) => {
    const eintrag = m && Array.isArray(m.schemes) ? m.schemes.find((s) => s.id === id) : null;
    if (eintrag && !eintrag.builtin) return ladeSchema(id, holen).then(() => undefined);
  });
}

function schemaCacheLeeren() {
  geladeneSchemas.clear();
  schemaManifest = null;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { SCHEMES, REGIONS, SCRIPTGROUPS, SCRIPT_OF, EXAMPLES, EXAMPLE_TEXTS, NOTES, convert, findMissingWords, pickVariant, convOptions, thaiDictSet, thaiDictReset, thaiDictChoices, thaiDictWordAt, regeltyp13Registrieren, regeltyp15Ctx, regeltyp15Registrieren, regeltyp16Registrieren, ladeSchema, schemaBereit, schemaCacheLeeren };
}
