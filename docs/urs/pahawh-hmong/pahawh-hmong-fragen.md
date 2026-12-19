# Pahawh Hmong: Fragen

Datum: 2026-12-19. Issue: #638. Status: teilweise entschieden. Vor jeder Frage legt Perplexity Beispiele mit Quelle vor (ZL-B13); die Quellen in `pahawh-hmong.md` werden vorher gelesen (Lesestand dort).

| Nr. | Frage | Stand |
|---|---|---|
| F1 | Welche Stufen sind Varianten (ZL-B9), und welche ist der Standard? | entschieden: Stufe 3 Standard (E6), Stufe 2 Variante (E7), Stufe 4 dritte Variante nach Lesen der Quellen (E16, F15); Stufe 1 nicht umgesetzt (E16) |
| F2 | Welche Eingabe gilt? | entschieden: RPA in Lesereihenfolge (E8, Option A) |
| F3 | Nur Hmong Daw oder auch Hmong Njua (zusaetzliche Anlaute mit Nullanlaut und Diakritika)? | entschieden: Hmong Daw (E15) |
| F4 | Neuer Regeltyp fuer Reihenfolge Reim, Ton, Anlaut, stummes `k` und stummes `au` sowie das Trennen zusammengeschriebener Woerter (E27)? Entscheidung zuerst in `docs/urs-allgemein/hilfe-und-schema.md`. | entschieden: eigener neuer Regeltyp (E30, Option A). Der Eintrag in `hilfe-und-schema.md` und die Nummer folgen spaeter; die Parameter stehen in F16. |
| F5 | Umfang: Ziffern, Satzzeichen, Rechenzeichen, Logographen (Zahlzeichen, Zeitangaben) und Clanzeichen? | teilweise entschieden: Ziffern und Null (E14, E29), Satzzeichen (E17), Logographen und Clanzeichen nur dokumentiert (E18), Zahlzeichen nur dokumentiert (E20), Rechenzeichen nur dokumentiert (E24), Reduplikation per `+` (E25). Offen: die uebrigen Zeichen des Blocks (U+16B40, U+16B41, U+16B44, U+16B45; laut Wikipedia en Vos Seev, Meej Suab, Xaus, Cim Tsov Rog). |
| F6 | Ton `-d` (nach Wikipedia nicht phonemisch): eigene Eingabe oder wie `-m`? | entschieden: Stufe 3 `d` ergibt das linke Zeichen mit Strich (E13), Stufe 2 `d` wie `v` (E23) |
| F7 | Schriftart: Noto Sans Pahawh Hmong; Lizenz, Einbindung und Layouttest der Diakritika sind nicht geprueft. Der Konverter nennt dieselbe Schrift und gibt an, sie stelle Stufe 2 und 3 richtig dar (Herstellerangabe). | offen |
| F8 | Reimbuchstaben mit Diakritikum und Toene: Quelle N4175, Abschnitt 6.0 vollstaendig lesen; r12a war nicht ladbar. | offen |
| F9 | U+16B07 (𖬇) in Stufe 2: `ku` oder `ke`? | entschieden als Entwurf: `ku` (E21). Offen bis eine unabhaengige Erstquelle (Smalley 1990 oder eine Woerterbuchseite) vorliegt. |
| F10 | Hat Stufe 2 19 Anlaute ohne Nullanlaut (Wikipedia en) oder 20 wie in allen Stufen (N4175: Anlaute einheitlich)? Der Omniglot-Chart (pahawh.xls) ist nicht gelesen. Der Konverter fuehrt fuer Stufe 2 dieselben 60 Anlaute wie fuer Stufe 3. | offen |
| F11 | Reim `oo` in Stufe 2: U+16B0D bloß `koov` (Tabelle der bloßen Reime, N4175, Omniglot-Chart, Konverter v2.2.2) oder `koo` (Phonologietabelle von Wikipedia en)? Die Zeichenliste folgt den uebereinstimmenden Quellen. | offen |
| F12 | IPA fuer Reime und Toene: Garellek und Esposito 2023 (Tabelle 2) statt Wikipedia en. | entschieden: Hauptquelle (E9) |
| F13 | RPA-Zuordnung der 60 Anlaute und 28 Reime (Spalte Eingabe): Entwurf mit Beispielen. | teilweise entschieden: Vokalanfang automatisch (E10), vier Anlaute ohne RPA mit `ng`, `ndl`, `ndlh` (E11). `d` und `dl` ergeben dasselbe Zeichen (E12). Alternativschreibungen (E22). Offen: die Eingabespalte der 60 Anlaute und 28 Reime. |
| F14 | Reim `aa` (U+16B1A, U+16B1B): Gehoert er nur zu Hmong Njua (Wikipedia en) oder auch zu Daw (Konverter pahawh-platform)? Garellek und Esposito deckt White Hmong ab und nennt ihn nicht. | teilweise entschieden: Zeichen stehen in der Zeichenliste ohne Eingabe (E19). Offen: Geltung fuer Daw. |
| F15 | Regeln der Stufe 4 (Endversion, Pahawh Tsa): Quellen lesen (Reime, Toene, Schreibung), dann Zeichenliste der Variante anlegen. | teilweise entschieden: gleiche RPA-Eingabe wie Stufe 3, nur andere Ausgabetabelle (E31, Option A). Offen: Zuordnung der Diakritika fuer -v, -Ø, -s und -g und die Zeichenliste der Variante (N4175, Abschnitte 4 und 6, vollstaendig lesen). |
| F16 | Heuristik zum Trennen zusammengeschriebener RPA-Woerter (E27): Bewertung, Schwelle, Ausnahmeliste, Umgang mit englischen Woertern. Vorbild: Konverter pahawh-platform (Quelltext der Heuristik nicht gelesen). | teilweise entschieden: immer teilen, wenn eine Zerlegung in gueltige Silben moeglich ist, ohne Wertung und Ausnahmeliste (E32, Option B); jede Silbe vor dem Wortende muss auf einen Tonbuchstaben enden (E33, Option A); gueltige Silbe aus den Tabellen der Zeichenliste (E34, Option A). Offen: Wahl der Zerlegung, falls mehrere bleiben. |
| F17 | Reduplikation per `+` (E25): Was bei mehrfacher Wiederholung (zum Beispiel `zoo++`) und bei einem `+` hinter Satzzeichen oder Ziffern? ER-T5 und ER-T14 pruefen. | offen |
| F18 | Escape-Bloecke `/* ... */` als allgemeine Regel fuer alle Schriften (E26): eigenes Issue #645. Die Fragen dazu stehen dort, nicht in dieser Datei. | ausgelagert nach #645 |
