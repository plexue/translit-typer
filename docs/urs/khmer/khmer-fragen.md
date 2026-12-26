# Khmer: Fragen

Stand 2026-12-11. Status: Entwurf. Issue #466, Meilenstein 1.8.5.

## Quellenstand

| Quelle | Stand |
|---|---|
| src/23-myanmar-khmer.js (main, Blob 576c4af1) | vollständig |
| Wikipedia de, Khmer-Schrift | Ausschnitt |
| Wikipedia en, Khmer script | Ausschnitt (ohne Konsonantentabelle, Ziffern, Interpunktion) |
| Omniglot, Khmer | Ausschnitt (nur Hinweis auf UNGEGN) |
| languages.fandom.com/wiki/Khmer | Ausschnitt (ohne Schriftinhalt) |
| eurphon.info, Central Khmer (lang_id=126) | Ausschnitt |

## F1 Widersprüche

Quellen gegeneinander:
- Unabhängiges ឪ: Wikipedia de "ov", Wikipedia en (UNGEGN) "âu".
- Unabhängiges ឫ: Wikipedia de "rŏe", Wikipedia en (UNGEGN) "rœ̆".
- ឨ: de "ŭ", en "veraltet (entspricht ឧក)".
- ឩ: de "o", en UNGEGN "nicht angegeben".
- ឿ: de "eua", en UNGEGN "œă".
- ឣ und ឤ: nur de, en führt sie nicht.

Code gegen Quellen:
- ដ steht im Code als `dd`, ឋ als `tth`, ឍ als `Tth`. Die Umschrift der Quellen lautet dâ, thâ und thô.
- ឆ ist `chh`, ជ ist `J`, ឈ ist `Jh`.
- ង hat zwei Eingaben (`ng` und `Ng`).

Frage: Soll die Eingabe der Umschrift folgen oder eine eigene Tastenbelegung bleiben? Welche Quelle gilt bei Widerspruch?

## F2 Zielnorm

Omniglot nutzt UNGEGN. Wikipedia de nutzt eine eigene Transkription. Wikipedia en führt GD (Geographic Department), UNGEGN und ALA-LC. Welche Umschrift gilt für die Hilfeseite?

## F3 Ungebräuchliche Konsonanten

ឝ und ឞ gelten als ungebräuchlich. Sollen sie ins Schema?

## F4 Konsonantenreihen

Der Code trennt die â-Reihe (klein) und die ô-Reihe (groß: `K`, `T`, `P` ...). Soll das so bleiben? Oder soll die Reihe über die Diakritika ៉ und ៊ gesteuert werden?

## F5 Vokale

Es fehlen die selbstständigen Vokale (ឥ ឦ ឧ ឩ ឪ ឫ ឬ ឭ ឮ ឯ ឰ ឱ ឲ ឳ, optional ឣ ឤ). Welche kommen in den Umfang? Die Folgen ុំ, ាំ, ុះ, េះ und ោះ entstehen heute aus Einzelzeichen. Reicht das?

## F6 Zeichen

Es fehlen ៈ ៌ ៎ ៏ ៑ sowie ៕ ៖ ៗ ៘ ៙ ៚ ៛. Welche kommen in den Umfang? Der Punkt wird heute nur am Wortende oder vor Leerraum zu ។. Laut T10 (trenner-plus.md) ist `+` in Khmer frei. Soll es ein Khmer-Zeichen tragen?

## Ergänzung 2026-12-16: Aussprache-Eingabe mit Wörterbuch

Anlass: Der Nutzer fragte nach einer Eingabe wie bei Thai Paiboon (Schema `thp`, thai.md). Alle Vorschläge sind Entwurf, nichts ist bestätigt.

Neue Quellen:

| Quelle | Stand |
|---|---|
| Huffman, Cambodian System of Writing and Beginning Reader (PDF, 153 Seiten) | Ausschnitt (Kapitel V bis VII, Programmed Reading, Anhang B; Glyphen in der Textextraktion teilweise unlesbar) |
| Sak-Humphry, Colloquial Cambodian (Vorschau, 36 Seiten) | Ausschnitt (Vokaltabelle fehlt) |
| kaikki.org, Khmer machine-readable dictionary (Wiktionary, Dump 2026-10-01, 9.563 Wörter) | Ausschnitt (nur Indexseite und einzelne Einträge) |
| Paiboon, Cambodian for Beginners | Ausschnitt (OCR) |

## F7 Eingabekonzept

Bei Thai besteht `thp` aus Silbenregeln (Rückfall) und einem Wörterbuch (Stufe 2), das die Schreibung bei Mehrdeutigkeit wählt. Soll Khmer dasselbe bekommen, als eigenes Schema (zum Beispiel `kmp`, analog zu E33 in thai.md), während `km` unverändert bleibt? Die Silbenregeln bräuchten die Reihe aus dem Vokalwert (Huffman: `ky` ក ី, `kii` គី), stumme Endzeichen und unausgesprochene Vokale kämen aus dem Wörterbuch.

## F8 Eingabesystem

Welches Lateinsystem tippt der Nutzer? Optionen: Huffman-Transkription in ASCII (phonemisch, `q` für den Knacklaut, Vokalpaare je Reihe), die Wiktionary-Romanisierung (ɑ, ə, ɨ; Feld `forms` mit dem Tag `romanization`) oder UNGEGN (nicht umkehrbar, daher für eindeutige Eingabe ungeeignet). Eine Abbildung der IPA-Zeichen auf ASCII wäre nötig, wie E9 in thai.md.

## F9 Zählzeichen #

Soll `#` wie bei Thai (E23) Varianten desselben Lauts im Kreis durchschalten? Vorschlag für die Gruppen:
- Auslaut `p`: ប ផ ព ភ.
- Auslaut `t`: ដ ឋ ឌ ឍ ត ថ ទ ធ.
- Auslaut `c`: ច ជ.
- Auslaut `k` oder `q`: ក ខ គ ឃ.
- Anlaut `tʰ`, 1. Reihe: ថ ឋ; 2. Reihe: ធ ឍ.
- Selbstständige Vokale statt `q` mit abhängigem Vokal (ឥ, ឧ).
- Konsonant mit Konverter (ហ្ម usw.).
Die Reihenfolge je Gruppe soll nach Häufigkeit im Wörterbuch gemessen werden (wie E16). Offen: Wo ein Cluster aspiriert oder nicht aspiriert geschrieben wird (ខ្មែរ gegen ក្មេង), und wie die Fußformen eingegeben werden (bisher `_`).

## F10 Quelle und Lizenz

Wörterbuch: kaikki.org (Wiktionary, CC BY-SA, 9.563 Wörter, etwa halb so viele wie Thai). Häufigkeit: Es gibt keine geprüfte freie Quelle wie Phupha bei Thai. Kandidaten (Lizenz nicht gelesen oder nicht vereinbar): MoEYS 3.000 Wörter (CC BY-NC-SA), SIL khmerlbdict (Lizenz nicht gelesen). Ohne Häufigkeit wäre die Rangfolge bei Homophonen alphabetisch. Welche Quelle, welche Lizenzfolgen (wie E18 und E21 in thai.md)?

## F11 Messung vorab

Vor einer Entscheidung wären an den kaikki-Daten (lokal, wie E62 bei Thai) zu messen: Anteil der Einträge mit Romanisierung, Übereinstimmung mit den Leseregeln aus Huffman, Häufigkeit der Auslautvarianten für die Reihenfolge bei `#`, Zahl der Einträge mit stummen Endzeichen. Soll Perplexity dafür ein Skript (Windows und macOS) liefern?

## Entscheidung 2026-12-25
F7: entschieden, siehe khmer.md E11 (Option A: `km` wird umgebaut, kein `kmp`). F2: durch E11 mitentschieden (Aussprache-Eingabe). F1, F3 bis F6 und F8 bis F11 bleiben offen; F1 und F4 betreffen die bisherige Schrifteingabe und sind neu zu bewerten.

F8: Vokalnamen entschieden, siehe khmer.md E12 (Option A, Huffman-ähnlich wie Thai). Die Konsonanten folgen E8 (Huffman-ASCII). Die Wiktionary-Romanisierung in F8 ist nach `Module:km-translit` UNGEGN-nah (â, ô, œ), nicht ɑ, ə, ɨ.

F9: Zählzeichen entschieden, siehe khmer.md E13 (Option A: `#` schaltet im Kreis durch wie bei Thai E23). Offen bleiben die Gruppen im Einzelnen, die Reihenfolge nach Häufigkeit, die Eingabe der Fußformen (bisher `_`, E11) und die selbstständigen Vokale (F5).

F1: Quellenvorrang entschieden, siehe khmer.md E14 (Option A: Wiktionary vor Wikipedia). Der Teil zu den Tasten der bisherigen Schrifteingabe (ដ, ឋ, ឍ, ឆ, ជ, ឈ, ង) entfällt mit E11; die Konsonanten folgen E8 und sind noch zu belegen.

F5: Umfang entschieden, siehe khmer.md E15 (Option B: unabhängige Vokale auch über die Silbenregeln mit `q` und `#`). Offen bleiben die Lautwerte und Eingaben für ឫ, ឭ, ឰ, ឱ und ឲ, und ob ឥ und ឧ je Wort wechselnde Werte brauchen.

F6: Umfang entschieden, siehe khmer.md E16 (Option A). Offen bleiben die Tasten für ៗ ៕ ៖ ៛ und die Rolle des Trenners `+` (T10). Ergänzung: ័ (U+17D0) fehlte in F6 und in der Zeichenliste.

F3: Umfang entschieden, siehe khmer.md E17 (Option B: ឝ und ឞ im `#`-Kreis von `s`). Offen bleibt, ob ឝ und ឞ im Kreis am Silbenanfang und am Silbenende gelten und wie die Fußformen eingegeben werden (F9).

F4: Umfang entschieden, siehe khmer.md E18 (Option A: durch E9 und E11 erledigt, E1 bestätigt, Zeichenliste für ណ korrigiert). Offen bleibt die Reihe von ឝ (E17).

F1: Konsonanteneingaben entschieden, siehe khmer.md E19 (Option A: Huffman-ASCII mit `c` und `ch` für /c/ und /cʰ/). Die Tasten der bisherigen Schrifteingabe entfallen mit E11. Offen bleiben die Reihen und Lautwerte der Widersprüche bei ឫ und ឿ und der Abgleich der Konsonantenlautwerte mit Wiktionary (E14).

F8: Eingabesystem entschieden, siehe khmer.md E20 (Option A: Huffman-ASCII; die Vokalnamen folgen als eigene Tabelle aus Huffman Chart 2). Offen bleiben die Namen für /a/ und /ɑ/, die Trennung von /ae/ und /ɛɛ/ und die Abbildung der übrigen IPA-Zeichen auf ASCII.
