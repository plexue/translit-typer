# Pahawh Hmong

Datum: 2026-12-19. Issue: #638. Meilenstein: keiner. Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-19): "Urs pahawh Hmong erstellen" und "Erstelle den Ordner und die drei Dateien". Hervorgegangen aus #615.

## Ist-Stand

- Pahawh Hmong fehlt im Bestand. Titelsuche am 2026-12-19 ohne Treffer (nur #615 nennt die Schrift als fehlend); auf `main` gibt es keinen Ordner `docs/urs/pahawh-hmong/` (Stand `15a0efb4`). `src/` ist nicht gelesen.
- Unicode-Block "Pahawh Hmong" (U+16B00 bis U+16B8F), seit Unicode 7.0 (Juni 2014). ISO 15924: Hmng. Schreibrichtung links nach rechts (en.wikipedia.org: Pahawh Hmong).
- Erfunden 1959 von Shong Lue Yang fuer Hmong Daw und Hmong Njua. Es gibt vier Stufen; Stufe 2 (1965) und Stufe 3 (1970) sind in Gebrauch, Stufe 4 (1971) dient als Kurzschrift, Stufe 1 gilt als heilige Quellschrift (en.wikipedia.org).
- Eine Silbe besteht aus Reim, Ton und Anlaut; die Schreibreihenfolge ist Reim vor Anlaut. Der Anlaut `k` und der Reim `au` auf mittlerem Ton werden nicht geschrieben; ein Nullanlaut hat ein eigenes Zeichen (en.wikipedia.org; omniglot.com).
- 20 Anlautbuchstaben ergeben mit Punkt oder Haken 60 Anlaute; 28 Reimbuchstaben (U+16B00 bis U+16B1B) stehen fuer 14 Reime (N4175; Wikipedia en nennt 26 und 13, das passt nicht zu seinen eigenen Tabellen); Toene stehen als Diakritika U+16B30 bis U+16B36 (en.wikipedia.org).
- Eigene Ziffern 0 bis 9 (U+16B50 bis U+16B59; die Null der Stufe 3 ist U+16B5A, N4175), Satzzeichen, Rechenzeichen, Logographen und Clanzeichen (en.wikipedia.org).
- Schriftart laut en.wikipedia.org: Noto Sans Pahawh Hmong; nicht geprueft.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `pahawh-hmong` (Name der Schrift, wie `ahom` und `miao-pollard`; AU-O2 nennt sonst die Sprache) | Annahme | 2026-12-19 |
| E2 | Aufbau | Drei Dateien: `pahawh-hmong.md`, `pahawh-hmong-zeichenliste.md`, `pahawh-hmong-fragen.md` (AU-G1) | Annahme | 2026-12-19 |
| E3 | Spalten der Zeichenliste | Neun Spalten nach ZL-Z10 | Annahme | 2026-12-19 |
| E4 | Aufnahme der Schrift | Pahawh Hmong wird als neue Schrift aufgenommen (Nutzerauftrag, #638) | Annahme | 2026-12-19 |
| E5 | Zeichenliste | Entwurf: 20 Anlautbuchstaben und 28 Reimbuchstaben (Stufe 3, Standard), dazu die abweichenden Zeilen der Stufe 2. Diakritika, Ziffern und Zeichen folgen. | Entwurf | 2026-12-19 |
| E6 | Standard der Stufen (F1) | Standard (erster Abschnitt der Zeichenliste) ist Stufe 3 (Third Stage Reduced Version). Belege: Die Unicode-Namen folgen Stufe 3 (Unicode-Chart U16B00, Version 17.0), Wikipedia en nennt Stufe 3 pragmatischer; pahawh.com bewirbt Stufe 3 als Standard. Zahlen zur Verbreitung fehlen. | bestaetigt (Nutzer: Option A) | 2026-12-19 |
| E7 | Variante Stufe 2 (F1) | Stufe 2 (Second Stage Reduced Version) ist eine Variante (ZL-B9, HS-W10): eigener Abschnitt der Zeichenliste mit den abweichenden Zeilen. Zu Stufe 1 und 4 siehe E16. | bestaetigt (Nutzer: Variante direkt anlegen) | 2026-12-19 |
| E8 | Eingabe (F2) | RPA (Romanized Popular Alphabet) in Lesereihenfolge: Anlaut, Reim, Tonbuchstabe am Ende. Das Schema stellt auf die Pahawh-Reihenfolge (Reim vor Anlaut) um und setzt stummes `k` und stummes `au` nach den Regeln der Quellen (Regeltyp: F4). Belegte Beispiele stehen in der Zeichenliste. | bestaetigt (Nutzer: Option A); Zuordnung der 60 Anlaute und 28 Reime: Entwurf | 2026-12-19 |
| E9 | IPA-Quelle fuer Reime und Toene (F12) | Hauptquelle ist Garellek und Esposito 2023 (JIPA 53(1), Tabelle 2 und Abschnitt 1.2): Toene als Chao-Werte -b 45, mittel 33, -s 22, -j 52, -v 24, -m 21 (knarrend), -g 42 (behaucht), -d 214; Vokale /i e a ɔ u ɨ ẽ õ/ und Diphthonge /ai au aɨ ia ua/. Der Reim `aa` ist in der Quelle nicht belegt (Wikipedia en, Annahme). Wikipedia en gilt nur fuer die Lesung der Zeichen (Reimtabellen), die Anlaute und den Reim `aa`. | bestaetigt (Nutzer: Hauptquelle, 2026-12-19); Reim `aa`: Annahme | 2026-12-19 |
| E10 | Vokalanfang (F13) | Ein Wort mit Vokalanfang (in RPA ohne Anlaut) ergibt automatisch das Zeichen 𖬮𖬰 (U+16B2E U+16B30, Anlaut [ʔ]) hinter dem Reim: `ib` ergibt in Stufe 3 𖬂𖬮𖬰. Ein ausdruecklich getipptes `k` ergibt den bloßen Reim: `kib` ergibt 𖬂. Belege: Zahlwoerter in de.wikipedia (Stufe 2, `ib` mit 𖬮𖬰), Wikipedia en (Au = [ʔ]). Die Stufe-3-Ausgabe ist aus den Regeln erzeugt, nicht belegt. | bestaetigt (Nutzer: Variante A) | 2026-12-19 |
| E11 | Anlaute ohne RPA-Schreibung (F13) | Eingaben `ng` fuer 𖬠𖬵 (U+16B20 U+16B35, [ŋ]), `ndl` fuer 𖬭𖬰 und `ndlh` fuer 𖬭𖬵 (U+16B2D mit Dot bzw. Tack, nur Hmong Njua). Fuer 𖬭 (U+16B2D, Nullanlaut) gibt es keine Eingabe. Die Eingaben sind Vorschlaege ohne Beleg; zum Bezug zu Hmong Njua siehe E15. | bestaetigt (Nutzer: Variante A); Eingaben: Annahme | 2026-12-19 |
| E12 | `d` und `dl` (F13) | `dl` und `dlh` ergeben dasselbe Zeichen wie `d` und `dh`: 𖬞𖬰 (U+16B1E U+16B30) und 𖬞𖬵 (U+16B1E U+16B35). Beleg: Wikipedia en (die Zeichen stehen fuer Daw `d`, `dh` und fuer Njua `dl`, `dlh`). Cwjmem nutzt fuer Njua ein anderes Zeichen; das wird nicht uebernommen. | bestaetigt (Nutzer: Variante A) | 2026-12-19 |
| E13 | Tonbuchstabe `d` (F6) | Der Tonbuchstabe `d` wird unterstuetzt und ergibt das linke Reimzeichen mit Strich (𖬱, U+16B31) statt des Punkts: `tod` ergibt in Stufe 3 𖬒𖬱𖬧𖬵, `tom` ergibt 𖬒𖬰𖬧𖬵. Belege: Wikipedia en (`-d` nimmt die linken Zeichen mit Strich; nicht bei allen Schreibern im Gebrauch), Garellek und Esposito 2023 (`tod`, `tom`). Die Ausgabe ist aus den Regeln erzeugt, nicht in einer Pahawh-Quelle belegt. | bestaetigt (Nutzer: Variante A); Ausgabe: Annahme | 2026-12-19 |
| E14 | Ziffer Null (F5) | Die Eingabe `0` ergibt in beiden Stufen 𖭐 (U+16B50); das Zeichen der Stufe 3 (𖭚, U+16B5A) wird nicht erzeugt. Die Ziffern 1 bis 9 ergeben U+16B51 bis U+16B59, `#` vor einer Ziffer ergibt die westliche Ziffer (ER-Z1). Beleg: Everson N4175, 3.2.1 (zwei Nullformen, nicht vereinbar; Stufe-3-Schreiber nutzen U+16B5A). | bestaetigt (Nutzer: Variante B); Anwendung von ER-Z1: Annahme | 2026-12-19 |
| E15 | Sprache (F3) | Die Zeichenliste folgt Hmong Daw (Garellek und Esposito 2023). Njua-Werte werden nicht gefuehrt; die entschiedenen Eingaben `ndl`, `ndlh`, `dl`, `dlh` (E11, E12) bleiben. Ob der Reim `aa` (nur Njua, Wikipedia en) in der Zeichenliste bleibt, ist offen (F14). | bestaetigt (Nutzer: Variante A) | 2026-12-19 |
| E16 | Stufen 1 und 4 (F1) | Stufe 4 (Endversion, Pahawh Tsa; nicht im regulaeren Gebrauch; ihre Buchstaben sind eine Teilmenge der Stufe 3, die Kodierung kann sie darstellen) wird eine dritte Variante; vorher werden die Quellen zu ihren Regeln gelesen (F15). Stufe 1 (Quellversion, Pahawh Pa) gilt als eigene, verwandte Schrift, ist in Unicode nicht kodiert und wird nicht umgesetzt. Beleg: Everson N4175, 1.1 bis 1.4. | Stufe 4: bestaetigt (Nutzer: Variante B); Stufe 1: Annahme aus der Quelle | 2026-12-19 |
| E17 | Satzzeichen (F5) | In Stufe 2 ergibt `?` das Zeichen 𖬷 (U+16B37, Vos Thom). In Stufe 3 bleibt `?` wie getippt. Alle anderen Satzzeichen (`!`, `,`, `&`, `%` und die uebrigen) bleiben in beiden Stufen wie getippt. Belege: Everson N4175, 3.1.0 bis 3.1.3 (Stufe 3 nutzt das gewoehnliche `?`; Stufe 2 nutzt U+16B37; U+16B39 nur in mathematischen Texten der Stufe 2); Wikipedia en (Punktuation seit 1969, nach lateinischem Vorbild). Zu U+16B38, U+16B3A und U+16B3B fehlt ein Beleg fuer den Gebrauch. | bestaetigt (Nutzer: Variante A) | 2026-12-19 |
| E18 | Logographen und Clanzeichen (F5) | Logographen (U+16B63 bis U+16B77) und Clan-Logographen (U+16B7D bis U+16B8F) werden nur in der Zeichenliste dokumentiert, ohne Eingabe. Wikipedia en nennt 18 Clanzeichen, Unicode nahm 19 auf (UTC #136); die Zahl ist zu klaeren. Quellen: Wikipedia en, Wikipedia (Unicode-Block). | bestaetigt (Nutzer: nur dokumentieren) | 2026-12-19 |

Alle weiteren Fragen (Regeltyp, Zuordnung der Eingaben, Stufe 4, weitere Zeichen) stehen in `pahawh-hmong-fragen.md` und sind nicht entschieden.

## Hinweise

- Der Kontextmechanismus (Reihenfolge, stummes `k`, stummes `au`) passt in keinen der Regeltypen 1 bis 11 aus `docs/urs-allgemein/hilfe-und-schema.md`. Ein neuer Regeltyp braucht erst eine Entscheidung dort, dann Code (HS-W6). Die Nummer ist offen, weil Branches `docs-regeltyp-*` bestehen (nicht gelesen).
- Widerspruch `ku` oder `ke` bei U+16B07 in Stufe 2: Die Unicode-Annotation nennt in allen Versionen von 2009 bis 18.0 `ke`; Wikipedia en und der Omniglot-Chart (nach der Spaltenstruktur) nennen `ku`. Die Zeichenliste fuehrt `ku` als Entwurf (F9).
- Widerspruch beim Reim `oo` in Wikipedia en: Die Tabelle der bloßen Reime nennt fuer U+16B0D `koov` (so auch N4175 und der Omniglot-Chart), die Phonologietabelle `Koo`. Die Zeichenliste folgt den drei uebereinstimmenden Quellen (F11).
- Das Stufe-2-Satzbeispiel in Wikipedia en schreibt `tshais` mit U+16B1D plus Punkt (`ts`), Stufe 3 mit U+16B2A plus Punkt (`tsh`); die Anlaute gelten in allen Stufen als gleich. Das Beispiel gilt als fehlerhaft und wird nicht verwendet.
- Die Hilfeseite entsteht aus dieser URS (HS-W1, HS-W9); sie wird nicht von Hand geschrieben.
- Zeichenregel: `docs/` ist ausgenommen; Code schreibt Zeichen ab U+10000 als `\u{X...}` (siehe `docs/urs/miao-pollard/miao-pollard.md`, E19).

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-19) |
|---|---|
| https://en.wikipedia.org/wiki/Pahawh_Hmong | vollstaendig gelesen (bis Keyboard-Links); Bilder nicht lesbar |
| https://www.omniglot.com/writing/pahawhhmong.htm | Text gelesen; die Charts sind Bilder und nicht lesbar |
| https://de.wikipedia.org/wiki/Pahawh_Hmong | Ausschnitt gelesen (Ziffern, Unicode; nennt U+16B00 bis U+16B7F, abweichend von en und Chart) |
| https://www.pahawh.com/ | Ausschnitt gelesen (Startseite: Stufe 3 als Standard, Titel in Pahawh) |
| http://scriptum.bplaced.net/indochina/pahawh.html | Ausschnitt gelesen (Tonregeln, `au`-Regel); eigene Umschrift, kein RPA |
| https://www.omniglot.com/charts/pahawh.xls | Text gelesen; Zeichen in Schriftcodes, nur die Zeilenstruktur der Reime nutzbar |
| Garellek und Esposito 2023, JIPA 53(1), 213-232 (Cambridge Core) | Ausschnitt gelesen (Tabelle 2, Abschnitt 1.2, Teile von Tabelle 6) |
| Unicode NamesList und Charts (Versionen 7.0 bis 18.0), N3667 und N3616R (2009) | Suchausschnitte; Annotation `ke` fuer U+16B07 in allen |
| https://fsymbols.com/emoji/collections/hmong-daw/ | nur Suchausschnitt |
| https://trymeshk.com/writing-systems/pahawh-hmong | nur Suchausschnitt |
| https://literatureatlas.com/script/pahawh-hmong/ | nur Suchausschnitt |
| http://hmonglessons.com/the-hmong/hmong-language/pahawh-writing-system/ | nur Suchausschnitt |
| Everson N4175 (unicode.org/L2/L2012/12013-n4175-pahawh-hmong.pdf) | Ausschnitt gelesen (Einleitung, 1.1 bis 1.4, 3.1.0 bis 3.1.3, 3.2.1, 3.3.4, 5.0, 6.0 teilweise); Reimtabellen nicht vollstaendig |
| https://www.unicode.org/charts/PDF/U16B00.pdf (Version 17.0) | Ausschnitt gelesen (Vokale, Anlaute, Namenshinweis) |
| https://en.wikipedia.org/wiki/Romanized_Popular_Alphabet | Ausschnitt gelesen (Anlaute, Vokale, Toene) |
| https://en.wikipedia.org/wiki/Pahawh_Hmong_(Unicode_block) | nur Suchausschnitt |
| Noto Sans Pahawh Hmong (Google Fonts, Fontsource, Alpine) | nur Suchausschnitte (135 Glyphen, OFL-1.1) |
| Keyman Pahawh Hmong (Basic) | nur Suchausschnitt (nur Stufe 2) |
| r12a (hmng), writingsystems.info, cwjmemhmong.info, pahauhhmong.org, Smalley et al. (1990) | nicht ladbar bzw. nicht gelesen |
| `docs/urs-allgemein/` (alle sieben Dateien), `TODO.md`, #615, #616, `docs/urs/miao-pollard/miao-pollard.md` | vollstaendig gelesen |

## Offene Punkte

Siehe `pahawh-hmong-fragen.md`.
