/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 2: arabische Schriften) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. Entwürfe: docs/entscheidungen-1.8.0/beispiele.md */
Object.assign(EXAMPLES, {
  xej: ["Zhongguo, Huizu, Xiao'erjing", "Lanzhou, Linxia, Xi'an, Yinchuan, Xining, Wuzhong, Guyuan", "ba pa ma fa da ta na la ga ka ha ji qi xi zhi chi shi ri zi ci si"],
  ugar: ["uyghur tili", "Ürümchi, Qeshqer, Turpan, Xoten, Aqsu, Ghulja, Qumul", "a b p t j ch x d r z zh s sh gh f q k g ng l m n h o u ö ü w é e i y"],
  kkar: ["qazaq tili", "Ile, Altay, Tarbaghatay, Qaramay, Kuytun", "a ae b v g gh d e zh z iy k q l m n ng o oe p r s t w u ue f x h H ch sh y i iyw iya"],
  shi: ["tashlHit", "Agadir, Tiznit, Tarudant, Tafrawt, Warzazat", "a i u b t j H x d r z Z s sh S D T gh ` f q k g l m n h w y"]
});
Object.assign(NOTES, {
  xej: "Eingabe in Pinyin. Das Programm zerlegt jedes Wort selbst in Silben; ' oder - trennt von Hand (xi'an). Zwischen den Silben steht ein ZWNJ. v und ü gelten gleich, Tonzahlen (ma3) und Tonzeichen (mǎ) entfallen. Arabische Wörter stehen in [eckigen Klammern] oder mit @ vor einem Wort (Eingabe wie bei Arabisch). Der Schalter „Schreibung von q und j“ wählt Moschee-System oder Linxia. Silben ohne Eintrag in der Tabelle (ei, eng, den, kei) und das r-Suffix fehlen; solche Stücke bleiben lateinisch. Nicht von Muttersprachlern geprüft.",
  ugar: "Eingabe in der uigurischen Lateinschrift (ULY): ch gh ng sh zh und q x j y h w; die Vokale a e é i o ö u ü schreibst du immer aus. ASCII-Ersatz: ee für é, oe für ö, ue für ü. Das Hamza ئ steht automatisch am Wortanfang und nach einem Vokal; \\ davor unterdrückt es. ' oder \\ trennt Buchstaben (n'g statt ڭ), ' wird sonst weggelassen. Nicht von Muttersprachlern geprüft.",
  kkar: "ASCII-Eingabe mit Digraphen (gh ng zh ch sh), H = ح, x = خ, h = ھ; zusätzlich werden ä ö ü ğ ñ ş ç akzeptiert. Die Wortmarke ٴ für weiche Wörter setzt das Programm selbst, wenn nur vordere Vokale (ae oe ue i) vorkommen und weder a o u y noch q gh noch e k g; \\ am Wortanfang unterdrückt sie, ~ erzwingt sie. \\ trennt auch Digraphe (n\\g), ' wird weggelassen. Х schreiben die Quellen teils mit ح, teils mit خ. ц (ts), ё (iyo) und э (e) sind abgeleitet, nicht belegt. Nicht von Muttersprachlern geprüft.",
  shi: "Backtick ` ergibt ع, \\ trennt. g ergibt ݣ, Z und ẓ ergeben ڞ, Z~ das gewöhnliche ظ. Die Großbuchstaben S T D H sind emphatisch (ص ط ض ح), auch am Wortanfang: Namen klein schreiben; ebenso ṣ ṭ ḍ ḥ. Angenommen werden ɣ γ (غ), ɛ ε (ع), c š (ش), ž (ژ), ṛ (ر). a steht nur am Wortanfang und -ende (ا), i und u sind Buchstaben (ي و), am Anfang mit ا; aa ergibt immer ا. ' wird weggelassen. Nicht von Muttersprachlern geprüft."
});
