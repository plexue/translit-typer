# Rohingya: Fragen und Widersprüche (Entwurf)

Stand: 05.12.2026. Zu `rohingya.md` und `rohingya-zeichenliste.md`. Antworten kommen beim Durchgehen der Tabelle.

## Widersprüche zwischen den Quellen

| Nr. | Widerspruch | Quellen |
|---|---|---|
| F1 | Entstehung der Schrift: 1980er Jahre (Omniglot, Wikipedia, Endangered Alphabets) gegen etwa 1960 (find.bible, nur Suchausschnitt gelesen). Befund 05.12.2026 (r12a): Um 1960 sahen Gelehrte den Bedarf, in den 1980ern entstand Hanifi. Kein Widerspruch. | Omniglot, Wikipedia en, Endangered Alphabets, find.bible, r12a |
| F2 | Zeichenzahl: Wikipedia (Hanifi) nennt 28 Konsonanten und 10 Vokalzeichen, Wikipedia (Rohingya language) 29 Konsonanten und 7 Vokale. Die Unicode-Tafel 18.0 zeigt 28 Buchstaben plus VA (U+10D1C, nicht mehr in Gebrauch) und fünf Vokale. Vorläufig gilt die Unicode-Tafel. r12a nennt sechs Vokalbuchstaben (mit A) plus zwei Halbvokale und 26 Grundkonsonanten. Erledigt am 05.12.2026, siehe R21: Die Unicode-Zählung gilt; die Abweichungen sind Zählunterschiede (A und Halbvokale, Zeichen und Töne). | Wikipedia en, Unicode-Tafel, r12a |
| F3 | Name des zweiten Tonzeichens: Unicode TAHALA, Wikipedia Tela. Vorläufig der Unicode-Name (auch Polytranslator nennt Tahala). Erledigt am 05.12.2026, Variante A, siehe R22: Unicode-Name zuerst, Wikipedia-Name in Klammern. | Unicode-Tafel, Wikipedia en, Polytranslator |

## Offene Fragen

- F4 (erledigt am 05.12.2026, Variante A, siehe R8): Der Buchstabe WA (U+10D16) hat bei Wikipedia die Entsprechung v (/ʋ/, /v/). In Rohingyalish steht v laut Wikipedia nur in Lehnwörtern, und /w/ ist ein Laut des Systems. Welche Entsprechung gilt für die Eingabe: v, w oder beide? Entscheidung: beide, `w` als Hauptform. Bestätigt durch r12a: Der normale Buchstabe für w und v ist WA; VA ist nicht offiziell aufgenommen.
- F5 (erledigt am 05.12.2026, Variante A, siehe R9): Der Buchstabe O (U+10D21) steht bei Wikipedia für /o/. Die Rohingyalish-Beschreibung unterscheidet o (/ɔ/) und ou (/o/). Wie soll die Eingabe lauten (o oder ou)? Entscheidung: `o` = O, `ou` = O plus KINNA WA, `oi` = O plus KINNA YA. `ou` geändert durch R16.
- F6 (erledigt am 05.12.2026, Variante A, siehe R30): Arabisch: Omniglot führt ڠ unter den Zeichen, die nur in Lehnwörtern stehen. Wikipedia nutzt ڠ für NGA. Welche Aussage gilt? Entscheidung: ڠ ist ein heimischer Buchstabe; `ng` ergibt ڠ, Rückweg ڠ ergibt `ng`.
- F7 (erledigt am 05.12.2026, Variante A, siehe R31): Arabisch: Die Zeichen ࢪ, ࢫ, ࢬ, غ und ڤ haben in der Hanifi-Spalte der Wikipedia keine Entsprechung. Die Rohingyalish-Zuordnung ist offen. Entscheidung: ڤ entspricht VA, غ entspricht GA, ࢪ entspricht RA, ࢫ entspricht KINNA WA, ࢬ entspricht KINNA YA. Eingaben: R19 (ڤ), R32 (ࢪ ࢫ ࢬ), R33 (غ).
- F8 (erledigt am 05.12.2026, Variante B, siehe R19): VA (U+10D1C): als eigene Eingabe oder als Variante (R3)? Befund: r12a und Polytranslator nennen VA nicht offiziell aufgenommen und nicht für modernes Rohingya. Entscheidung: VA wird aufgenommen; `v'` ergibt VA, Rückweg VA ergibt `v'`; `v` und `w` ergeben weiter WA. Arabisch offen (F7).
- F9 (erledigt am 05.12.2026, Variante A, siehe R18): Tassi (U+10D27, Verdopplung): Entspricht ihm die doppelte Schreibung des Konsonanten in Rohingyalish (kk, tt) und im Arabischen die Schadda? Befund Hanifi: Tassi steht direkt nach dem Konsonanten und vor dem Vokal (r12a, Polytranslator); mit Tonzeichen steht Tassi zuerst (r12a); in den Beispielen entspricht gg in beggun der Folge GA plus Tassi. Für Arabisch nicht belegt. Entscheidung: Ein verdoppelter Konsonantenbuchstabe ergibt Konsonant plus Tassi; Rückweg: Tassi ergibt den verdoppelten Buchstaben. Reihenfolge Konsonant, Tassi, Vokal, Tonzeichen (R13).
- F10 (Hanifi erledigt am 05.12.2026, Variante A, siehe R20): Ziffern: Eingabe 0 bis 9. Befund Hanifi: Die Ziffern laufen von links nach rechts (r12a, Polytranslator). Die Ziffern im Rohingya-Arabisch sind nicht belegt. Entscheidung Hanifi: ASCII `0` bis `9` ergeben 𐴰 bis 𐴹, Rückweg umgekehrt. Arabisch offen.
- F11: Schriftart für die arabischen Zusatzzeichen (ࢪ, ࢫ, ࢬ und die Vokal- und Tonzeichen) im Browser prüfen. Noto Sans Arabic deckt sie möglicherweise nicht ab (TODO.md, Punkt zur Zeichenabdeckung). Hanifi: Noto Sans Hanifi Rohingya; r12a nennt auch Rohingya Noories One und rechnet damit, dass die Tonzeichen nach dem Konsonanten einzutippen sind, damit sie richtig stehen.
- F12 (erledigt am 05.12.2026, Variante A, siehe R15): Wie wird die Zeichenfolge Konsonant plus Vokalträger A dargestellt, und wann steht der Träger? Befund Hanifi (r12a): Ein Vokal am Wortanfang steht immer nach dem Träger A; ebenso folgen in einer Vokalfolge im Wort die nicht-ersten Vokale auf den Träger. Offen: Regel für die Eingabe (z. B. `a` am Wortanfang) und für Arabisch. Entscheidung: Der Träger wird automatisch ergänzt (Wortanfang und vor nicht-ersten Vokalen); Arabisch ا als Annahme.
- F13 (erledigt am 05.12.2026, Variante A, siehe R17): Das offene ɔ: r12a schreibt es mit einem alleinstehenden A ohne folgenden Vokalbuchstaben. Polytranslator ordnet ɔ dem Vokalzeichen A zu. In den Beispieltexten (Wikipedia, r12a) steht Rohingyalish `o` in `hók` für O. Welche Zuordnung gilt für Latein `o` in einem Wort mit offenem ɔ? Entscheidung: Die Eingabe erzeugt nie ein nacktes 𐴀; Latein `o` ergibt 𐴡. Rückweg: 𐴀 ohne folgendes Vokalzeichen ergibt `o`.
- F14 (erledigt am 05.12.2026, Variante A, siehe R14): Tonzeichen für ein einzelnes `á`. Wikipedia-Tabelle: Harbai (U+10D24); r12a und IOM-Wörterbuch schreiben oft Tela (U+10D25). Entscheidung: Harbai.
- F15: Hanifi: Verhalten von `y'`, `w'` und `r'` (R32, Arabisch entschieden). Offen, ob der Apostroph in Hanifi entfällt und YA, WA und RA entstehen (wie `h'` in R24), ob KINNA YA und KINNA WA entstehen oder ob die Eingabe unverändert bleibt.
- F16: Hanifi: Verhalten von `t'`, `d'`, `s'`, `z'`, `z''`, `g'`, `a'` und `k'` (R33, R36, Arabisch entschieden). Offen, ob der Apostroph in Hanifi entfällt und TA, DA, SA, ZA, GA, der Träger A und KA entstehen oder ob die Eingabe unverändert bleibt. `a'` ist ein Sonderfall, weil der Träger A nach R15 automatisch steht.

## Noch zu lesen

- Omniglot-Tabellen (Excel und PDF von Wolfram Siegel) für Arabisch und Latein (PDF-Abruf fehlgeschlagen).
- Wikipedia de: Rohingya (Abruf fehlgeschlagen).
- languages.fandom.com und eurphon.info: kein Treffer, Links einfügen, wenn vorhanden.
- writingsystems.info (Abruf fehlgeschlagen).
- Regeln des Konverters in `abahziz0/rohingya-tools` (Ordner `converter/`, Abruf fehlgeschlagen).
