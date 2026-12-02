# Chinalugisch (kjj), Kyrillisch nach Dešeriev

Stand: 2026-12-02. Status: Entwurf. Issue #126 (Meilenstein 1.8.4). Vorläufig nur die kyrillische Variante.

## Auftrag und Ist-Stand

Auftrag des Nutzers (2026-12-02): „Wir verwenden das Alphabet von Dešeriev. Beschlossen“. Gelesen am 2026-12-02: `src/33a-cyrillic-v65.js` (Blob `63ee41d`); dort gibt es bereits `kjj` („Chinalugisch (Kyrillisch)“). Die Ergänzung ist ein Umbau dieses Schemas. Nicht gelesen: übriger Code, Tests, Hilfeseiten.

## Entscheidungen Vokale

| Nr. | Frage | Antwort | Status | Datum |
|-----|-------|---------|--------|-------|
| K0 | Welches kyrillische Alphabet? | Dešeriev (1959); Liste nach Wikipedia en, 74 Buchstaben laut Quelle, beim Nachzählen 75 Einträge. Zuordnung Liste = Dešeriev ist aus dem Zusammenhang erschlossen | bestätigt | 2026-12-02 |
| K1 | Was geschieht mit yo, yu, ya (Ё, Ю, Я)? | Sie entfallen (Antwort des Nutzers: „ja, sie sollen entfallen“) | bestätigt | 2026-12-02 |
| K2 | Eingabe der Nasalvokale | Beides: `a~`, `e~`, `i~`, `o~`, `u~`, `ə~` und die Latein-Zeichen `ã` usw.; Ausgabe Buchstabe plus U+0303 (а̃, е̃, и̃, о̃, у̃, ә̃) | bestätigt | 2026-12-02 |
| K3 | Аь und Ә | getrennt: `ae`/`ä` → аь, `ə` → ә; ebenso oe/ö → оь, ue/ü → уь | bestätigt | 2026-12-02 |
| K4 | Nasalformen von Аь, Оь, Уь | Keine. Grund: nicht in der Liste, Ә̃ ist der nasale Partner von /æ/; Länge wird nicht eingegeben | bestätigt (Ja auf den Vorschlag) | 2026-12-02 |
| K5 | Taste `'` | bleibt als ь erhalten und gilt zusätzlich in Konsonantenkombinationen; Einzelheiten bei den Konsonanten | bestätigt (Einzelheiten offen) | 2026-12-02 |

## Quellen und Lesestand

- Omniglot, Khinalug (https://www.omniglot.com/writing/khinalug.htm): Text vollständig; Kyrilltabelle nicht lesbar (vermutlich Bild).
- Wikipedia en, Khinalug language: vollständig.
- Wikipedia ru, Хиналугский язык: vollständig (Alxas 1991, 51 Buchstaben).
- Wikipedia de, Chinalugische Sprache: vollständig, ohne Alphabet.
- Starling, Swadesh-Listen (https://starlingdb.org/new100/kjj.pdf): vollständig; Zuordnung Schreibung zu Laut.
- Wikipedia en, Schwa with tilde: Suchausschnitt.
- Evertype (khinalug.pdf): nur Ausschnitt, Zeichensatz kaputt.
- Kibrik et al. 1972, Kibrik 1994, Dešeriev 1959: nicht gelesen.

## Offene Punkte

- Konsonanten: einfache Buchstaben, Verbindungen, Palochka (Ӏ U+04C0 oder ӏ U+04CF), Doppelungen, Labialisierung mit в, Einzelheiten zu `'`.
- Omniglot-Kyrilltabelle vom Nutzer erbeten.
- Beispieltexte und Hinweise (EXAMPLES, NOTES) für kjj prüfen.
