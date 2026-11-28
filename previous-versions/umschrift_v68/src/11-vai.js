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

