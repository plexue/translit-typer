# Cham: Ost-Cham-Schrift (Entwurf)

Stand: 08.12.2026. Meilenstein 1.8.7 (Beschluss des Nutzers am 08.12.2026, siehe C21). Issue: #57 „Neue Schrift (Südostasien): Indonesische Abugidas“ nennt Cham; Cham bleibt in #57 (siehe C5). #57 hatte am 08.12.2026 keinen Meilenstein (gelesen). Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `cham-zeichenliste.md`. Fragen und Widersprüche: `cham-fragen.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Wikipedia en: Cham script](https://en.wikipedia.org/wiki/Cham_alphabet) | vollständig (am 07.12.2026 erneut gelesen; Vokaltabelle dort selbst mit „Werte offen“ markiert) |
| [Wikipedia de: Cham-Schrift](https://de.wikipedia.org/wiki/Cham-Schrift) | vollständig (ohne Zeichentabellen) |
| [Omniglot: Cham](https://omniglot.com/writing/cham.htm) | Ausschnitt (Text gelesen; Zeichentabellen und Beispieltexte fehlen im Abruf) |
| Unicode-Tafel Cham (U+AA00 bis U+AA5F) | nicht gelesen (Codepoints stammen aus der Blocktabelle von Wikipedia en) |
| ALA-LC-Romanisierung Cham, kauthara.org | nicht gelesen |
| languages.fandom.com, eurphon.info | nicht gelesen (nicht abgerufen) |
| [r12a: Eastern Cham orthography notes](https://r12a.github.io/scripts/cham/cjm.html) | vollständig (am 07.12.2026 erneut gelesen) |
| [LoC: Cham romanization table 2015](https://www.loc.gov/catdir/cpso/romanization/cham.pdf) | vollständig geladen; Tabellenspalten im Text verschoben, Zuordnung teilweise aus der Reihenfolge abgeleitet |
| Putra Podam: Akhar Thrah and Rumi Champa (champa.one) | vollständig; Vokaltabelle im Text durcheinander (Ausschnitt) |
| champa.one, Lektion 4 bis 6 (Konsonanten, Vokale, Vokalzeichen) | vollständig; die Zeichen stehen in einer Schriftkodierung, die Zuordnung läuft über die Beispielwörter (Annahme); Quelle nicht bewertet |
| [iCham: Eingabeanleitung](https://www.icham.net/en/guide) | vollständig (Webseite), Quelle nicht bewertet |
| Wiktionary: Eastern Cham lemmas | Stichprobe (94 Stichwörter; Seiten ngin, mata, hamu, mbuk, mblang gelesen) |
| Diglossia, Bilingualism, and the Revitalization of Written Eastern Cham | Ausschnitt (Text bricht ab) |
| Preserving Cham Font through Online Conversion Application (2015) | Text vollständig, Tabellen nicht lesbar |
| Unicode N3120 (Cham-Antrag), Wikipedia: Om | Ausschnitt (Suchergebnis) |

## Ist-Stand

- Codesuche nach „cham“ im Repository (08.12.2026): einziger Treffer `TODO.md` (Abschnitt Südostasien, Zeile zu #57). Eine Cham-Id ist nicht belegt; die Dateien in `src/` sind nicht einzeln gelesen.
- Die Dateien lagen zuerst in `docs/urs-1.9.0/` und wurden nach `docs/urs-1.8.7/` verschoben (siehe C21). Der Name `docs/urs-1.8.7/` war am 08.12.2026 frei (Verzeichnis `docs/` gelesen). Der Meilenstein 1.8.7 („Arvanitisch und Pontisch: Nachträge und Darstellung“) existiert (gelesen).
- Schriftart: Noto Sans Cham, nicht geprüft.
- Schreibrichtung: von links nach rechts (Wikipedia en und de).

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| C1 | Cham kommt in Version 1.9.0. Überholt durch C21. | bestätigt (Nutzer) | 06.12.2026 |
| C2 | Umfang: nur Ost-Cham (Akhar Thrah, Unicode-Block U+AA00 bis U+AA5F). Überholt durch C5. | Annahme | 06.12.2026 |
| C3 | Die Eingabe ist ein Latein-Entwurf nach `cham-zeichenliste.md`. Überholt durch C6. | Annahme | 06.12.2026 |
| C4 | Die Zeichenliste folgt der Wikipedia-Tabelle (en); IPA-Werte stammen von dort. Ergänzt durch C10 und C25. | Entwurf | 06.12.2026 |
| C5 | Umfang: Ost-Cham und zusätzlich Cham-Jawi (arabische Variante). Beide bleiben in Issue #57 (F1 Option C, F13 Option A). | bestätigt (Nutzer) | 06.12.2026 |
| C6 | Eingabestandard: EFEO/LoC-Transliteration; Rumi als zweite wählbare Option (F3a). | bestätigt (Nutzer) | 06.12.2026 |
| C7 | Auslaut: Ein Konsonant ohne folgenden Vokal gilt überall als Auslaut; Digraphe haben Vorrang; `+` trennt (F5 B). | bestätigt (Nutzer) | 06.12.2026 |
| C8 | Nasalpaare mit eigenen Eingaben; Wahl nach Folgevokal verworfen (F14 A). Überholt durch C22. | bestätigt (Nutzer) | 06.12.2026 |
| C9 | Auslaut ng: ꩃ `ng` (Kombizeichen), ꩂ `ngg` (Buchstabe) (F8 C, F8a, F8b A). | bestätigt (Nutzer) | 06.12.2026 |
| C10 | IPA: Anlaute Wikipedia; Vokalzeichen und Auslaute r12a (Annahme, F7 A); Anfangsvokale Podam (Entwurf); Auslaute mit Zusatz „unreleased“. | bestätigt (r12a-Werte: Annahme) | 06.12.2026 |
| C11 | ꨦ: Eingabe `x` und `s'`; Rückrichtung immer `s'`. Auslaut ꩋ: `x`, `s'`, `s` (`s`: Annahme). | bestätigt (Nutzer) | 06.12.2026 |
| C12 | Selbstständige Vokale: Wortanfang und nach `+`; ꨀ als Träger plus Vokalzeichen (Annahme). | bestätigt (Nutzer) | 06.12.2026 |
| C13 | Endmarker ꨩ: Wortende nach offenem Vokal; nicht nach ꨬ, ꨰ, ꨶ; Länge in der Wortmitte nur ausdrücklich (`aa`); abschaltbar. Beleg für -o und Einsilber im Wikipedia-Beispieltext (`payô`, `ha`); keine vollständige Regel in einer Quelle belegt. | Annahme | 06.12.2026 |
| C14 | Varianten `é`, `éé`, `á`; ꨯꨱ: `ao` und `o'`. Rückrichtung überholt durch C19. | bestätigt (Nutzer) | 07.12.2026 |
| C15 | Auslaute: ꩁ `g` (nur r12a, Annahme); ꩃ und ꩂ nach C9. | Annahme (ꩁ), sonst bestätigt | 06.12.2026 |
| C16 | Ziffern: `#` als Präfix für die Ziffernfolge; `##` = `#`; Rückrichtung `#` plus ASCII. | bestätigt (Nutzer) | 07.12.2026 |
| C17 | Neue Zeile ꨱ (U+AA31, /əː/ nach r12a); Eingabe offen (F18). | Zeile bestätigt, Eingabe offen | 06.12.2026 |
| C18 | Homkar: Eingabe `omm`; `aom` und `o'm` ergeben dieselbe Folge, `om` ergibt ꨅꩌ, `om'` ergibt ꨅꨟ. | bestätigt (Nutzer) | 07.12.2026 |
| C19 | Varianten mit Zirkumflex: `ê`, `êê`, `â`, `ââ`; Nasale zusätzlich `ngâ`, `nyâ`, `nâ`, `mâ`. Rückrichtung mit Zirkumflex (`ê`, `êê`, `â`, `ââ`, `ngâ` usw.); ꨦ und ꩋ `s'`. | bestätigt (Nutzer) | 07.12.2026 |
| C20 | Beispiele (F10, Option A): `jyên`, `payo`, `am'êk`. | bestätigt (Nutzer) | 07.12.2026 |
| C21 | Cham wandert von Version 1.9.0 auf Version 1.8.7; die Dateien liegen in `docs/urs-1.8.7/`. Am 07.12.2026 war zunächst 1.8.9 genannt, am 08.12.2026 hat der Nutzer 1.8.7 festgelegt. Der Meilenstein von #57 ist noch nicht gesetzt (Änderung wartet auf Bestätigung). | bestätigt (Nutzer), Umsetzung offen | 08.12.2026 |
| C22 | Nasalregel (Neuaufbau): Basis-Nasal /ɨ/, Kai-Form /a/; Vokalzeichen, Mediale und Auslaut nehmen den Basis-Nasal; Kai-Form mit Vokalzeichen nicht vorgesehen; ꨲ gibt es nach Nasalen nicht. Zusätzliche Eingaben `ngá`, `nga'` und analog. | Entwurf | 07.12.2026 |
| C23 | Neuaufbau der Zeichenliste in Gruppen. Bestätigt: „Übrige Anlautkonsonanten“ und „Selbstständige Vokale“. Die übrigen Gruppen sind Entwurf. | bestätigt (Nutzer), Gruppen 2 und 3 | 07.12.2026 |
| C24 | IPA-Beschlüsse Gruppe 2 und 3: ꨒ /j/ und /ʄ/ gleichrangig; ꨓ bis ꨖ dental; ꨦ und ꨧ /s/ (/ʃ/ nur Hinweis); ꨃ /ɛ/ (/e/ Hinweis); /ʔ/ nur Hinweis; Trägerzeilen ꨀꨲ, ꨀꨮ, ꨀꨯꨱ. | bestätigt (Nutzer) | 07.12.2026 |
| C25 | Quellenlage: champa.one liest beide Buchstaben der Nasalpaare mit [a], r12a und Wikipedia mit /ɨ/ und /a/; wir folgen r12a und Wikipedia. | Annahme | 07.12.2026 |

## Offene Punkte

- Fragen F11, F12, F17, F18, F19 und Reste von F6, F7 in `cham-fragen.md`.
- Gruppen 1, 4 bis 7 der Zeichenliste bestätigen.
- Cham-Jawi (arabische Variante): Tabelle noch nicht begonnen.
- Thurgood prüfen (F7); Quelle für /ʄ/ bei ꨒ nachtragen (F6).
- Meilenstein 1.8.7 für #57 setzen; die Meilenstein-Beschreibung ergänzt der Nutzer (kein Werkzeug).
- Link zum Bearbeiten der Tabelle auf GitHub und danach gemeinsam durchsprechen; Layout-Test im Browser nach Abschluss der Tabelle vorschlagen.
- Omniglot-Tabellen, Unicode-Tafel und Noto-Schrift prüfen; Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info einfügen, wenn vorhanden.
- Gruppe und Region, Ids, Schemadateien, Hinweise, Tests: erst nach bestätigter Tabelle. Code und Tests brauchen eine eigene Bestätigung.
