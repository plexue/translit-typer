# Laotisch

Stand: 2026-12-25. Status: Entwurf. Issues: #669, #814. Meilenstein: keiner.

Schema-Id: `lo` (vorhanden, Rota).
Verwandte Themen: `docs/urs/thai/`.

## Ist-Stand

Auf main (0948a38): Schema `lo`, Typ `rota`, `src/03-thai-lao.js` (Blob 14dc2a0a). Tests und Hilfetexte nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| LA-E1 | Wird die Schrift aufgenommen? | Ja, als neue Schrift. | Annahme (Vorschlag von Perplexity, Auftrag des Nutzers) | 2026-12-19 |
| LA-E2 | Worauf beruht die Eingabe von `lo`? | Die Eingabe von `lo` wird auf Grundlage der Thai-Paiboon-Eingabe (`thp`, thai.md E33) umgebaut; Regeln aus thai.md dienen als Vorlage, soweit sie für Lao passen. | bestätigt (Nutzer) | 2026-12-25 |
| LA-E3 | Gibt es ein Wörterbuch? | Kein Wörterbuch; es gelten allein die Silbenregeln. | bestätigt (Nutzer) | 2026-12-25 |
| LA-E4 | Wie arbeitet die Ton-Automatik? | Wie bei `thp` (E10, E28, E37): Tonziffer oder Akzent wird eingegeben, das Tonzeichen setzt das Programm nach Konsonantenklasse. Zahl der Töne und Ziffern offen bis zur Quellenlesung. | Annahme (abgeleitet aus LA-E2) | 2026-12-25 |

## Hinweise

- Die Schrift ist mit dem Thai verwandt; die Regeln des Thai-Schemas könnten als Vorlage dienen (Annahme, nicht belegt).
- Eine Zeichenliste (`laotisch-zeichenliste.md`) entsteht erst, wenn die Quellen gelesen sind.

## Offene Punkte

- Quellen nach ZL-B12 (Wikipedia, Omniglot, Unicode-Block, Noto-Schriftart) nicht gelesen.
- Fragen: `laotisch-fragen.md`.
- Verbleib der Rota-Belegung neben der Paiboon-Eingabe.
- Umfang "Official system" (#814).
- Zahl der Töne; Quellen nach ZL-B12 nicht gelesen.
- LA-E1 nennt "neue Schrift", #669 führt `lo` als Bestandssystem.
