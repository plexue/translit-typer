/* ---------- Newa (Prachalit), Nepal Bhasa: Hindi-Konvention, eigene Zeichentabelle ---------- */
/* Entscheidungen: docs/entscheidungen-1.8.0/newa.md. Block U+11400 bis U+1147F. */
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
  virama:"𑑂", lo:0x11400 });
REGIONS.find((r) => r.name === "Südasien").ids.push("new");
SCRIPTGROUPS.find((g) => g.name === "Indische Schriften (Brahmi)").ids.push("new");
SCRIPT_OF.new = "Indische Schriften (Brahmi)";
