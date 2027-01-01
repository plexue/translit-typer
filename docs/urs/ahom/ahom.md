# Ahom (Tai-Ahom-Schrift)

Datum: 2026-12-08. Issue: #355. Meilenstein: 1.9.9 (verschoben von 1.8.6, siehe E12). Schema-ID: offen. Status: siehe Tabelle.

Auftrag des Nutzers (2026-12-08): "Ahom als neue Schrift", Meilenstein 1.8.6.

## Ist-Stand

- Ahom fehlt im Bestand. Auf `main` gibt es keinen Ordner `docs/urs/ahom/` (Stand 2026-12-08).
- Ahom ist eine Abugida (Brahmi-Abkoemmling), Schreibrichtung links nach rechts, Unicode-Block "Ahom" (U+11700 bis U+1174F), seit Unicode 8.0 (2015).
- Alle Zeichen liegen ausserhalb der BMP (siehe Hinweise).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Ordnername | `ahom` (Name der kuenftigen Hilfeseite) | Annahme | 2026-12-08 |
| E2 | Aufbau | Drei Dateien: `ahom.md`, `ahom-zeichenliste.md`, `ahom-fragen.md` | Annahme (nach `urs-ordner.md` O1) | 2026-12-08 |
| E3 | Spalten der Zeichenliste | Nr., Zeichen, IPA, Latein, Eingabevorschlag, Begruendung, Beispiel, Status (Z1 in `urs-zeichentabellen.md`) | Annahme | 2026-12-08 |
| E4 | Zuordnung Zeichen zu Latein und IPA | Entwurf nach en.wikipedia.org (Ahom script); Abgleich mit Omniglot (SEAlang-Chart) steht aus | Entwurf | 2026-12-08 |
| E5 | Quelle fuer IPA und Latein (F2) | Wikipedia genuegt vorerst; Abgleich mit dem Omniglot-Chart (SEAlang) spaeter | bestaetigt (Nutzer: "Wikipedia genuegt erstmal") | 2026-12-08 |
| E6 | Eingabeprinzip | Die Eingabe ist die Transliteration der Spalte "Latein" (zum Beispiel `ka`, `kha`, `cha`); gilt fuer Konsonanten ohne Sonderzeichen | bestaetigt (Nutzer, Gruppe K3); fuer Gruppe K2 nach diesem Prinzip abgeleitet (Annahme) | 2026-12-08 |
| E7 | Inhaerentes a und bloszer Konsonant | Jeder Konsonant traegt ein inhaerentes a: `ta` ergibt 𑜄. Ein bloszer Konsonant ohne a bekommt den Killer 𑜫 (U+1172B, Unicode: AHOM SIGN KILLER; Wikipedia: Virama): `t` ergibt 𑜄 + 𑜫. Eine eigene Eingabe des Killers ist nicht festgelegt | bestaetigt (Nutzer), Einzelheiten offen | 2026-12-08 |
| E8 | Varianten (F3) | 𑜄/𑜅, 𑜕/𑜖 und 𑜈/𑜚 sind einfache Varianten. Die Zweitform bekommt das Suffix `_` direkt hinter dem Konsonantenbuchstaben: `t_a` ergibt 𑜅, `g_a` ergibt 𑜖, `b_a` ergibt 𑜚. Ohne a (bloszer Konsonant): `t_`, `g_`, `b_` ergeben die Zweitform mit Killer | bestaetigt (Nutzer) | 2026-12-08 |
| E9 | Nullkonsonant 𑜒 (U+11712) | Eingabe `a` am Wortanfang und nach Vokal | bestaetigt (Nutzer) | 2026-12-08 |
| E10 | Vokalzeichen A 𑜠 (U+11720) | Eingabe `a_`. Die Quellen nennen keine belastbare Regel, wann 𑜠 statt des inhaerenten a steht (Ishida: unklar) | bestaetigt (Nutzer), Verwendung offen | 2026-12-08 |
| E11 | Retroflexe (Nr. 29 bis 34) | Eingabe mit Grossbuchstaben: `Ta`, `Tha`, `Da`, `Dha`, `Na`, `La`. Voraussetzung: das Schema unterscheidet Gross- und Kleinschreibung bei der Eingabe (nicht geprueft) | Entwurf (Nutzer: Option 1; Gruppen K6 und K7 nicht bestaetigt) | 2026-12-08 |
| E12 | Umfang und Zeitpunkt | Das Thema Ahom wird nach 1.9.9 geschoben (Issue #355, Meilenstein 1.9.9) | bestaetigt (Nutzer: "Wir schieben das ganze Thema nach 1.9.9") | 2026-12-08 |
| E13 | Ziffern | ER-Z1 gilt (docs/urs-allgemein/eingabe-regeln.md): Eine ASCII-Ziffer 0 bis 9 ergibt die Ahom-Ziffer (U+11730 bis U+11739), `#` davor die westliche Ziffer. Die Zahlzeichen fuer 10 und 20 (U+1173A, U+1173B) haben keine Eingabe; `10` ergibt die Ziffern 1 und 0. Eine Zerlegung von Zahlen in 20, 10 und Einer (Beispiel der Quelle: 2, 20, 10, 8 ergibt 58; Unicode-Antrag N4321R) findet nicht statt. | bestaetigt (Nutzer, Option A) | 2027-01-01 |

## Hinweise

- Die Schrift bezeichnet laut Wikipedia keine Toene. Das Inhärente a ist /a/.
- Das Zeichen 𑜒 (a) ist kein selbstaendiger Vokal, sondern ein Nullkonsonant fuer Anlautvokale.
- Die Virama 𑜫 schreibt einen Konsonanten ohne Vokal.
- Ahom-Zeichen haben Codepoints ab U+11700. Fuer Code gilt die Zeichenregel der Projektanweisung (`\u{...}` bzw. Surrogatpaare); Pruefung gegen `tests/ascii.test.js` steht aus. `docs/` ist von der Regel ausgenommen.
- Quellenlage: siehe Abschnitt Quellen.

## Quellen und Lesestand

| Quelle | Lesestand (2026-12-08) |
|---|---|
| https://en.wikipedia.org/wiki/Ahom_script | vollstaendig |
| https://omniglot.com/writing/ahom.htm | vollstaendig; die Alphabet-Tabelle (Excel) nicht gelesen |
| https://de.wikipedia.org/wiki/Ahom-Schrift | nicht gelesen (Abruf fehlgeschlagen) |
| https://languages.fandom.com/ | nicht gelesen, Seite nicht ermittelt |
| https://eurphon.info/ | nicht gelesen, Seite nicht ermittelt |

## Offene Punkte

Siehe `ahom-fragen.md`.
