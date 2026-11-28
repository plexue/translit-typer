/* ---------- Beispiele und Hinweise für Jawi und Pegon ---------- */
Object.assign(EXAMPLES, {
  "jawi": [
    "api, padi, ikan, ubat, enam, éloq, méja.",
    "bahasa Melayu, kita, tiga, mata, juga, suka",
    "wang, kembang, emaq, léwah, anak2, 12 3"
  ],
  "pegj": [
    "kaki, omah, tembung, kraton, mbah.",
    "nyuwun, dhuwur, indhonésia, anggota2",
    "a i u é o e ng ny dh th b c d f g h j k l m n p r s t w y"
  ],
  "pegs": [
    "imah, cai, kaki, pamajikan, urang sunda.",
    "basa sunda, hiji, dua, tilu",
    "a i u é o e eu ng ny b c d f g h j k l m n p r s t w y"
  ]
});
Object.assign(NOTES, {
  "jawi": "Jawi: Malaiisch in arabischer Schrift, Eingabe in Rumi (lateinische Schreibung), von rechts nach links. Konsonanten: b ب, p ڤ, t ت, c چ, j ج, d د, r ر, z ز, s س, f ف, k ک, g ݢ, l ل, m م, n ن, w و, h ه, y ي, v ۏ, ng ڠ, ny ڽ, sy ش, kh خ, gh غ, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع (der Punkt gehört nur dann zum Buchstaben, wenn ein Buchstabe folgt) · Vokale nach den üblichen Regeln der Schreibung: a steht am Wortanfang als ا, mitten im Wort in offener Silbe als ا und in geschlossener gar nicht (makan ماکن), am Wortende als ا (bei zweisilbigen Wörtern wie mata مات entfällt es nach b t p s g n ny c k j m y); e (Pepet) steht am Wortanfang als ا, mitten im Wort nicht und am Ende als ى; é (Taling) ergibt ي (am Anfang اي); i ergibt ي, o und u ergeben و; ai, au und oi sind Diphthonge · k ergibt immer ک; am Silbenende einheimischer Wörter schreibt man ق, dafür q tippen (éloq ايلوق) · Ausnahmen wie ada اد, dia دي, kita کيت, tiga تيݢ und suka سوک sind als Wortliste eingebaut (nur ohne Affixe) · Wiederholung: anak2 ergibt انک٢ · Ziffern bleiben westlich; Satzzeichen ⹁ ⁏ ؟ · Backslash trennt Kombinationen (n\\g) · Das ist eine Näherung: Die Schreibung hat viele Ausnahmen, und Wörter mit Affixen werden als ein Wort behandelt. Nicht von Muttersprachlern geprüft",
  "pegj": "Pegon (Javanisch): Javanisch in arabischer Schrift, kahle Form (keine Vokalzeichen außer Pepet und Fatha bei é und o), Eingabe in lateinischer Schreibung, von rechts nach links. Konsonanten: b ب, c چ, d د, dh ڎ, f ف, g ڮ, h ه, j ج, k ك, l ل, m م, n ن, ng ڠ, ny ۑ, p ڤ, r ر, s س, t ت, th ڟ, v ۏ, w و, y ي, z ز, kh خ, gh غ, sy ش, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع · Vokale: nach einem Konsonanten a ا, i ي, u و, é َي (mit Fatha), o َو (mit Fatha), e (Pepet) ۤ; am Wortanfang a أ, i إ, u او, é اَي, o اَو, e اۤ; ia ergibt ييا, ua ووا · Am Wortanfang bekommen Nasal plus Verschlusslaut ein vorangestelltes اَ (mbah اَمباه), andere Konsonantenfolgen Pepet nach dem ersten Konsonanten (kraton كۤراتَون) · Wiederholung: anggota2 ergibt ٢; Ziffern in arabisch-indischer Form · Noch nicht umgesetzt: die Sonderformen mit Hamza bei Vokalfolgen (aa, ai, au und andere) und die vokalisierte Form mit Kasra, Damma und Sukun; o am Wortanfang ist eine Annahme · Backslash trennt Kombinationen · Nicht von Muttersprachlern geprüft",
  "pegs": "Pegon (Sundanesisch): Sundanesisch in arabischer Schrift, kahle Form wie beim Javanischen, Eingabe in lateinischer Schreibung, von rechts nach links. Unterschiede zum Javanischen: p und f ergeben beide ف, es gibt kein dh und th. Konsonanten: b ب, c چ, d د, f ف, g ڮ, h ه, j ج, k ك, l ل, m م, n ن, ng ڠ, ny ۑ, p ف, r ر, s س, t ت, v ۏ, w و, y ي, z ز, kh خ, gh غ, sy ش, q ق, ' ء · Arabische Buchstaben mit ASCII-Ersatz: s_ ث, z_ ذ, h. ح, s. ص, d. ض, t. ط, z. ظ, ` ع · Vokale: nach einem Konsonanten a ا, i ي, u و, é َي, o َو, e und eu ۤ; am Wortanfang a أ, i إ, u او, é اَي, o اَو, e und eu اۤ · Cluster und Wiederholung wie beim Javanischen · Offen: Sonderformen mit Hamza bei Vokalfolgen, die genaue Schreibung von eu und die vokalisierte Form · Backslash trennt Kombinationen · Nicht von Muttersprachlern geprüft"
});
