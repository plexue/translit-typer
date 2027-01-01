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

