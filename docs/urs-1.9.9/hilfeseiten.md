# Entscheidungen zu Hilfeseiten (#136)

Datum: 2026-12-02

Bezug: Issue #136 "Hilfeseiten", Meilenstein 1.9.9. Pilot mit Hausa-Ajami, Mende und Lepcha.

## 1. Ablageort

- Status: bestätigt
- Entscheidung: Die Hilfeseiten liegen unter `docs/help/`.
- Hinweis: Die Schreibweise "DOCS/help" im Ursprungstext von #136 wird damit zu `docs/help` (der Ordner `docs` existiert im Repo klein geschrieben).

## 2. Erzeugung der Tabelle

- Status: bestätigt
- Entscheidung: Die Tabelle der Umwandlungen wird per Skript aus dem Quellcode erzeugt.

## 3. Sprachen

- Status: bestätigt
- Entscheidung: Die Seiten erscheinen auf Deutsch und Englisch. Der Aufbau soll weitere Sprachen später ermöglichen.

## 4. Verlinkung aus der App

- Status: bestätigt
- Entscheidung: Im Pilot werden die Seiten nicht aus der App verlinkt, sondern nur aus der README.

## 5. Widersprechende Quellen

- Status: bestätigt
- Entscheidung: Für die Tabelle gilt der Quellcode (was die App tatsächlich tut). Für den Hintergrund stehen Wikipedia und Omniglot nebeneinander, bei Abweichungen mit Hinweis auf der Seite.

## 6. Ordnerstruktur nach Sprache und Region

- Status: bestätigt (Variante B)
- Entscheidung: Oberster Ordner ist die Sprache, darunter folgt die Region, darunter die Seite der Schrift. Beispiel: `docs/help/de/suedasien/lepcha.md` und `docs/help/en/suedasien/lepcha.md`.
- Regionsordner (bestätigt): Die Ordnernamen sind kleingeschriebene ASCII-Namen mit Bindestrich und stehen im Skript als feste Zuordnung zu den Regionen in `REGIONS` (`src/34-regions.js`).

| Region in der App | Ordnername |
|---|---|
| Osteuropa | `osteuropa` |
| Wolga und Ural | `wolga-und-ural` |
| Balkan und Südeuropa | `balkan-und-suedeuropa` |
| Historisches Europa | `historisches-europa` |
| Kaukasus | `kaukasus` |
| Naher Osten | `naher-osten` |
| Sibirien | `sibirien` |
| Zentralasien | `zentralasien` |
| Ostasien | `ostasien` |
| Südasien | `suedasien` |
| Südostasien | `suedostasien` |
| Afrika | `afrika` |
| Nordamerika | `nordamerika` |

## 7. Hinweise der App

- Status: bestätigt
- Entscheidung: Das Skript liest zusätzlich zur Tabelle die Hinweise (Notes) der App aus.

## 8. Hinweise nur in einer Sprache

- Status: bestätigt (Variante A)
- Entscheidung: Die Hinweise der App liegen nur auf Deutsch vor. Die englische Seite übernimmt den deutschen Hinweistext unverändert und trägt oben den Vermerk "Notes available in German only".

## 9. Prüfzeichenfolgen und Ziffern

- Status: bestätigt
- Entscheidung Lepcha: Cluster (`kl`, `gl`, `pl`, `fl`, `bl`, `ml`, `hl`) werden mit nachgestelltem `a` geprüft und stehen als `kla`, `gla` usw. in der Tabelle, weil die App sie nur vor einem Vokal als eigenes Zeichen schreibt.
- Entscheidung Hausa Ajami: Konsonanten stehen blank in der Tabelle (ohne Fatha und ohne Sukun). Der Wert stammt aus der Map im Quellcode. Die Vokale stammen weiter aus der Umwandlung.
- Entscheidung Ziffern: Eingaben, die nur aus Ziffern bestehen, stehen in einer eigenen Tabelle nach den Buchstaben.
- Bezug: Diese Festlegungen ergänzen Entscheidung 2 und 5. Die Tabelle bleibt aus dem Quellcode abgeleitet, zeigt aber nicht in jeder Zeile die unmittelbare Ausgabe von `convert()` für die Eingabe allein.

## Offen

- Keine.
