# Ketisch (Kyrillisch), Entscheidungen

Stand: 2026-12-12. Status: Entwurf. Issue: #533. Branch: `docs-urs-ketisch`.
Einträge sind Entwurf oder Annahme, außer wo "bestätigt" steht.

## Ist-Stand (Schema)

Ein Schema für Ketisch ist nicht belegt. Die Codesuche nach dem Namen blieb am 2026-12-12 ohne Treffer; `src/` und die Hilfeseiten sind nicht gelesen.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 39 Zellen der Alphabettabelle in Wikipedia (en) und (de): 38 Buchstaben plus ʼ (Glottalisierung). Zeichenliste siehe `ketisch-zeichenliste.md` | Annahme | 2026-12-12 |
| E2 | Ordnername | `ketisch`. Schema-ID und Hilfeseite stehen noch nicht fest (O2 in `urs-ordner.md` ist selbst Entwurf) | Annahme | 2026-12-12 |
| E3 | Spalten der Zeichenliste | Nach Z1 in `urs-zeichentabellen.md` | bestätigt (Nutzer: "Ja, nutz Spalten nach Z1 für Ketisch") | 2026-12-12 |
| E4 | Spalte Latein | Phonemische Umschrift der Wikipedia (en). Die Zuordnung je Zeichen ist Annahme; mehrere Zeichen teilen sich ein Latein-Zeichen (Г und К `k`, Ӄ und Ӷ `q`, Б, В und П `b`, О und Ө `o`, Ъ und Ә `ə`). Lehnbuchstaben ohne Phonem in der Quelle: "-" | bestätigt (Nutzer: "Nimm die Wikipedia-Umschrift für die Spalte"); Zuordnung Annahme | 2026-12-12 |
| E5 | Eingabe | Offen; die Zeichenliste führt "-", bis ein Schema gelesen oder entschieden ist. Siehe `ketisch-fragen.md` | Entwurf | 2026-12-12 |
| E6 | Beispiele | Echte, belegte Wörter nach B10 und B11 (`urs-beispiele.md`; B11 ist noch Entwurf). Quellen stehen im Kopf der Zeichenliste. Umschrift nur dort, wo die Quelle sie liefert | Entwurf | 2026-12-12 |
| E7 | Artikel 1 der Menschenrechtserklärung | Keine Übersetzung gefunden. Es gilt BT6 in `urs-beispieltexte.md`; die Schrift gehört in Issue #362 | Annahme | 2026-12-12 |

## Quellen (Lesestand)

| Quelle | Stand |
|---|---|
| Wikipedia (en), Ket language | Ausschnitt (Orthografie vollständig, Seite nach Fußnote 20 abgeschnitten) |
| Wikipedia (de), Ket (Sprache) | vollständig |
| Omniglot, Ket | Seite vollständig; die Excel-Tabelle nicht gelesen |
| EURPhon, Ket (Kellog) | vollständig |
| Mercator-Wiki, Ket in Russia | vollständig |
| aktadaskavet.ru (Wörterbücher), Wiktionary-Anhang Ket-Russisch, Thematisches Wörterbuch, siberian-lang.iling-ran.ru | Ausschnitt (nur Treffer der Suche) |
| Hamburger Ket-Wörterbuch (inel.corpora.uni-hamburg.de) | nicht gelesen (nur Überschrift) |
| Fandom (languages.fandom.com) | nicht abrufbar, nicht gelesen |
| Karger 1934 | nicht gelesen |
| Schema und Hilfeseite | nicht gelesen |

## Hinweise

- Widerspruch in den Quellen: Wikipedia zeigt 39 Zellen, das Mercator-Wiki nennt für das Alphabet von 1986 32 Buchstaben (E. Kreinovič). Omniglot nennt G. K. Verner und G. H. Nikolaeva als Urheber der 1980er.
- Varianten: Beispieltexte schreiben ң und қ, wo die Tabelle ӈ und ӄ hat.
- Apostroph: Die Tabelle nutzt ʼ (U+02BC), Wikipedia (de) ’, die Wörterbücher ’ oder `'`.
- IPA stammt aus der Tabelle in Wikipedia (en). Für Ж, З, Ф, Ц, Ч, Ш und Щ nennt sie keinen Lautwert; IPA dort nach Z4 als Annahme.
- Töne stehen in der Wikipedia-Umschrift als Akzente über dem Wort, nicht je Buchstabe, und sind nicht in der Spalte Latein.
- Andere Latein-Praktiken: Das lateinische Alphabet der 1930er (37 Buchstaben nach Wikipedia (en); Urheber N. K. Karger nach Omniglot, die Gleichsetzung beider Angaben ist Annahme) ist nicht übernommen, weil keine Zuordnung zu den kyrillischen Zeichen belegt ist. Das Lautwörterbuch (siberian-lang.iling-ran.ru) schreibt хыль als `hylʼ` (y und ʼ statt ɨ und ʲ); auch das ist nicht übernommen.
- Dialekte: Die Wörterbücher mischen Dialekte; der Wiktionary-Anhang beruht auf dem südlichen.

## Offene Punkte

Siehe `ketisch-fragen.md`.
