/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 4: Todhri, Alttürkisch) ---------- */
/* Eigene Wörter und Namen, nicht von Muttersprachlern geprüft. Entwürfe: docs/entscheidungen-1.8.0/todhri.md, alttuerkisch.md */
Object.assign(EXAMPLES, {
  todr: ["shqip, mirë, faleminderit, bukuri, shtëpi, ndihmë, mbrëmje", "gjuha, ngjyrë, xhaketë, nxënës, kristi, çaj, zhurmë, rrugë, llampë, dhe", "a b c ç d dh e ë f g gj h i j k l ll m n nj o p q r rr s sh t th u v x xh y z zh, mb nd ng ngj nx nxh sht st sk ps, as~ hj jy, γ ϛ ξ χ ψ ω, n\\d"],
  otk: ["tengri, bilge kagan, oguz, otuz, kul tegin", "bashliq, tashi, otuz, oq, ötüken, qilich, anchi, alt, qant", "a ae i ii o u oe ue e, b d g gh l n r s t y j k q, ch sh ng ny z m p, ich iiq nch lt nt ash bash ot oq oek, b~ba t~a, a\\sh"]
});
Object.assign(NOTES, {
  todr: "Todhri (Albanisch, 18. Jh.), Eingabe nach dem modernen albanischen Alphabet. Digraphen dh gj ll nj rr sh th xh zh; ç = c~ oder ç, ë = e~ oder ë. Vorgenasale (mb nd ng ngj nx nxh) und Cluster (sht st sk ps) setzt das Programm automatisch, \\ verhindert das (n\\d). as~ = AS, hj = HJ, jy = JY; auch γ ϛ ξ χ ψ ω. Ziffern, Satzzeichen und Akzente bleiben. Nicht von Muttersprachlern geprüft.",
  otk: "Alttürkisch (Orkhon), von rechts nach links. Vokale a o u i e, ae oe ue (ä ö ü), ii (ı); alle Vokale werden geschrieben. Hart oder weich folgt aus dem ersten Vokal des Wortes (ohne Vokal hart); ~ nach dem Konsonanten erzwingt weich (t~). k/q und g/gh sind je ein Paar; ch sh ng ny z m p. Ligaturen automatisch (ich iiq nch lt nt ash bash ot ut oq uq oek), \\ trennt. Leerzeichen werden zum Trenner U+205A. Nur Orkhon-Zeichen, dazu e als Yenisei-Zeichen. Nicht von Muttersprachlern geprüft."
});
