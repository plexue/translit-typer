# Miao (Pollard): Fragen

Datum: 2026-12-18. Issue: #616. Status: Entwurf. Nur diese Datei und `miao-pollard.md` führen offene Punkte.

## Frage 1: Widersprüche in den Quellen

Gelesen sind alle Quellen nur teilweise; der Lesestand steht in `miao-pollard.md`. Die folgenden Punkte stammen aus den gelesenen Teilen.

| Nr. | Widerspruch | Fundstellen | Vorschlag | Status |
|---|---|---|---|---|
| F1a | Entstehungsjahr: 1905 (Omniglot, de.wikipedia.org, r12a) gegen 1904 (fsymbols.com) | omniglot.com, fsymbols.com | nur im Hinweis nennen, keine Wirkung auf das Schema | Entwurf |
| F1b | Zeitraum: "ca. 1936 bis heute" (Infobox en.wikipedia.org) gegen 1905 (Omniglot) | en.wikipedia.org, omniglot.com, de.wikipedia.org | kein Widerspruch: 1905 entstanden, 1936 stabile Fassung (Neues Testament). Nur im Hinweis nennen. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1c | Sichuan Miao (Hmong Daw): heutige Sprache der Schrift (en.wikipedia.org) gegen frühere Sprache (UTN #56) | en.wikipedia.org, unicode.org UTN #56 | keine Wirkung, weil nur A-Hmao (E6) | geklärt durch E6 |
| F1d | Zahl der Töne: sieben (Southampton, nach Wang Mingji) gegen acht (r12a, Omniglot, en.wikipedia.org: A-Hmao) | Southampton soundssymbols.pdf, r12a hmd.html, omniglot.com/charts/ahmao.pdf | acht Töne. Die Töne 7 und 8 haben dieselbe Kontur wie 4 und 6 und unterscheiden sich durch Knarr- und Hauchstimme. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1e | Vierte Tonposition (unten): vier Positionen im Ahmao-Schriftsystem (Southampton) gegen "für A-Hmao nicht verwendet" (r12a) | Southampton soundssymbols.pdf, r12a hmd.html, L2/97-104 | Fassung 1936: Grundlinie plus drei unsichtbare Positionszeichen; die Position unten war früher in Gebrauch und wird für A-Hmao nicht verwendet. | geklärt (Quellenabgleich), nicht vom Nutzer bestätigt |
| F1f | Schreibung von ŋ: `ngg` (Wikipedia, Omniglot Spalte 2) gegen `ng` (Omniglot Spalte 1, ältere Umschrift) | omniglot.com/charts/ahmao.pdf, en.wikipedia.org: A-Hmao | `ng` ist der vorgenasalierte Laut (E10) | geklärt durch E10 |
| F1g | `Ad` im Namen "Ad Hmaob" endet auf U+16F90 (Schulter), obwohl `d` nach E17 U+16F91 (Kopf) verlangt; "Ndeud" im Titel "Ad Hmaob Ndeud" endet auf U+16F91 | en.wikipedia.org: Pollard script (Kopfzeile); Tao Shaohu, ABC der Pollard-Schrift (Titel); Enwall Band 2 (Lehrbuchtitel, lateinisch) | E17 bleibt; `Ad` ist eine Ausnahme. Die Ursache ist nicht belegt (möglich: Partikel oder Tonwechsel). Der Typer erzeugt für `ad` U+16F91. | Ausnahme `Ad` (Annahme; Nutzer, 2026-12-18) |
| F1h | Weitere Quellen ordnen `x` anders ein (Southampton); die Tabelle zur Fassung 1936 bei Enwall ist nicht gelesen | Southampton soundssymbols.pdf, Enwall Band 2 | Enwall ist maßgeblich (E17) | geklärt durch E17 (Nutzer, 2026-12-18) |

## Verhaltensfragen

| Nr. | Frage | Antwort oder Vorschlag | Status |
|---|---|---|---|
| F2 | Welche Sprachen? | Nur A-Hmao (`hmd`), siehe E6 | bestätigt (Nutzer, 2026-12-18) |
| F3 | Welche Fassung der Schrift? | Beide Fassungen als Varianten (E7); Standard ist 1936 (E14); archaische und Reformzeichen in eigenem Abschnitt (E15) | bestätigt (Nutzer, 2026-12-18) |
| F4 | Wie wird die Stellung des Vokalzeichens und damit der Ton eingegeben? | Pinyin-Tonbuchstaben am Silbenende, siehe E9 | bestätigt (Nutzer: Option A, 2026-12-18) |
| F5 | Eingabeprinzip: Pinyin-Zuordnung oder Unicode-Namen als Eingabe? | Pinyin-Latein, siehe E8 | bestätigt (Nutzer, 2026-12-18) |
| F6 | Welche Schriftart zeigt den Block? | Noto Sans Miao, siehe E18. Der Layouttest der Positionszeichen steht aus. | bestätigt (Nutzer: Option A, 2026-12-18) |
| F7 | Kommen Ziffern in die Zeichenliste? | Keine eigenen Ziffern, siehe E13 | bestätigt (Nutzer, 2026-12-18) |
| F8 | Wie sind Zeichen außerhalb der BMP im Code zu schreiben und besteht `tests/ascii.test.js`? | `\uXXXX` bis U+FFFF, `\u{X...}` darüber, siehe E19. Der Test prüft nur ASCII. | bestätigt (Nutzer, 2026-12-18) |
| F9 | Einzelheiten der Pinyin-Eingabe: (a) j, q, x gegen zh, ch, sh; (b) Pinyin-Version; (c) Silbengrenzen und Kollision von x als Anlaut und Tonbuchstabe | (a) E11, (b) E10, (c) E12 | bestätigt (Nutzer: (a) Option A, (b) "Ja, der Vorschlag für b gilt", (c) Option A; 2026-12-18) |
| F10 | Was ergibt eine Silbe ohne Tonbuchstaben? | Sie gilt als `d` (Ton 3), siehe E16 | bestätigt (Nutzer: Option A, 2026-12-18) |
| F11 | Welches Positionszeichen (1936) und welches Tonzeichen (1988) gehört zu welchem Tonbuchstaben? | Siehe E17. Maßgeblich ist Enwall Band 2 (Reform 1949/50); weitere Quellen hunterwb und EKI; Southampton ordnet `x` anders ein (F1h). | bestätigt (Nutzer: Option A; Enwall maßgeblich: Nutzer, 2026-12-18) |
| F12 | Welcher Buchstabe erscheint in der Rückrichtung der Fassung 1936? | entfallen: Der Typer wandelt nur in die Schrift um, es gibt keine Rückrichtung | entfallen (Nutzer, 2026-12-18) |
| F13 | Was ergibt `hx` in der Fassung 1936? | Dasselbe Zeichen wie `h`, siehe E21 | bestätigt (Nutzer: Option A, 2026-12-18) |
| F14 | Was ergibt `nr` in der Fassung 1936? | Dasselbe Zeichen wie `n`, siehe E22 | bestätigt (Nutzer: Option A, 2026-12-18) |
| F15 | Was ergeben `r` und das Lehnwortzeichen 𖼵? | `r` ergibt 𖼻, `rr` ergibt 𖼵, siehe E23 | bestätigt (Nutzer: Option A für `rr`, 2026-12-18) |
| F16 | Widersprüche in den Zeichen der Fassung 1936: (a) `ang` 𖽘: hunterwb und ru.wikipedia nennen es für 1936, r12a nennt es als Zusatz von 1988; (b) `ie`: r12a nennt 𖽡𖽝 für 1936 und 𖽦 für 1988, ru.wikipedia führt beide für 1936; (c) 𖼨 (ɣ): ru.wikipedia führt es unter den Initialen von 1936, r12a gibt für `hx` 𖼦 an | Die Zeichenliste folgt bei `ang` hunterwb und ru.wikipedia, bei `ie` und `hx` r12a | Entwurf (nicht entschieden) |
| F17 | Welche Schreibung und welche Verteilung hat der Reim [z̩] (𖽵 und 𖽷), und welche Schreibung hat [ei] (𖽺)? Das EKI schreibt [z̩] in der einfachen Schreibung als `i` und [ei] als `ai` | Die zehn übrigen Reime stehen als Annahme in der Zeichenliste (Nr. 73 bis 82; `an`, `ing`, `uo`, `ua`, `ui` nach EKI, `ei`, `un`, `uang`, `ou`, `eng` nach Hanyu Pinyin). [z̩] fehlt, bis die Verteilung belegt ist; `ei` ist ein Vorschlag ohne Beleg für A-Hmao | teilweise erledigt (Annahme; Nutzer: "Leite die Reime aus den Pinyin-Regeln ab", "Übernehme die zehn Reime in die Zeichenliste", 2026-12-18); [z̩] und `ei` offen |
| F18 | Beispiele: ZL-B10 verlangt zwei bis drei je Zeile, die Liste hat ein bis zwei, und die Pollard-Schreibung der Beispiele ist aus Regeln abgeleitet | Weitere Beispielwörter in Quellen mit Pollard-Text und lateinischer Parallele suchen; bis dahin bleibt der Status "Annahme" | offen |
