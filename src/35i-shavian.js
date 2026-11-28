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
