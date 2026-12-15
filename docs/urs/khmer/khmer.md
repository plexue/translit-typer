# Khmer

Stand 2026-12-15. Status: Entwurf. Issue #466, Meilenstein 1.8.5.

Schema: `km` in `src/23-myanmar-khmer.js` (Funktion `convertKhmer`). Weitere Dateien: `khmer-fragen.md` (offene Fragen), `khmer-zeichenliste.md` (Zeichen und Zuordnungen).

## Ist-Stand

Gelesen am 2026-12-11 auf `main` (25a0a9c0), Blob 576c4af1, vollständig.

- Das Schema ist eine Schrifteingabe: Jeder Buchstabe hat eine eigene Eingabe. Groß- und Kleinschreibung unterscheidet die Reihen (klein: â-Reihe, groß: ô-Reihe). Die Eingabe wird nicht in Kleinbuchstaben umgewandelt.
- 33 verschiedene Konsonanten, 16 abhängige Vokalzeichen, 6 Diakritika (`@ : ' ` ^ ~`), Fußformen mit `_` vor dem Konsonanten, Ziffern 0 bis 9 als Khmer-Ziffern, Punkt am Wortende oder vor Leerraum als ។.
- Es fehlen: ឝ und ឞ, die unabhängigen Vokale, weitere Diakritika und Zeichen (siehe `khmer-zeichenliste.md`).
- Auffälligkeiten: `ng` und `Ng` ergeben beide ង, wobei `ng` (Kleinbuchstabe) nicht zur ô-Reihe passt. ណ wird mit `Nn` (Großbuchstabe) eingegeben, gehört aber zur â-Reihe.
- Altlast: `tests/ascii.test.js` erlaubt in der Datei höchstens 119 Nicht-ASCII-Zeichen (Ausschnitt aus der Codesuche). Die Zahl darf nur sinken.
- Trenner `+`: Laut `trenner-plus.md` (T10) ist `+` in Khmer frei und trennt (T12). Für `km` nicht geprüft. `\` wird im Code übersprungen.

## Entscheidungen

Bisher gibt es keine bestätigte Entscheidung.

| Nr. | Gegenstand | Inhalt | Status | Datum |
|---|---|---|---|---|
| E1 | ណ | Gehört zur â-Reihe (UNGEGN `nâ`, Sak-Humphry erste Reihe). Die Zeichenliste ist entsprechend zu korrigieren. | Entwurf (Quellenbefund) | 2026-12-15 |
| E2 | Ziel der Eingabe | Offen, siehe F2 in `khmer-fragen.md`. | offen | 2026-12-15 |
| E3 | Konsonantentasten | Offen, siehe F1. | offen | 2026-12-15 |
| E4 | Unabhängige Vokale und Zeichen | Offen, siehe F5 und F6. | offen | 2026-12-15 |
| E5 | Aussprachemodus mit Wörterbuch | Nicht Teil von #466, wäre ein eigenes Issue. Siehe F7 (noch nicht aufgenommen). | Entwurf | 2026-12-15 |

## Hinweise

Umschriftsysteme (Stand der Recherche):
- UNGEGN (1972, Bericht Version 4.0 von 2013): aussprachenah, mit Diakritika, nicht umkehrbar. Vokalwerte je Reihe.
- Geographic Department (GD): wie UNGEGN ohne Diakritika, in Kambodscha gebräuchlich.
- ALA-LC (2013): Zeichen für Zeichen, mit vielen Sonderzeichen, gibt die indischen Lautwerte wieder.
- Lehrbücher: Sak-Humphry (IPA-basiert, eigene Umschrift), Paiboon (Gilbert und Hang), Huffman, Filippi (IPA). Sie folgen der Aussprache und sind nicht umkehrbar.
- Wiktionary `Module:km-translit`: UNGEGN-nah, vereinfacht (Arbeitsquelle, keine Norm).

Quellen mit Stand:

| Quelle | Stand |
|---|---|
| `src/23-myanmar-khmer.js` (main) | vollständig |
| UNGEGN-Bericht, https://eki.ee/wgrs/rom1_km.htm | gelesen (HTML, mit Auslassungen im Abruf) |
| LOC, Khmer Romanization Table 2013, https://www.loc.gov/catdir/cpso/romanization/khmer.doc | gelesen |
| Sak-Humphry, Colloquial Cambodian (Vorschau, S. xi bis 36) | vollständig bis S. 36, Table 3 (Vokale) nicht enthalten |
| Wikipedia de, https://de.wikipedia.org/wiki/Khmer-Schrift | Ausschnitt |
| Wikipedia en, https://en.wikipedia.org/wiki/Khmer_script und https://en.wikipedia.org/wiki/Romanization_of_Khmer | Ausschnitt |
| Omniglot, https://omniglot.com/writing/khmer.htm | Ausschnitt |
| Fandom, https://languages.fandom.com/wiki/Khmer | Ausschnitt (ohne Schriftinhalt) |
| eurphon, https://eurphon.info/languages/html?lang_id=126 | Ausschnitt |
| Wiktionary, https://en.wiktionary.org/wiki/Module:km-translit | Ausschnitt |
| Paiboon, Cambodian for Beginners | OCR-Ausschnitt, nicht vollständig |
| Huffman, Filippi | nicht gelesen |

Testwörter (Eingabe im Ist-Stand, in einer Python-Nachbildung von `convertKhmer` geprüft, nicht im Browser): អក្សរ `qk_sR`; ខ្មែរ `kh_MaeR`; កម្ពុជា `kM_PuJaa`; មណ្ឌល `MNn_DdL`; ពន្លឺ `PN_Loee`; សន្តិភាព `sN_tiPhaaP`; ជំនឿ `J@Noea`; ទៅ `Tau`.

## Offene Punkte

- F1 bis F6 in `khmer-fragen.md`, davon zuerst F1 und F2.
- Tabellen von Paiboon, Sak-Humphry (Table 3), Huffman (Anhang B) und Filippi fehlen.
- Code-Branch: Ein Branch `version/1.8.5` existiert nicht.
- Hilfeseite und Schema werden erst nach der URS geändert.
