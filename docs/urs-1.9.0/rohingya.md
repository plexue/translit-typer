# Rohingya: Hanifi und arabische Schrift (Entwurf)

Stand: 05.12.2026. Issues #253 (Hanifi) und #254 (Arabisch), Meilenstein 1.9.0. Status je Zeile: Entwurf, bestätigt oder Annahme. „Bestätigt“ gilt nur nach ausdrücklicher Bestätigung durch den Nutzer.

Zeichentabellen: `rohingya-zeichenliste.md`. Fragen und Widersprüche: `rohingya-fragen.md`.

## Quellen und Lesestand

| Quelle | Lesestand |
|---|---|
| [Unicode-Tafel Hanifi Rohingya (Version 18.0)](https://www.unicode.org/charts/PDF/U10D00.pdf) | vollständig |
| [Wikipedia en: Hanifi Rohingya script](https://en.wikipedia.org/wiki/Hanifi_Rohingya_script) | vollständig |
| [Wikipedia en: Rohingya language](https://en.wikipedia.org/wiki/Rohingya_language) | vollständig |
| [r12a: Hanifi Rohingya orthography notes](https://r12a.github.io/scripts/rohg/rhg.html) (Stand 06.10.2026) | vollständig |
| [Omniglot: Hanifi Rohingya](https://www.omniglot.com/writing/hanifi.htm) | Ausschnitt (Text gelesen; Zeichentabelle als Excel und PDF nicht gelesen) |
| [Omniglot: Rohingya](https://www.omniglot.com/writing/rohingya.htm) | Ausschnitt (Tabellen für Arabisch und Latein nicht im Text; nur die Hinweise gelesen) |
| [Endangered Alphabets: Hanifi Rohingya](https://www.endangeredalphabets.net/alphabets/hanifi-rohingya/) | vollständig |
| [Polytranslator: Hanifi Rohingya Alphabet](https://www.polytranslator.com/alphabet/hanifi-rohingya/) | vollständig (nicht bewertete Quelle) |
| [Rohingyalish Book 1 (Rohingya Language Foundation)](https://www.rohingyalanguage.com/wp-content/uploads/2016/02/3-RohingyalishBook-1-April-2014-Rev-4-reduced-size.compressed-twice.pdf) | Ausschnitt (Alphabet- und Vokalseiten) |
| [IOM Rohingya Dictionary: Einleitung (Rohingyalish, Hanifi, Fonna)](https://rohingyadictionary.org/intro) | Ausschnitt (Einleitung, Zuordnungstabelle und Verbtabelle gelesen; die Wörterbucheinträge selbst nicht gelesen; nicht bewertete Quelle) |
| [abahziz0/rohingya-tools (GitHub)](https://github.com/abahziz0/rohingya-tools) | Ausschnitt (nur README; die Regeln im Ordner `converter/` nicht gelesen, Abruf fehlgeschlagen) |
| Omniglot-PDF der Zeichentabelle, Wikipedia de: Rohingya, writingsystems.info, rohingyahub.org | nicht gelesen (Abruf fehlgeschlagen) |
| languages.fandom.com | nicht gelesen (kein Treffer auf dieser Domain) |
| eurphon.info | nicht gelesen (kein Treffer) |
| find.bible, rohingya.co | nur Suchausschnitt, nicht gelesen |

## Ist-Stand

- Eine Rohingya-Id wurde in `src/34-regions.js` (Grundliste) und `src/35-scriptgroups.js` nicht gefunden (beide Dateien gelesen). Die übrigen Dateien in `src/` sind nicht auf Inhalte durchsucht.
- `docs/urs-1.8.5/arabisch-schema.md` (Stand 03.12.2026) ist gelesen und wird für Rohingya nicht als Grundlage verwendet (R2).
- Schriftart Hanifi: Noto Sans Hanifi Rohingya (laut Omniglot, Wikipedia und r12a; r12a nennt zusätzlich Rohingya Noories One). Schriftart für die arabischen Zusatzzeichen: offen.

## Entscheidungen

| Nr. | Entscheidung | Status | Datum |
|---|---|---|---|
| R1 | Rohingyalish (Latein mit á, ç, ñ) ist die Grundlage der Eingabe für Hanifi. Einzelheiten klären wir beim Durchgehen der Tabelle. | bestätigt | 05.12.2026 |
| R2 | Rohingya-Arabisch hat dieselbe Grundlage (Rohingyalish), nicht das Arabisch-Schema aus #205, weil die Sprache grundverschieden von Arabisch ist. | bestätigt | 05.12.2026 |
| R3 | Der Buchstabe VA (U+10D1C, laut Unicode nicht mehr in Gebrauch) wird aufgenommen. Ob als Variante, klären wir bei der Tabelle. | bestätigt (Aufnahme), Variante offen | 05.12.2026 |
| R4 | Tonzeichen wie bei Wikipedia: á, áa, aá. | bestätigt | 05.12.2026 |
| R5 | Beide Schriften kommen in vorhandene Gruppen. | bestätigt | 05.12.2026 |
| R6 | Hanifi: Schriftgruppe „Weitere Schriften“. Arabisch: Schriftgruppe „Arabische Schrift“. Beide: Region „Südasien“. | bestätigt (Vorschlag freigegeben) | 05.12.2026 |
| R7 | Die Zeichentabelle zeigt Hanifi und Arabisch parallel, mit IPA. | bestätigt | 05.12.2026 |
| R8 | F4: Die Eingaben `w` und `v` ergeben beide WA (U+10D16) und im Arabischen و. `w` gilt als Hauptform, `v` als zugelassene Eingabe (Lehnwörter). IPA /ʋ/ und /v/. | bestätigt (Variante A) | 05.12.2026 |
| R9 | F5: Latein `o` ergibt O (U+10D21), `ou` ergibt O plus KINNA WA (U+10D17), `oi` ergibt O plus KINNA YA (U+10D19). Arabisch: `o` ◌ࣤ, `ou` ◌ࣥ. Das offene ɔ (alleinstehendes A) siehe F13. | bestätigt (Variante A); `oi` und die Zuordnung der arabischen Zeichen sind Annahme; `ou` ersetzt durch R16 | 05.12.2026 |
| R10 | Gewichtung der Quellen bei Widersprüchen, nach Art des Belegs: 1. Unicode-Tafel (nur Codepoints und Namen). 2. Belegte Texte von Schriftkundigen (IOM-Wörterbuch, Beispieltexte bei r12a und Wikipedia). 3. Beschreibende Fachquellen (r12a, Wikipedia, Omniglot, Endangered Alphabets). 4. Quellen ohne erkennbare Herkunft (Polytranslator): nur Hinweis, allein gilt eine Aussage als Annahme. 5. Automatisch erzeugte Daten (Mozilla-Lexikon, Konverter): kein Beleg. Für Arabisch gelten das IOM-Wörterbuch (Fonna) und Wikipedia, für Latein das Rohingyalish-Buch. Zwei unabhängige Texte schlagen eine Beschreibung. | Entwurf | 05.12.2026 |
| R11 | Sakin (U+10D22, Vokalunterdrückung): Die Umwandlung erzeugt es nie automatisch. Die Eingabe `^` direkt nach einem Konsonanten setzt es (Beispiel `ot^` ergibt 𐴀𐴡𐴃𐴢). Beim Rückweg (Hanifi nach Latein) wird es ignoriert. Das arabische Sukun prüfen wir nach Abschluss von Hanifi. Ob die vorhandene Engine (`^` als Virama in den Brahmi-Schriften) für Hanifi taugt, ist nicht geprüft. | bestätigt (Variante A, Eingabe `^` gewünscht) | 05.12.2026 |
| R12 | Hanifi hat keinen inhärenten Vokal: Konsonantenzeichen sind reine Konsonanten. Die Umwandlung fügt nie einen Vokal ein; ein Konsonant ohne Vokalbuchstaben in der Eingabe bleibt nackt. Jeder Vokalbuchstabe der Eingabe ergibt sein Vokalzeichen hinter dem Konsonanten. Beleg: Unicode-Antrag L2/16-311R (§ 3.1) und die Beispieltexte bei Wikipedia. Widerspruch: Die frühere Fassung des Antrags (L2/15-278R) nennt einen inhärenten Vokal /ɔ/. Offen bleiben der Träger A (F12, erledigt durch R15), das alleinstehende A und ɔ (F13, erledigt durch R17), `ou` (R9, ersetzt durch R16) und Doppelvokale. | bestätigt | 05.12.2026 |
| R13 | Doppelvokale (Hanifi): Länge und Betonung stehen über die Tonzeichen, nicht über wiederholte Vokalzeichen. Waagerechte Länge ohne Akut (`aa`, `ee`, `ii`, `oo`, `uu`) ergibt ein einzelnes Vokalzeichen ohne Marke. `á` ergibt Vokal plus Harbai (U+10D24), `áa` Vokal plus Tela (U+10D25), `aá` Vokal plus Tana (U+10D26), gemäß der Wikipedia-Tabelle. Rückweg (Hanifi nach Latein): Es entsteht nie `aa`; der Unterschied zwischen `a` und `aa` geht verloren. Belege: Wikipedia (Tabelle und Sprachseite), Unicode-Antrag L2/16-311R (§ 4.3, § 4.6), r12a, IOM-Wörterbuch (`zaa` als 𐴎𐴝). Offen: F14, das Tonzeichen für ein einzelnes `á` (r12a und IOM-Wörterbuch schreiben U+10D25, die Wikipedia-Probe U+10D24), `oou` und `ou` (R9). Arabisch folgt nach Abschluss von Hanifi. | bestätigt (Variante A) | 05.12.2026 |
| R14 | F14: Ein einzelnes `á` ergibt Harbai (U+10D24, 𐴤), wie in der Wikipedia-Tabelle. `áa` ergibt Tela (U+10D25), `aá` ergibt Tana (U+10D26). Rückweg: Nur Harbai ergibt `á`, Tela ergibt `áa`. Hinweis: r12a und das IOM-Wörterbuch schreiben für ein einzelnes betontes á oft Tela; solche Texte werden beim Rückweg als `áa` gelesen. | bestätigt (Variante A) | 05.12.2026 |
| R15 | F12: Der Träger A (U+10D00, 𐴀) wird automatisch ergänzt: am Wortanfang vor einem Vokalzeichen und vor jedem nicht-ersten Vokal einer Vokalfolge im Wort. Die Eingabe enthält keinen eigenen Buchstaben für den Träger. Rückweg (Hanifi nach Latein): Der Träger vor einem Vokalzeichen entfällt. Belege: r12a, Zahlnamen in der Zeichenliste (`ek` als 𐴀𐴠𐴑). Arabisch (Annahme): ا als Träger nach derselben Regel. Offen bleiben das allein stehende A und ɔ (F13, erledigt durch R17) und eine belegte Vokalfolge im Wort. | bestätigt (Variante A), Arabisch Annahme | 05.12.2026 |
| R16 | V2/F5, Halbvokale: In Hanifi ergeben `o` und `ou` dasselbe Zeichen O (U+10D21, 𐴡). `ou` ist in Rohingyalish ein einzelner Vokal. In Arabisch bleiben `o` (◌ࣤ) und `ou` (◌ࣥ) getrennt. `w` und `y` sind immer die Konsonanten WA (U+10D16) und YA (U+10D18). Die Halbvokale kommen aus den Vokalbuchstaben `i` und `u`: Vokal plus `i` ergibt Vokal plus KINNA YA (U+10D19), Vokal plus `u` ergibt Vokal plus KINNA WA (U+10D17). Belegt sind `ai`, `ei`, `oi` und `ui`; `au`, `eu` und `iu` sind ein Alias nach G2. Ausnahmen: `ou` ergibt O, `ii` und `uu` ergeben ein einzelnes Vokalzeichen (R13). Ein Trenner `\` oder `+` (`trenner-plus.md`) zwischen den Vokalen trennt sie (`a\i` ergibt zwei Vokale mit Träger nach R15). Rückweg: 𐴗 ergibt `u`, 𐴙 ergibt `i`, 𐴡 ergibt `o`. Die Zahl `dui` steht in den Quellen mit YA (𐴊𐴟𐴘), die Regel ergäbe KINNA YA; die Abweichung bleibt vermerkt. Ersetzt in R9 den Teil zu `ou`. | bestätigt (Variante B für `ou`, Alias `au`/`eu`/`iu`); Rückweg und `ui` Annahme | 05.12.2026 |
| R17 | F13: Die Eingabe erzeugt nie ein nacktes 𐴀 (U+10D00 ohne folgendes Vokalzeichen); 𐴀 steht nur als Träger nach R15. Latein `o` ergibt 𐴡 (R9, R16). Rückweg (Hanifi nach Latein): Ein 𐴀 ohne folgendes Vokalzeichen ergibt `o`; nach r12a ist das der Wert ɔ. Belege: r12a, Wikipedia (𐴀 /ɔ/, /ʔ/), Rohingyalish (`o` = /ɔ/). Abweichung: Polytranslator führt 𐴀 nur als stummen Träger; die Aussage des Unicode-Antrags (V7) ist nicht neu gelesen. Arabisch (Annahme): ا ohne folgendes Vokalzeichen ergibt im Rückweg `o`. | bestätigt (Variante A), Arabisch Annahme | 05.12.2026 |
| R18 | F9: Ein verdoppelter Konsonantenbuchstabe der Eingabe (`kk`, `tt`, `gg`, `bb`) ergibt Konsonant plus Tassi (U+10D27, 𐴧). Reihenfolge: Konsonant, Tassi, Vokalzeichen, Tonzeichen (`ggú` ergibt 𐴒𐴧𐴟𐴤). Rückweg (Hanifi nach Latein): Tassi ergibt den verdoppelten Konsonantenbuchstaben. Sakin kommt nie automatisch dazu (R11); `bb` am Wortende ergibt 𐴁𐴧. Konsonantenhäufungen aus verschiedenen Buchstaben bleiben eine einfache Folge ohne Tassi. Belege: r12a, Wikipedia (Beispieltext `beggun`), Polytranslator (`bba`, `ekkán`). Widerspruch: Die Quellen ordnen Tassi, Vokal und Tonzeichen verschieden an. Wikipedia-Probe und Polytranslator setzen das Tonzeichen nach dem Vokal, das r12a-Beispiel direkt nach Tassi vor dem Halbvokal. Es gilt R13 (Tonzeichen nach dem Vokal); die Darstellung gehört zu F11. Annahmen: Digraphen werden als Ganzes verdoppelt (`chch`, `khkh`, `thth`, `ngng`, `nyny`); bei `kkk` bildet sich ein Paar von links, der Rest bleibt einzeln; Arabisch: Schadda (U+0651) entspricht Tassi. | bestätigt (Variante A); Digraphen, `kkk` und Arabisch Annahme | 05.12.2026 |

## Offene Punkte

- Zeichentabelle durchgehen (Hanifi und Arabisch), danach Link zum Bearbeiten auf GitHub.
- Widersprüche und Fragen: `rohingya-fragen.md`.
- Ids, Schemadateien in `src/`, Beispiele (genau drei), Hinweise, Tests: erst nach bestätigter Tabelle. Code und Tests brauchen eine eigene Bestätigung.
- Links (de/en, Omniglot) zu languages.fandom.com und eurphon.info: einfügen, wenn vorhanden.
