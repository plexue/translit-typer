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

