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
