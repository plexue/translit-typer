/* ---------- Naher Osten ---------- */
const ME_DATA = {"cmap": {"he": {"'": "א", "b": "ב", "g": "ג", "d": "ד", "h": "ה", "w": "ו", "v": "ו", "z": "ז", "H": "ח", "T": "ט", "y": "י", "k": "כ", "kh": "כ", "l": "ל", "m": "מ", "n": "נ", "s": "ס", "`": "ע", "p": "פ", "f": "פ", "C": "צ", "ts": "צ", "q": "ק", "r": "ר", "sh": "שׁ", "ś": "שׂ", "S": "ש", "t": "ת", "a": "ַ", "A": "ָ", "e": "ֶ", "E": "ֵ", "i": "ִ", "o": "ֹ", "u": "ֻ", ":": "ְ", "*": "ּ", "-": "־"}, "ar": {"'": "ء", "|": "آ", ">": "أ", "&": "ؤ", "<": "إ", "}": "ئ", "A": "ا", "b": "ب", "p": "ة", "t": "ت", "v": "ث", "j": "ج", "H": "ح", "x": "خ", "d": "د", "*": "ذ", "r": "ر", "z": "ز", "s": "س", "$": "ش", "S": "ص", "D": "ض", "T": "ط", "Z": "ظ", "E": "ع", "g": "غ", "_": "ـ", "f": "ف", "q": "ق", "k": "ك", "l": "ل", "m": "م", "n": "ن", "h": "ه", "w": "و", "Y": "ى", "y": "ي", "F": "ً", "N": "ٌ", "K": "ٍ", "a": "َ", "u": "ُ", "i": "ِ", "~": "ّ", "o": "ْ", "`": "ٰ", "{": "ٱ", "P": "پ", "J": "چ", "V": "ڤ", "G": "گ", "R": "ژ", "#k": "ک", "#y": "ی", "#T": "ٹ", "#D": "ڈ", "#r": "ڑ", "#n": "ں", "#h": "ھ", "#e": "ے", "#H": "ہ", ",": "،", ";": "؛", "?": "؟", "0": "٠", "1": "١", "2": "٢", "3": "٣", "4": "٤", "5": "٥", "6": "٦", "7": "٧", "8": "٨", "9": "٩"}, "syr": {"'": "ܐ", "b": "ܒ", "g": "ܓ", "d": "ܕ", "h": "ܗ", "w": "ܘ", "z": "ܙ", "H": "ܚ", "T": "ܛ", "y": "ܝ", "k": "ܟ", "l": "ܠ", "m": "ܡ", "n": "ܢ", "s": "ܣ", "`": "ܥ", "p": "ܦ", "S": "ܨ", "q": "ܩ", "r": "ܪ", "sh": "ܫ", "t": "ܬ", "a": "ܰ", "o": "ܳ", "e": "ܶ", "i": "ܻ", "u": "ܾ", ".": "܂", ",": "،"}, "sam": {"'": "ࠀ", "b": "ࠁ", "g": "ࠂ", "d": "ࠃ", "h": "ࠄ", "w": "ࠅ", "z": "ࠆ", "H": "ࠇ", "T": "ࠈ", "y": "ࠉ", "k": "ࠊ", "l": "ࠋ", "m": "ࠌ", "n": "ࠍ", "s": "ࠎ", "`": "ࠏ", "p": "ࠐ", "C": "ࠑ", "q": "ࠒ", "r": "ࠓ", "sh": "ࠔ", "t": "ࠕ"}, "man": {"'": "ࡀ", "b": "ࡁ", "g": "ࡂ", "d": "ࡃ", "h": "ࡄ", "w": "ࡅ", "z": "ࡆ", "H": "ࡇ", "T": "ࡈ", "y": "ࡉ", "k": "ࡊ", "l": "ࡋ", "m": "ࡌ", "n": "ࡍ", "s": "ࡎ", "`": "ࡏ", "p": "ࡐ", "C": "ࡑ", "q": "ࡒ", "r": "ࡓ", "sh": "ࡔ", "t": "ࡕ"}, "phn": {"'": "𐤀", "b": "𐤁", "g": "𐤂", "d": "𐤃", "h": "𐤄", "w": "𐤅", "z": "𐤆", "H": "𐤇", "T": "𐤈", "y": "𐤉", "k": "𐤊", "l": "𐤋", "m": "𐤌", "n": "𐤍", "s": "𐤎", "`": "𐤏", "p": "𐤐", "C": "𐤑", "q": "𐤒", "r": "𐤓", "sh": "𐤔", "t": "𐤕"}, "uga": {"'a": "𐎀", "b": "𐎁", "g": "𐎂", "x": "𐎃", "d": "𐎄", "h": "𐎅", "w": "𐎆", "z": "𐎇", "H": "𐎈", "T": "𐎉", "y": "𐎊", "k": "𐎋", "sh": "𐎌", "l": "𐎍", "m": "𐎎", "dh": "𐎏", "n": "𐎐", "Z": "𐎑", "s": "𐎒", "`": "𐎓", "p": "𐎔", "C": "𐎕", "q": "𐎖", "r": "𐎗", "th": "𐎘", "gh": "𐎙", "t": "𐎚", "'i": "𐎛", "'u": "𐎜", "ss": "𐎝", "|": "𐎟"}, "peo": {"a": "𐎠", "i": "𐎡", "u": "𐎢", "ka": "𐎣", "ku": "𐎤", "ga": "𐎥", "gu": "𐎦", "xa": "𐎧", "ca": "𐎨", "ja": "𐎩", "ji": "𐎪", "ta": "𐎫", "tu": "𐎬", "da": "𐎭", "di": "𐎮", "du": "𐎯", "tha": "𐎰", "pa": "𐎱", "ba": "𐎲", "fa": "𐎳", "na": "𐎴", "nu": "𐎵", "ma": "𐎶", "mi": "𐎷", "mu": "𐎸", "ya": "𐎹", "va": "𐎺", "vi": "𐎻", "ra": "𐎼", "ru": "𐎽", "la": "𐎾", "sa": "𐎿", "za": "𐏀", "sha": "𐏁", "ssa": "𐏂", "ha": "𐏃", "auramazdaa": "𐏈", "auramazdaa2": "𐏉", "auramazdaaha": "𐏊", "xshaayathiya": "𐏋", "dahyaaush": "𐏌", "dahyaaush2": "𐏍", "baga": "𐏎", "buumish": "𐏏", "/": "𐏐"}}, "thaana": {"cons": {"h": "ހ", "sh": "ށ", "n": "ނ", "r": "ރ", "b": "ބ", "lh": "ޅ", "k": "ކ", "v": "ވ", "m": "މ", "f": "ފ", "dh": "ދ", "th": "ތ", "l": "ލ", "g": "ގ", "gn": "ޏ", "s": "ސ", "d": "ޑ", "z": "ޒ", "t": "ޓ", "y": "ޔ", "p": "ޕ", "j": "ޖ", "ch": "ޗ", "Th": "ޘ", "H": "ޙ", "kh": "ޚ", "Dh": "ޛ", "Z": "ޜ", "Sh": "ޝ", "S": "ޞ", "D": "ޟ", "T": "ޠ", "Zh": "ޡ", "A": "ޢ", "Gh": "ޣ", "q": "ޤ", "w": "ޥ", "N": "ޱ"}, "vow": {"a": "ަ", "aa": "ާ", "i": "ި", "ee": "ީ", "u": "ު", "oo": "ޫ", "e": "ެ", "ey": "ޭ", "o": "ޮ", "oa": "ޯ"}, "sukun": "ް", "alifu": "އ", "punct": {",": "،", ";": "؛", "?": "؟"}}};
const ME_META = {
  he:  { label:"Hebräisch", rtl:true },
  ar:  { label:"Arabisch (Buckwalter)", rtl:true },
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

