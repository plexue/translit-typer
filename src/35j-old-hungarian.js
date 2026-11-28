/* ---------- Altungarisch (Rovás, Szekler-ungarische Runen) ---------- */
/* Eingabe in ungarischer Schreibung, Ausgabe von rechts nach links. Ö und Ü: Nikolsburger Formen, Ű: Rudimenta-Form
   (Unicode-Tabelle Old Hungarian). Die Ligaturen (AMB, ENC, AND, EMP, ENT, AK, UNK, US, ECH) und die Zahlzeichen fehlen.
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
