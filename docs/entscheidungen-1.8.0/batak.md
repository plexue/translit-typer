# Batak (Toba), Entscheidungen Version 1.8.0

Stand: 2026-11-29. Teil 3 von 4 (Brahmi-Schriften).
Schema-ID: `bbc` (ISO 639-3 für Toba-Batak). Region: Südostasien. Schriftgruppe: Indonesische Schriften.
Umsetzung: `src/22a-batak.js` (Daten für den `nusa`-Konverter), `src/40f-texts-batak.js`, `tests/batak.test.js`. Der Konverter `convertNusa` in `src/22-nusantara.js` bleibt unverändert.
Quellen: r12a (Batak orthography notes v32, Stand 27. April 2026), Wikipedia (Batak script), Unicode-Zeichendatenbank (Block U+1BC0 bis U+1BFF, Unicode 15.0), TODO-1.8.0.md.

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|-----|-------|--------------|--------|-------|
| 1 | Konverter | bestehender `nusa`-Konverter, neue Datenzeile `NU_DATA.bbc` | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 2 | `h` und `k` | beide ᯂ (Plan); die Kongressform von 2022 (ᯄ für ha, ᯄ᯦ für ka) kommt später | bestätigt | 2026-11-29 |
| 3 | `nd` und `mb` | keine eigenen Buchstaben (die gibt es laut r12a nur im Karo); `nd` ist n mit Pangolat + d, `mb` ist m mit Pangolat + b | bestätigt (ändert den Plan) | 2026-11-29 |
| 4 | Vokal e | `e`, `é`, `è`, `ê` ergeben alle ᯩ (EE, U+1BE9); das Pepet-Zeichen ᯧ gehört zum Karo, ᯨ zum Pakpak | bestätigt (ändert den Plan) | 2026-11-29 |
| 5 | Anfangsvokale | `i` und `u` ergeben ᯤ und ᯥ; `e` und `o` ergeben ᯀ plus Vokalzeichen | bestätigt | 2026-11-29 |
| 6 | Fremdlaute | `f v` → p (ᯇ), `z` → j (ᯐ), `q` → k (ᯂ) (so auch bei Aksharamukha), `c` → ᯚ᯦ (Mandailing-Schreibung, sa + Tompi), `x` unverändert | bestätigt | 2026-11-29 |
| 7 | `ng` und `h` am Silbenende | ᯰ und ᯱ (Plan); alle anderen Konsonanten ohne Vokal bekommen Pangolat ᯲ | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 8 | `t` | ᯖ (SOUTHERN TA), nach r12a und Kongress | Annahme aus r12a, nicht beantwortet | 2026-11-29 |
| 9 | Ziffern und Satzzeichen | unverändert; es gibt keine Batak-Ziffern, Wörter stehen mit Leerzeichen | bestätigt (TODO-1.8.0.md) | 2026-11-29 |
| 10 | Tabellen 1 bis 3 | wie unten | bestätigt (227/227 Tests, Browsertest ok) | 2026-11-29 |
| 11 | Beispiele und Hinweis | wie unten, eigene Wörter und Ortsnamen | bestätigt (227/227 Tests, Browsertest ok) | 2026-11-29 |

## Quellenlage und Abweichungen vom Plan

- Hinweis zur Quellenlage: Das Abrufwerkzeug lieferte von der r12a-Seite und vom Wikipedia-Artikel nur den Anfang. Die Aussagen unten zu `nd` und `mb` (nur Karo), zum Kongress 2022 und zu den Toba-Vokalzeichen stammen aus Suchauszügen von r12a, Wikipedia, fsymbols und Lontar. Die Buchstaben- und Vokalzeichenzuordnung bitte gegen die r12a-Seite prüfen.
- r12a: Batak wird in Silben geschrieben; die Reihenfolge im Text ist Konsonant, Vokalzeichen, Endkonsonant, Pangolat, also die gesprochene Reihenfolge. Der Konverter braucht keine Umstellung.
- Für Toba nennt r12a als Vokalzeichen ᯪ (i), ᯮ (u), ᯩ (e) und ᯬ (o). ᯧ steht für Karo, ᯨ für Pakpak. Das widerspricht der Planzeile „`e` ist das Pepet“. Entscheidung 4.
- Die Buchstaben für `nd` und `mb` (ᯢ ᯣ) sind Karo-Buchstaben. Entscheidung 3.
- r12a nennt auch den Kongress von 2022 für `h` und `k`. Der Plan bleibt (Entscheidung 2).
- Den Endkonsonanten `h` (ᯱ) kennt Toba laut r12a selbst nicht; er steht im Plan und bleibt.
- ᯤ und ᯥ stehen nach Wikipedia nur in offenen Silben; manche Handschriften schreiben dort ᯀᯪ und ᯀᯮ. Entscheidung 5 bleibt bei ᯤ und ᯥ.

## Regeln

1. `a` ist inhärent. Ein Konsonant plus Vokal ist eine Silbe: `ka` ergibt ᯂ, `ki` ergibt ᯂᯪ.
2. Ein Vokal ohne Konsonant: `a` ergibt ᯀ, `i` ᯤ, `u` ᯥ, `e` und `o` ergeben ᯀ plus Vokalzeichen.
3. Ein Konsonant ohne Vokal bekommt Pangolat ᯲. Ausnahme: `ng` und `h` hinter einer Silbe werden zu ᯰ und ᯱ. `\` davor verhindert das (`ka\ng` ergibt ᯂ, ᯝ mit Pangolat).
4. Diphthonge gibt es nicht als Zeichen: `au` und `ai` werden als zwei Vokale gesetzt (erst a, dann ᯥ bzw. ᯤ).
5. Groß- und Kleinschreibung sind gleich.
6. Alles andere (Ziffern, Satzzeichen, nicht erkannte Buchstaben wie `x`) bleibt unverändert.

## Tabelle 1: Buchstaben (mit inhärentem a)

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| p, f, v | ᯇ | PA |
| b | ᯅ | BA |
| t | ᯖ | SOUTHERN TA |
| d | ᯑ | DA |
| j, z | ᯐ | JA |
| k, q, h | ᯂ | HA |
| g | ᯎ | GA |
| s | ᯘ | SA |
| m | ᯔ | MA |
| n | ᯉ | NA |
| ng | ᯝ | NGA |
| ny | ᯠ | NYA |
| r | ᯒ | RA |
| l | ᯞ | LA |
| w | ᯋ | WA |
| y | ᯛ | YA |
| c | ᯚ᯦ | MANDAILING SA + SIGN TOMPI |
| a (Wortanfang) | ᯀ | A |
| i (Wortanfang) | ᯤ | I |
| u (Wortanfang) | ᯥ | U |

## Tabelle 2: Vokalzeichen

| Eingabe | Zeichen nach Konsonant | Unicode-Name | ohne Konsonant |
|---------|------------------------|--------------|----------------|
| a | (kein Zeichen, inhärent) | | ᯀ |
| i | ᯪ | VOWEL SIGN I | ᯀᯪ |
| u | ᯮ | VOWEL SIGN U | ᯀᯮ |
| e, é, è, ê | ᯩ | VOWEL SIGN EE | ᯀᯩ |
| o | ᯬ | VOWEL SIGN O | ᯀᯬ |

## Tabelle 3: Endzeichen

| Eingabe | Zeichen | Unicode-Name |
|---------|---------|--------------|
| ng am Silbenende | ᯰ | CONSONANT SIGN NG |
| h am Silbenende | ᯱ | CONSONANT SIGN H |
| jeder andere Konsonant ohne Vokal | ᯲ | PANGOLAT |

## Beispiele (eigene Wörter, Ortsnamen)

| Nr. | Eingabe | Ausgabe |
|-----|---------|---------|
| 1 | toba, samosir, balige, parapat, tarutung, siborongborong | ᯖᯬᯅ, ᯘᯔᯬᯘᯪᯒ᯲, ᯅᯞᯪᯎᯩ, ᯇᯒᯇᯖ᯲, ᯖᯒᯮᯖᯮᯰ, ᯘᯪᯅᯬᯒᯬᯰᯅᯬᯒᯬᯰ |
| 2 | horas, mauliate, hita, dongan, tondi, ambar, sombaon, nyaman | ᯂᯬᯒᯘ᯲, ᯔᯥᯞᯪᯀᯖᯩ, ᯂᯪᯖ, ᯑᯬᯝᯉ᯲, ᯖᯬᯉ᯲ᯑᯪ, ᯀᯔ᯲ᯅᯒ᯲, ᯘᯬᯔ᯲ᯅᯀᯬᯉ᯲, ᯠᯔᯉ᯲ |
| 3 | Sondertasten (siehe `src/40f-texts-batak.js`) | alle Tasten der Tabellen 1 bis 3, dazu `ca fa va za qa` und `ka\ng` |

## Hinweistext (unter 450 Zeichen)

Batak (Toba), Eingabe in lateinischer Schreibung. a ist inhärent; i und u am Anfang ergeben ᯤ ᯥ, e é è ê ergeben ᯩ. Ein Konsonant ohne Vokal bekommt den Pangolat ᯲; nur ng und h am Silbenende werden zu ᯰ ᯱ. h und k ergeben beide ᯂ. Fremdlaute: f v → p, z → j, c → ᯚ᯦, q → k. nd und mb sind zwei Buchstaben. \ trennt (ka\ng). Ziffern und Satzzeichen bleiben. Nicht von Muttersprachlern geprüft.

## Technik

- `src/22a-batak.js` legt `NU_DATA.bbc` und das Schema `bbc` an und wiederholt die Aufbereitung (Schlüssel, Vokaltoken, Eingabetabelle) aus `src/22-nusantara.js`, weil die Schleife dort vor der neuen Datei läuft.
- Region und Schriftgruppe trägt `src/40f-texts-batak.js` ein: `REGIONS` und `SCRIPTGROUPS` entstehen erst in `34-regions.js` und `35-scriptgroups.js`. Der erste Versuch mit den Einträgen in `22a` ergab einen ReferenceError (35 von 42 Testdateien scheiterten beim Laden); behoben in Commit `146fc9a`.
- 45 Einträge in der Eingabetabelle.
- Alle Zeichen liegen im Basisbereich (U+1BC0 bis U+1BFF).
- Schrift: Noto Sans Batak (Google Fonts, SIL OFL). Link in `index.html`, Eintrag in `style.css`; Vermerk in `NOTICE.md` kommt im letzten PR.
- Test: `npm test` meldete 227 von 227 Tests bestanden, Browsertest ok (Meldung 2026-11-29). `tests/golden.json`: 10 Zeilen hinzugefügt, 0 gelöscht. Commits `b091187`, `146fc9a`, `aa9371a`.

## Quellen

- r12a: Batak orthography notes (r12a.github.io/scripts/batk/btk.html).
- Wikipedia: Batak script.
- Unicode-Block Batak, U+1BC0 bis U+1BFF.
- Google Fonts: Noto Sans Batak (SIL OFL).

## Offene Punkte (auch in TODO.md eintragen)

- Quellen vollständig gegenlesen (r12a, Wikipedia), besonders Toba-Vokalzeichen, `nd` und `mb` und den Kongress 2022.
- Kongressform für `ka` (ᯄ᯦) und `ha` (ᯄ) später.
- Karo-, Pakpak-, Simalungun- und Mandailing-Formen (Vokalzeichen, Pangolat ᯳, Karo-Buchstaben) später.
- `x` ohne Eintrag.
- Vokalfolgen wie `au` und `ai` werden als zwei Silben gesetzt.
