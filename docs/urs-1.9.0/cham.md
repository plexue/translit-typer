# Cham: Ost-Cham-Schrift (Entwurf)

Stand: 07.12.2026. Meilenstein 1.9.0 (Wunsch des Nutzers am 06.12.2026). Issue: #57 „Neue Schrift (Südostasien): Indonesische Abugidas“ nennt Cham; Cham bleibt in #57 (siehe C5). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `cham-zeichenliste.md`. Fragen und Widersprüche: `cham-fragen.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Cham script](https://en.wikipedia.org/wiki/Cham_alphabet) | vollständig (Vokaltabelle dort selbst mit „Werte offen“ markiert, die Tabelle der abhängigen Vokale ist im Abruf verschoben) |
| [Wikipedia de: Cham-Schrift](https://de.wikipedia.org/wiki/Cham-Schrift) | vollständig (ohne Zeichentabellen) |
| [Omniglot: Cham](https://omniglot.com/writing/cham.htm) | Ausschnitt (Text gelesen; die Zeichentabellen und Beispieltexte fehlen im Abruf) |
| Unicode-Tafel Cham (U+AA00 bis U+AA5F) | nicht gelesen (Codepoints stammen aus der Blocktabelle von Wikipedia en; Unicode-Namen nicht gelesen) |
| ALA-LC-Romanisierung Cham, kauthara.org | nicht gelesen |
| languages.fandom.com, eurphon.info | nicht gelesen (nicht abgerufen) |
| [r12a: Eastern Cham orthography notes](https://r12a.github.io/scripts/cham/cjm.html) | vollständig |
| [LoC: Cham romanization table 2015](https://www.loc.gov/catdir/cpso/romanization/cham.pdf) | vollständig geladen; Tabellenspalten im Text verschoben, Zuordnung teilweise aus der Reihenfolge abgeleitet (zum Beispiel ꨦ = `xa`) |
| Putra Podam: Akhar Thrah and Rumi Champa (champa.one) | vollständig; Vokaltabelle im Text durcheinander (Ausschnitt) |
| [iCham: Eingabeanleitung](https://www.icham.net/en/guide) | vollständig (Webseite), Quelle nicht bewertet |
| Wiktionary: Eastern Cham lemmas | Stichprobe (94 Stichwörter in Cham-Schrift aus der Kategorieseite; einzelne Seiten ngin, mata, hamu, mbuk, mblang gelesen) |
| Diglossia, Bilingualism, and the Revitalization of Written Eastern Cham | Ausschnitt (Text bricht ab) |
| Preserving Cham Font through Online Conversion Application (2015) | Text vollständig, Tabellen nicht lesbar |
| Unicode N3120 (Cham-Antrag), Wikipedia: Om | Ausschnitt (Suchergebnis) |

## Ist-Stand

- Codesuche nach „cham“ im Repository: einziger Treffer `TODO.md` (Abschnitt Südostasien, Zeile zu #57). Eine Cham-Id ist nicht belegt; die Dateien in `src/` sind nicht einzeln gelesen.
- Der Name `cham.md` war am 06.12.2026 in `docs/urs-1.9.0/` frei (Verzeichnis gelesen).
- Schriftart: Noto Sans Cham, nicht geprüft.
- Schreibrichtung: von links nach rechts (Wikipedia en und de).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| C1 | Cham kommt in Version 1.9.0. | bestätigt (Nutzer) | 06.12.2026 |
| C2 | Umfang: nur Ost-Cham (Akhar Thrah, Unicode-Block U+AA00 bis U+AA5F). Die westliche Schrift (Akhar Srak) ist nach Wikipedia en nicht im Block; Westliche Cham schreiben meist Arabisch (Omniglot). Überholt durch C5. | Annahme | 06.12.2026 |
| C3 | Die Eingabe ist ein Latein-Entwurf nach `cham-zeichenliste.md`. Die Grundlage (ALA-LC, Cham-Lateinschrift) ist offen (F3). Überholt durch C6. | Annahme | 06.12.2026 |
| C4 | Die Zeichenliste folgt der Wikipedia-Tabelle (en); IPA-Werte stammen von dort. Wo Wikipedia keinen Wert nennt, steht „-“. Ergänzt durch C10. | Entwurf | 06.12.2026 |
| C5 | Umfang: Ost-Cham und zusätzlich Cham-Jawi (arabische Variante). Beide bleiben in Issue #57 (F1 Option C, F13 Option A). | bestätigt (Nutzer) | 06.12.2026 |
| C6 | Eingabestandard: EFEO/LoC-Transliteration; Rumi als zweite wählbare Option (F3a). | bestätigt (Nutzer) | 06.12.2026 |
| C7 | Auslaut: Ein Konsonant ohne folgenden Vokal gilt überall als Auslaut; Digraphe haben Vorrang; `+` trennt (F5 B). Medialen `y`, `r`: bestätigt; `l`, `w`: Annahme. | bestätigt (Nutzer) | 06.12.2026 |
| C8 | Nasalpaare ꨊ/ꨋ, ꨐ/ꨑ, ꨗ/ꨘ, ꨟ/ꨠ: eigene Eingaben; ꨊ ꨐ ꨗ ꨟ mit Apostroph (`ng'`, `ny'`, `n'`, `m'`). Wahl nach Folgevokal verworfen (Gegenprobe mit 18 Fällen in Wiktionary-Lemmata) (F14 A). Apostroph auch für `e'`, `a'`, `s'`, `o'`. | bestätigt (Nutzer) | 06.12.2026 |
| C9 | Auslaut ng: ꩃ `ng` (Kombizeichen), ꩂ `ngg` (Buchstabe) (F8 C, F8a, F8b A). | bestätigt (Nutzer) | 06.12.2026 |
| C10 | IPA: Anlaute Wikipedia; abweichende Quellen als Hinweis oder gleichrangig (nja /j/ und /ʄ/, ꨧ /s/ und /ʃ/); Vokalzeichen und Auslaute r12a (Annahme, F7 A); Anfangsvokale Podam (Entwurf); Auslaute mit Zusatz „unreleased“. | bestätigt (r12a-Werte: Annahme) | 06.12.2026 |
| C11 | ꨦ: Eingabe `x` und `s'`; Rückrichtung immer `s'` (Ausnahme zu C6). Auslaut ꩋ: `x`, `s'`, `s` (`s`: Annahme). | bestätigt (Nutzer) | 06.12.2026 |
| C12 | Selbstständige Vokale: Wortanfang und nach `+`; ꨀ als Träger plus Vokalzeichen für Anfangsvokale ohne eigenes Zeichen (Annahme). | bestätigt (Nutzer) | 06.12.2026 |
| C13 | Endmarker ꨩ (F15): Wortende nach offenem Vokal; nicht nach ꨬ, ꨰ, ꨶ; Länge in der Wortmitte nur ausdrücklich (`aa`); abschaltbar. Quellen: LoC (Hinweis 1), iCham, Wiktionary-Stichprobe; Beleg für -o und Einsilber im Wikipedia-Beispieltext (`payô`, `ha`); keine vollständige Regel in einer Quelle belegt. | Annahme | 06.12.2026 |
| C14 | Varianten `é` für `e'`, `éé` für `e'e'`, `á` für `a'`; Rückrichtung `é` bzw. `éé`. ꨯꨱ: `ao` und `o'`. Rückrichtung überholt durch C19. | bestätigt (Nutzer) | 07.12.2026 |
| C15 | Auslaute: ꩁ `g` (nur r12a, Annahme); ꩃ und ꩂ nach C9. | Annahme (ꩁ), sonst bestätigt | 06.12.2026 |
| C16 | Ziffern und Zahlen: `#` als Präfix für die ganze Ziffernfolge; `##` = `#`; ASCII-Ziffern bleiben; Rückrichtung `#` plus ASCII. | bestätigt (Nutzer) | 07.12.2026 |
| C17 | Neue Zeile ꨱ (U+AA31, /əː/ nach r12a); Eingabe offen (F16). | bestätigt (Zeile), Eingabe offen | 06.12.2026 |
| C18 | Homkar: Eingabe `omm` (Option 2); `aom` und `o'm` ergeben dieselbe Folge, `om` ergibt ꨅꩌ, `om'` ergibt ꨅꨟ (F10). | bestätigt (Nutzer) | 07.12.2026 |
| C19 | Varianten mit Zirkumflex: `ê` für `e'`, `êê` für `e'e'`, `â` für `a'`, `ââ` für `a'a'`; Nasale zusätzlich `ngâ`, `nyâ`, `nâ`, `mâ`. Rückrichtung: ꨃ und ꨯꨮ `ê`, ꨯꨮꨩ `êê`, ꨲ `â`, ꨲꨩ `ââ`, ꨊ ꨐ ꨗ ꨟ `ngâ`, `nyâ`, `nâ`, `mâ`; ꨦ und ꩋ `s'`. | bestätigt (Nutzer) | 07.12.2026 |
| C20 | Beispiele (F10, Option A): `jyên`, `payo`, `am'êk` aus dem Wikipedia-Beispieltext. | bestätigt (Nutzer) | 07.12.2026 |

## Offene Punkte

- Fragen F16, F11, F12 und Reste von F7 in `cham-fragen.md`.
- Cham-Jawi (arabische Variante): Tabelle noch nicht begonnen.
- Thurgood prüfen (F7); Quelle für /ʄ/ bei ꨒ nachtragen (F6).
- Link zum Bearbeiten der Tabelle auf GitHub und danach gemeinsam durchsprechen; Layout-Test im Browser nach Abschluss der Tabelle vorschlagen.
- Omniglot-Tabellen, Unicode-Tafel und Noto-Schrift prüfen; Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info einfügen, wenn vorhanden.
- Gruppe und Region (Vorschlag offen), Ids, Schemadateien, Hinweise, Tests: erst nach bestätigter Tabelle. Code und Tests brauchen eine eigene Bestätigung.
