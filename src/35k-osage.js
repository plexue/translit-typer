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
