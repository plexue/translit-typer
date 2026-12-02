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

## Offen

- Wie die Sprachen technisch getrennt werden (eine Datei je Sprache oder Unterordner), ist nicht entschieden.
- Ob das Skript Hinweise (Notes) ebenfalls ausliest oder nur die Tabellen, ist nicht entschieden.
