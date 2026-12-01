/* ---------- Mingrelisch und Swanisch (Mchedruli) ---------- */
Object.assign(SCHEMES, {
  /* Mingrelisch und Swanisch: Georgisch (Mchedruli) plus ჲ ჷ ჸ; Swanisch auch ჶ ჴ ჱ, უ̂ und Umlaut-/Längenzeichen */
  xmf: { group:"", label:"Mingrelisch (Mchedruli)", noCase:true, upper: SCHEMES.ka.upper,
    map: Object.assign({}, SCHEMES.ka.map, { y:"ჲ","ə":"ჷ","ʔ":"ჸ","ɔ":"ჸ" }) },
  sva: { group:"", label:"Swanisch (Mchedruli)", noCase:true, upper: SCHEMES.ka.upper,
    map: Object.assign({}, SCHEMES.ka.map, { y:"ჲ","ə":"ჷ","ʔ":"ჸ","ɔ":"ჸ",f:"ჶ",qh:"ჴ","ē":"ჱ",
      w:"უ\u0302",
      "ä":"ა\u0308","ö":"ო\u0308","ü":"უ\u0308",
      "ā":"ა\u0304","ī":"ი\u0304","ō":"ო\u0304","ū":"უ\u0304",
      "ǟ":"ა\u0304\u0308","ȫ":"ო\u0304\u0308","ǖ":"უ\u0304\u0308",
      /* ASCII-Ersatz ohne Doppelpunkt und ohne Buchstabenpaare: _ = Länge, ~ = Umlaut */
      "ə_":"ჷ\u0304","a_":"ა\u0304","e_":"ე\u0304","i_":"ი\u0304","o_":"ო\u0304","u_":"უ\u0304",
      "a~":"ა\u0308","o~":"ო\u0308","u~":"უ\u0308" }) }
});
