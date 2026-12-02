# Entscheidungen zu Hilfeseiten (#136)

Datum: 2026-12-02

Bezug: Issue #136 "Hilfeseiten", Meilenstein 1.8.5. Pilot mit Hausa-Ajami, Mende und Lepcha.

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
- Annahme (nicht bestätigt): Die Ordnernamen der Regionen werden ohne Umlaute geschrieben (z. B. `suedasien`). Die Regionen richten sich nach `REGIONS` im Quellcode.

## 7. Hinweise der App

- Status: bestätigt
- Entscheidung: Das Skript liest zusätzlich zur Tabelle die Hinweise (Notes) der App aus.

## Offen

- Genaue Schreibweise der Regionsordner (siehe Annahme in 6).
- Wie das Skript mit Schriften umgeht, deren Hinweise nur in einer Sprache vorliegen.
