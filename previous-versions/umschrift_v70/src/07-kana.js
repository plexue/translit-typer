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

