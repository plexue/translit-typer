# Batak (Surat Batak)

Datum: 2026-12-21. Issue: #716. Meilenstein: offen. Schema-Ids: `bbc` (Bestand, mit Variantenschalter nach E15; Schlüssel der Varianten nach E16). Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-21): "URS Batak: Lege die benötigten Dateien an. Wir müssen wohl mehrere Varianten anbieten (siehe Wikipedia)".

## Ist-Stand

- Batak (Toba, `bbc`) ist seit 1.8.0 im Bestand (`src/22a-batak.js`, Block U+1BC0 bis U+1BFF). Eine URS dazu fehlte auf `main` (Stand 2026-12-21).
- Weitere Varianten (Karo, Simalungun, Angkola-Mandailing, Pakpak-Dairi) fehlen im Schema.
- Batak ist eine Abugida, Schreibrichtung links nach rechts, inhärentes a.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Zuschnitt | Ein Ordner `batak`, eine Zeichenliste, ein Abschnitt je Variante | bestätigt (Nutzer, Option A) | 2026-12-21 |
| E2 | Varianten | Toba (Standard), Karo, Simalungun, Angkola-Mandailing, Pakpak-Dairi | Entwurf (nach de.wikipedia.org, Batak (Schrift)) | 2026-12-21 |
| E3 | Quelle der Zuordnung | de.wikipedia.org (Batak (Schrift)); Abgleich erfolgt mit N3320r (vollständig gelesen), r12a, Hamburger Studie und Kozok-Kurs Lektion 8 bis 13 (je Ausschnitt); Belege stehen je Eintrag | bestätigt (Nutzer, Option A, 2026-12-25) | 2026-12-21 |
| E4 | ca in Toba | `ca` ergibt ᯚ᯦ (Kongress 2022 nach r12a) | bestätigt (Nutzer, Option A) | 2026-12-21 |
| E5 | ha und ka in Toba | `ha` ergibt ᯄ, `ka` ergibt ᯄ᯦ (Kongress 2022 nach r12a); ᯂ wird nicht erzeugt | bestätigt (Nutzer, Option B) | 2026-12-21 |
| E6 | Pangolat und Endzeichen | Regeltyp 14 (Silbenbildung), `docs/urs-allgemein/hilfe-und-schema.md` HS-W17 | bestätigt (Nutzer, Option A) | 2026-12-21 |
| E7 | ba in Karo, Pakpak-Dairi, Simalungun | ba ohne Tompi: Karo ᯆ, Pakpak-Dairi und Simalungun ᯅ wie Toba; Beispiel batak: Karo ᯆᯗᯂ᯳, Pakpak ᯅᯗᯂ᯲, Simalungun ᯅᯖᯃ᯳ (id.wikipedia, Unicode N3320r) | bestätigt (Nutzer, Option A) | 2026-12-21 |
| E8 | ĕ in Pakpak-Dairi | `ĕ` ergibt ᯨ (U+1BE8); die gleichwertige Form ᯧ (U+1BE7) ist über `ĕĕ` erreichbar | bestätigt (Nutzer, Option A mit Alternative; Eingabe Option B) | 2026-12-22 |
| E9 | i in Simalungun | `i` ergibt ᯫ (U+1BEB); ᯪ wird für Simalungun nicht erzeugt | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E10 | sa in Karo und Pakpak-Dairi | `sa` ergibt ᯘ (U+1BD8); ᯙ (U+1BD9) gilt nur für Simalungun; die Angabe ᯙ in der r12a-Liste "Basic consonants" ist als Fehler der Quelle vermerkt | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E11 | ga in Simalungun | `ga` ergibt ᯏ (U+1BCF); ᯎ wird für Simalungun nicht erzeugt; das Wort *tiga* mit ᯎ in aksara-batak.com (Lektion 8) ist als Abweichung der Quelle vermerkt | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E12 | k am Silbenende in Toba (F1k) | k am Silbenende ergibt ᯂ (U+1BC2) vor dem Pangolat, Beispiel batak ᯅᯖᯂ᯲; ᯄ᯦ (E5) nur am Silbenanfang | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E13 | Name "neunzehn Buchstaben" (F1c) | Hinweis zum Namen, siehe Hinweise | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E14 | Endungs-h in Toba (F1m) | ᯱ (U+1BF1) wird für Toba nicht erzeugt; h am Silbenende ergibt ᯄ mit Pangolat, Beispiel kah: ᯄ᯦ᯄ᯲ (Annahme) | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E15 | Variantenwahl bei der Eingabe (F2) | Ein Schema `bbc` mit Variantenschalter (`variantTitle`, `variants`; erster Eintrag Toba ist der Standard), Mechanismus wie `xej` (`src/47l-variants.js`); Beispiel batak: Toba ᯅᯖᯂ᯲, Karo ᯆᯗᯂ᯳, Simalungun ᯅᯖᯃ᯳, Pakpak-Dairi ᯅᯗᯂ᯲ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E16 | Schlüssel und Bezeichnungen der Varianten (F3) | `variantTitle` "Batak-Sprache"; Schlüssel und Bezeichnungen in dieser Reihenfolge: `toba` "Toba (Standard)", `karo` "Karo", `simalungun` "Simalungun", `angkola-mandailing` "Angkola-Mandailing", `pakpak-dairi` "Pakpak-Dairi"; die Zeichenlistenabschnitte tragen die Namen ohne den Zusatz "(Standard)" | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E17 | Schriftart (F4) | Noto Sans Batak für alle Varianten; sie unterstützt 64 Zeichen des Blocks U+1BC0 bis U+1BFF (Noto-Dokumentation); die Darstellung der Karo-, Simalungun- und Pakpak-Zeichen ist nicht geprüft; Einbindung im Repo: nicht gelesen (Label darstellung) | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E18 | Karo i als ᯫ | ᯫ (U+1BEB) wird für Karo nicht erzeugt; `ki` ergibt ᯂᯪ, ᯫ bleibt als gleichwertige Form dokumentiert (r12a, Unicode Nameslist) | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E19 | Karo o als ᯨ | ᯨ (U+1BE8) wird für Karo nicht erzeugt; `ko` ergibt ᯂᯭ, ᯨ bleibt als gleichwertige Form dokumentiert (r12a; Unicode-Name "Pakpak E") | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E20 | a und ha in Karo | `a` und `ha` ergeben ᯀ (U+1BC0); ᯄ wird für Karo nicht erzeugt (Unicode: a oder ha für Karo und Pakpak); Beispiel hu: ᯀᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E21 | ka in Karo | `ka` ergibt ᯂ (U+1BC2); `qa` wird für Karo nicht belegt (Unicode: ka für Karo und Pakpak); Beispiel ku: ᯂᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E22 | ta in Karo | `ta` ergibt ᯗ (U+1BD7); ᯖ (U+1BD6) wird für Karo nicht erzeugt (de.wikipedia); Beispiel tu: ᯗᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E23 | ca in Karo | `ca` ergibt ᯠ (U+1BE0); ᯡ (U+1BE1) wird für Karo nicht erzeugt und bleibt als gleichwertige Form dokumentiert (Unicode Nameslist); nya ist in Karo nicht belegt; Beispiel cu: ᯠᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E24 | nda in Karo | `nda` ergibt ᯢ (U+1BE2); der Trenner `\` erzwingt die Folge n, d, a, Beispiel n\da: ᯉ᯳ᯑ (Annahme); Beispiel ndu: ᯢᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E25 | mba in Karo | `mba` ergibt ᯣ (U+1BE3); der Trenner `\` erzwingt die Folge m, b, a, Beispiel m\ba: ᯔ᯳ᯆ (Annahme); Beispiel mbu: ᯣᯬ | bestätigt (Nutzer, Option A) | 2026-12-22 |
| E26 | ĕ in Karo | `ĕ` ergibt ᯧ (U+1BE7); eine zweite Eingabe für ᯨ gibt es in Karo nicht (E19); Beispiel kĕ: ᯂᯧ | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E27 | o in Karo | `o` ergibt nach Konsonant ᯭ (U+1BED); Beispiele ko: ᯂᯭ, to: ᯗᯭ; Anlautvokale in Karo siehe E48 | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E28 | u in Karo | `u` ergibt nach Konsonant ᯬ (U+1BEC); ᯮ (U+1BEE) wird für Karo nicht erzeugt; Beispiel bu: ᯆᯬ; Anlautvokale in Karo siehe E48 | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E29 | Panongonan in Karo | ᯳ (U+1BF3) entsteht nur hinter einem Konsonanten ohne Vokal (Regeltyp 14), ohne eigene Eingabe; Beispiel bak: ᯆᯂ᯳ (Annahme) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E30 | a in Simalungun | `a` ergibt ᯁ (U+1BC1); `ha` ergibt ᯃ (Nr. 2); Anlaut-i siehe E49 | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E31 | ha und ka in Simalungun | `ha` und `ka` ergeben ᯃ (U+1BC3) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E32 | pa in Simalungun | `pa`, `fa` und `va` ergeben ᯈ (U+1BC8); f und v wie in Toba; Beleg: r12a, Kongress 2022 Nr. 4 und 11 (indirekt) | bestätigt (Nutzer, Option A, 2026-12-23; Option B zu O5, 2026-12-25) | 2026-12-23 |
| E33 | wa in Simalungun | `wa` ergibt ᯌ (U+1BCC) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E34 | ra in Simalungun | `ra` ergibt ᯓ (U+1BD3) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E35 | ma in Simalungun | `ma` ergibt ᯕ (U+1BD5) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E36 | sa in Simalungun | `sa` ergibt ᯙ (U+1BD9) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E37 | ya in Simalungun | `ya` ergibt ᯜ (U+1BDC) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E38 | la in Simalungun | `la` ergibt ᯟ (U+1BDF) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E39 | su in Simalungun | `su` ergibt ᯙᯯ (U+1BD9 + U+1BEF); allgemeines u für Simalungun siehe E50 | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E40 | ou in Simalungun | `ou` ergibt ᯭ (U+1BED); Beleg: Unicode N3320r Abschnitt 3 (VOWEL SIGN KARO O wird von den Simalungun für ou verwendet) | bestätigt (Nutzer, Option A; Quelle N3320r Abschnitt 3) | 2026-12-23 |
| E41 | Panongonan in Simalungun | ᯳ (U+1BF3) entsteht nur hinter einem Konsonanten ohne Vokal (Regeltyp 14), ohne eigene Eingabe; Beispiel batak: ᯅᯖᯃ᯳ (id.wikipedia) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E42 | na in Angkola-Mandailing | `na` ergibt ᯊ (U+1BCA) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E43 | sa und ca in Angkola-Mandailing | `sa` ergibt ᯚ (U+1BDA), `ca` ergibt ᯚ᯦ (U+1BDA + U+1BE6) wie in Toba (E4) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E44 | a und ha in Pakpak-Dairi | `a` und `ha` ergeben ᯀ (U+1BC0); ᯄ wird für Pakpak-Dairi nicht erzeugt (Unicode: a oder ha für Karo und Pakpak) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E45 | ka in Pakpak-Dairi | `ka` ergibt ᯂ (U+1BC2); `qa` ist nicht belegt (Unicode: ka für Karo und Pakpak) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E46 | wa in Pakpak-Dairi | `wa` ergibt ᯍ (U+1BCD) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E47 | ta in Pakpak-Dairi | `ta` ergibt ᯗ (U+1BD7); ᯖ (U+1BD6) wird für Pakpak-Dairi nicht erzeugt; Beispiel batak: ᯅᯗᯂ᯲ (id.wikipedia) | bestätigt (Nutzer, Option A) | 2026-12-23 |
| E48 | Anlautvokale o und u in Karo | `o` am Wortanfang ergibt ᯀ plus ᯭ; Beleg: Kozok-Kurs Lektion 13 (Anlaut-o als ᯀ plus Vokalzeichen) und Lektion 12 (ᯭ als Karo-o), kein Karo-Beispiel mit Anlaut-o; `u` am Wortanfang ergibt ᯥ (U+1BE5), den Buchstaben U wie in Toba; Beleg für `u`: Unicode N3320r 7.1 (Karo-Alphabet führt u als eigenen Buchstaben); ᯀ plus ᯬ ist laut Lektion 13 eine gleichwertige Schreibung und wird nicht erzeugt | `o`: bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L12, L13, 2026-12-25); `u`: bestätigt (Nutzer, Option A; Quelle N3320r 7.1, 2026-12-25) | 2026-12-23; 2026-12-25 |
| E49 | Anlaut-i in Simalungun | `i` am Wortanfang ergibt ᯤ (U+1BE4), den Buchstaben I wie in Toba; Beleg: Unicode N3320r 7.3 (Simalungun-Alphabet führt i als eigenen Buchstaben); ersetzt die frühere Annahme ᯁᯫ | bestätigt (Nutzer, Option A; Quelle N3320r 7.3) | 2026-12-23 |
| E50 | u in Simalungun | `u` hinter Konsonant außer sa ergibt ᯮ (U+1BEE); Beleg: Kozok-Kurs Lektion 10, boru ᯅᯬᯓᯮ; bei sa gilt E39; Anlaut-u siehe E53 | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L10, 2026-12-25) | 2026-12-23; 2026-12-25 |
| E51 | ng am Silbenende | `ng` am Silbenende ergibt in allen Varianten ᯰ (U+1BF0); Beleg: r12a (auslautendes -ŋ in allen Sprachen), Hamburger Studie, Simalungun-Beispiel sirang | bestätigt (Nutzer, Option A, 2026-12-23; Belege 2026-12-25) | 2026-12-23 |
| E52 | h am Silbenende | `h` am Silbenende ergibt in Karo, Simalungun und Pakpak-Dairi ᯱ (U+1BF1); Beleg: r12a, Hamburger Studie, Kozok-Kurs Lektion 7 (Pakpak, E57); in Toba (E14) und Angkola-Mandailing wird ᯱ nicht erzeugt; in Angkola-Mandailing ergibt h am Silbenende ᯄ mit Pangolat wie in Toba (Annahme; Beleg r12a und Kozok-Kurs Lektion 7: Endungs-h kommt in Toba und Mandailing nicht vor); ersetzt die Fassung vom 2026-12-23 | bestätigt (Nutzer, Option A, 2026-12-25); Angkola-Mandailing: bestätigt (Nutzer, Option B, 2026-12-25); Pakpak-Dairi: geändert auf ᯱ (Nutzer, Option A, 2026-12-26; ersetzt ᯀ mit Pangolat vom selben Tag) | 2026-12-23; 2026-12-25; 2026-12-26 |
| E53 | Anlaut-u in Simalungun | `u` am Wortanfang ergibt ᯥ (U+1BE5), den Buchstaben U wie in Toba; Beleg: Unicode N3320r 7.3 (Simalungun-Alphabet führt u als eigenen Buchstaben) | bestätigt (Nutzer, Option A; Quelle N3320r 7.3) | 2026-12-23 |
| E54 | o in Simalungun | `o` hinter Konsonant ergibt ᯬ (U+1BEC) wie in Toba; `ou` bleibt ᯭ (E40); Beleg: Kozok-Kurs Lektion 10, boru ᯅᯬᯓᯮ; Anlaut-o siehe E55 | bestätigt (Nutzer, Option A; Quelle Kozok-Kurs L10, 2026-12-25) | 2026-12-25 |
| E55 | Anlaut-o in Simalungun | `o` am Wortanfang ergibt ᯀ (U+1BC0) plus ᯬ (U+1BEC); Beleg: Kozok-Kurs Lektion 13 (Anlaut-o als ᯀ plus Vokalzeichen), für Simalungun nicht belegt; Träger und Vokalzeichen Annahme | bestätigt (Nutzer, Option B, 2026-12-26) | 2026-12-26 |
| E56 | Anlaut-i in Karo | `i` am Wortanfang ergibt ᯤ (U+1BE4), den Buchstaben I wie in Toba; Beleg: Unicode N3320r 7.1 (Karo-Alphabet führt i als eigenen Buchstaben); ᯀ plus ᯪ ist laut Kozok-Kurs Lektion 13 eine optionale Schreibung und wird nicht erzeugt | bestätigt (Nutzer, Option A; Quelle N3320r 7.1) | 2026-12-26 |
| E57 | h am Silbenende in Pakpak-Dairi | `h` am Silbenende ergibt ᯱ (U+1BF1); Beleg: Kozok-Kurs Lektion 7 (ᯱ nur in Simalungun, Pakpak und Karo; Beispiel *podah* in Pakpak: ᯇᯨᯑᯱ); r12a nennt ᯱ für Pakpak nicht; ersetzt die Fassung ᯀ mit Pangolat vom selben Tag | bestätigt (Nutzer, Option A) | 2026-12-26 |
| E58 | k in Angkola-Mandailing | `ka` ergibt am Silbenanfang ᯄ᯦ (U+1BC4 + U+1BE6) wie in Toba (E5); k am Silbenende ergibt ᯄ (U+1BC4) mit Pangolat; ᯂ wird für Angkola-Mandailing nicht erzeugt (anders als Toba, E12); Beleg: r12a (Mandailing: ᯄ für k nur am Silbenende, ᯄ᯦ am Silbenanfang) | bestätigt (Nutzer, Option A) | 2026-12-26 |
| E59 | Anlautvokale in Pakpak-Dairi, Angkola-Mandailing und Simalungun a | `a` am Wortanfang ergibt in Pakpak-Dairi und Angkola-Mandailing ᯀ (U+1BC0), `i` ergibt ᯤ (U+1BE4), `u` ergibt ᯥ (U+1BE5) wie in Toba; Simalungun `a` ergibt ᯁ (U+1BC1, E30); ᯀ plus Vokalzeichen ist laut r12a und Kozok-Kurs Lektion 13 gleichwertig und wird nicht erzeugt; Beleg: r12a (ᯤ und ᯥ für alle Sprachen), Unicode N3320r 7.5 (Mandailing-Alphabet führt i und u); das Pakpak-Alphabet in N3320r ist nicht gelesen | Annahme (Nutzer, Option A, 2026-12-26) | 2026-12-26 |

## Hinweise

- Pangolat und Panongonan entfernen den inhärenten Vokal. Bei geschlossenen Silben stehen Vokalzeichen und Pangolat am Silbenende (en.wikipedia.org).
- Das Zeichen Tompi (U+1BE6) unterscheidet in Angkola-Mandailing ka von ha und ca von sa (en.wikipedia.org).
- Tompi (U+1BE6) steht nach Unicode N3320r und der Hamburger Studie nur in Angkola-Mandailing (ha zu ka, sa zu ca); die de.wikipedia-Tabelle nennt es zusätzlich auf ba in Karo, Pakpak-Dairi und Simalungun (verworfen, F1g).
- Der Name Surat na Sampulu Sia nennt "neunzehn Buchstaben" (de.wikipedia.org, en.wikipedia.org). Die Grundzeichentabelle bei en.wikipedia.org hat 23 Spalten, id.wikipedia.org nennt 19 Grundzeichen für alle Varianten. Toba hat nach E4 und E5 zusätzlich ka und ca, also 21 (Annahme).
- r12a nennt ᯃ für k in Simalungun nur am Silbenende; E31 gilt unverändert für Silbenanfang und Silbenende (O12, bestätigt, Nutzer, Option A, 2026-12-26).
- In Angkola-Mandailing ergeben k und h am Silbenende beide ᯄ mit Pangolat (E52, E58); die Rückumschrift ist nicht eindeutig.

## Regeln

### Regeltyp 14 (Silbenbildung)

- Virama: ᯲ (Pangolat) in Toba, Angkola-Mandailing und Pakpak-Dairi, ᯳ (Panongonan) in Karo und Simalungun; es steht hinter einem Konsonanten ohne Vokal (Entwurf, aus dem Code `src/22-nusantara.js`).
- Endzeichen: ng ergibt ᯰ nur am Silbenende (alle Varianten, E51); vor einem Vokal gilt der Buchstabe ᯝ (nga). h am Silbenende ergibt in Toba und Angkola-Mandailing ᯄ mit Pangolat (E14, E52, Annahme); k am Silbenende ergibt in Toba ᯂ mit Pangolat (E12) und in Angkola-Mandailing ᯄ mit Pangolat (E58); ᯱ wird in Karo, Simalungun und Pakpak-Dairi erzeugt (E52, E57), in Toba und Angkola-Mandailing nicht (Entwurf; Toba nach `bbc`).
- Anlautvokale: a, i, u ergeben ᯀ, ᯤ, ᯥ (Toba; Entwurf); Karo o: Träger ᯀ plus ᯭ (E48), Karo u: ᯥ (E48), Karo i: ᯤ (E56); Simalungun i: ᯤ (E49), u: ᯥ (E53), o: Träger ᯀ plus ᯬ (E55); Pakpak-Dairi und Angkola-Mandailing: a ᯀ, i ᯤ, u ᯥ wie Toba (E59); Simalungun a: ᯁ (E30, E59).
- Trenner: `\` trennt Silben (Entwurf).

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| https://de.wikipedia.org/wiki/Batak_(Schrift) | vollständig |
| https://www.unicode.org/Public/UCD/latest/charts/nameslist/1bc0/ | vollständig |
| https://r12a.github.io/scripts/batk/btk.html | Ausschnitt |
| https://en.wikipedia.org/wiki/Batak_script | Ausschnitt (Glyphzellen der Tabellen leer) |
| https://de.wikipedia.org/wiki/Unicodeblock_Batak | Ausschnitt |
| https://id.wikipedia.org/wiki/Surat_Batak | Ausschnitt (Schriftbeispiele je Variante) |
| https://www.unicode.org/L2/L2008/08011r-n3320r-batak.pdf (Everson/Kozok N3320R) | vollständig (ohne Glyphabbildungen; Stand 2026-12-25) |
| https://www.csmc.uni-hamburg.de/publications/mc/files/articles/mc14-2-1.pdf | Ausschnitt |
| https://aksara-batak.com/lessons/?lang=en | Ausschnitt |
| https://aksara-batak.com/lessons/lesson-8/?lang=en | Ausschnitt (Diakritik i, Beispielwörter) |
| https://aksara-batak.com/lessons/lesson-9/?lang=en bis lesson-13/?lang=en (Kozok-Kurs) | Ausschnitt mit Auslassungen, Übungen nicht erfasst (2026-12-25); L10 Karo-u, L12 Karo-o, L13 Anlautvokale |
| https://aksara-batak.com/lessons/lesson-5/?lang=en bis lesson-7/?lang=en (Kozok-Kurs) | Ausschnitt (2026-12-26); L5 ha und ka je Gruppe, L7 Endungs-h |
| https://lontar.eu/en/notes/constructing-fonts-for-batak/index.html | Ausschnitt (Zeichentabelle je Variante) |
| https://www.omniglot.com/writing/batak.htm | Ausschnitt |
| https://notofonts.github.io/noto-docs/specimen/NotoSansBatak/ | Ausschnitt (Suchausschnitt) |
| `src/22a-batak.js` | vollständig |
| `src/22-nusantara.js` | vollständig |
| `src/47l-variants.js`, `src/35m-xiaoerjing.js` | Ausschnitt (Codesuche) |
| Kozok-Kurs, übrige Lektionen (außer 5 bis 13) | nicht gelesen |

## Offene Punkte

Siehe `batak-fragen.md`.
