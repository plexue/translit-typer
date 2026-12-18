# Tagbanwa, Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.
Alle Einträge sind Entwurf, Annahme oder offen, außer E2 und E3 (bestätigt).

## Kopf

- Schema-Id: `tbw`, Bezeichnung "Tagbanwa", in `src/21-philippine.js` (Blob `b40f060e`). Ordner: `docs/urs/tagbanwa/` (AU-O2).
- Zeichenliste: noch nicht angelegt.

## Ist-Stand (Schema, aus dem Code gelesen, nicht mit der Engine berechnet)

- 3 Vokale, 15 Konsonanteneinträge: 13 mit eigenem Buchstaben, `r` ergibt dasselbe Zeichen wie `d` (U+1767), `h` hat keine Zuordnung (die Eingabe `h` erzeugt keine Ausgabe). Vokalzeichen für `i` und `u`. Ein Endzeichen gibt es nicht: Ein Konsonant ohne folgenden Vokal entfällt.
- Aliasse, `ñ`, `e` und `o`, die Satzzeichen U+1735 und U+1736 und der Backslash verhalten sich wie bei `bay` (`docs/urs/tagalog/tagalog.md`, Ist-Stand).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 20 Zeilen: 3 Vokale (U+1760 bis U+1762), 13 Konsonanten (U+1763 bis U+1770, U+176D reserviert), 2 Vokalzeichen (U+1772, U+1773), 2 Satzzeichen (U+1735, U+1736, nach r12a); so auch Unicode 18, Codechart U+1760 und Wikipedia (en), Tagbanwa script | Annahme | 2026-12-18 |
| E2 | Ordner und Schema-Id | Ordner `tagbanwa`, Id `tbw` (`docs/urs/tagalog/tagalog.md`, E2) | bestätigt (Nutzer: "Die Ordnernamen stimmen", 2026-12-18) | 2026-12-18 |
| E3 | `ng` und `mga` als Wörter | Vollform wie in `docs/urs/tagalog/tagalog.md`, E6 | bestätigt (Nutzerauftrag, 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E4 | Endkonsonanten | Eine Form ohne Endzeichen und ohne Umschalter: Ein Konsonant ohne folgenden Vokal entfällt. Regeltyp 12 (HS-W14, Branch `docs-regeltyp-12-endkonsonant`) mit dem Parameter "Zeichen: keines". Begründung: Wikipedia (en), Tagbanwa script (Silben auf einen Konsonanten werden ohne diesen geschrieben); r12a, Aborlan Tagbanwa orthography notes (Silbenausläute werden nie geschrieben); Unicode 18, Codechart U+1760 (kein Endzeichen). Entspricht der Entscheidung bei Buhid (`docs/urs/buhid/buhid.md`, E4) | Annahme (Nutzerauftrag "kläre die Endkonsonanten", 2026-12-18; keine ausdrückliche Bestätigung) | 2026-12-18 |
| E5 | `h` und `r` | `h` erzeugt keine Ausgabe, `r` ergibt U+1767 (DA); das Schema bleibt unverändert. Beleg: r12a (13 Konsonantenbuchstaben, kein Buchstabe für `h`; U+1767 schreibt `d` und `r`, dort ausdrücklich als Annahme) | Annahme | 2026-12-18 |
| E6 | IPA | Phoneme nach r12a, Aborlan Tagbanwa orthography notes; selbständige Vokale mit vorangestelltem Kehlkopfverschluss; das Zeichen für `i` steht auch für `ɨ` und `e` | Annahme | 2026-12-18 |
| E7 | Beispielwörter | Die Wörter in den Tabellen unten sind als Beispiele für die Zeichenliste vorgesehen. Ein Wort ist in Schrift belegt (Wiktionary); die übrigen sind lateinisch belegt, ihre Schrift ist mit den Schema-Regeln berechnet. Für die Wortliste von Reid (1971) gilt: `ʔ` wird nicht geschrieben, `ɨ` wie `i` (r12a) | Annahme (Nutzer: "Übernehme die Wörter", 2026-12-18) | 2026-12-18 |

## Beispielwörter

Wörter müssen den Buchstaben nicht am Wortanfang haben (Nutzer, 2026-12-18).

### In Schrift belegt (Wiktionary, Calamian Tagbanwa)

| Wort | Bedeutung | Schrift | Status |
|---|---|---|---|
| asu (Eintrag *ohu*, IPA /ɔhu/) | Hund | ᝠᝰᝳ | Entwurf (2026-12-18) |

Die Schreibung folgt der Form *asu*, nicht der heutigen Aussprache.

### Latein belegt, Schrift berechnet

| Wort | Bedeutung | Quelle | Schrift (berechnet) | Status |
|---|---|---|---|---|
| danum | Wasser | ANU, Aborlan-Tagbanwa-Aufsatz | ᝧᝨᝳ | Entwurf (2026-12-18) |
| muran | Regen | ANU, Aborlan-Tagbanwa-Aufsatz | ᝫᝳᝧ | Entwurf (2026-12-18) |
| aku | ich | Wikipedia (en), Aborlan Tagbanwa language | ᝠᝣᝳ | Entwurf (2026-12-18) |
| ikaw | du | Wikipedia (en), Aborlan Tagbanwa language | ᝡᝣ | Entwurf (2026-12-18) |
| kita | wir (inklusiv) | Wikipedia (en), Aborlan Tagbanwa language | ᝣᝲᝦ | Entwurf (2026-12-18) |
| kami | wir (exklusiv) | Wikipedia (en), Aborlan Tagbanwa language | ᝣᝫᝲ | Entwurf (2026-12-18) |
| imu | dein | Wikipedia (en), Aborlan Tagbanwa language | ᝡᝫᝳ | Entwurf (2026-12-18) |
| namen | unser | Wikipedia (en), Aborlan Tagbanwa language | ᝨᝫᝲ | Entwurf (2026-12-18) |
| urung (ʔurung) | Nase | ABVD, Aborlan (Hussey, in Reid 1971) | ᝢᝧᝳ | Entwurf (2026-12-18) |
| gibang | links | ABVD, Aborlan | ᝤᝲᝪ | Entwurf (2026-12-18) |
| ngaran | Name | ABVD, Aborlan | ᝥᝧ | Entwurf (2026-12-18) |
| panaw | gehen | ABVD, Aborlan | ᝩᝨ | Entwurf (2026-12-18) |
| balay | Haus | ABVD, Aborlan | ᝪᝮ | Entwurf (2026-12-18) |
| iya (ʔɨyaʔ) | schamhaft | ABVD, Aborlan | ᝡᝬ | Entwurf (2026-12-18) |
| wawa (waʔwaʔ) | Kind | ABVD, Aborlan | ᝯᝯ | Entwurf (2026-12-18) |
| bagu (baʔgu) | neu | ABVD, Aborlan | ᝪᝤᝳ | Entwurf (2026-12-18) |
| dila | Zunge | ABVD, Aborlan | ᝧᝲᝮ | Entwurf (2026-12-18) |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 18, Codechart U+1760 | vollständig |
| Wikipedia (en), Tagbanwa script | Ausschnitt |
| r12a, Aborlan Tagbanwa orthography notes | Ausschnitt |
| Omniglot, Tagbanwa | Ausschnitt (Beispieltext nur als Verweis) |
| Wikipedia (en), Aborlan Tagbanwa language | Ausschnitt |
| Wiktionary, Calamian Tagbanwa (Eintrag *ohu*) | Ausschnitt |
| ANU, Co-Existent Aspect-Marking Phenomena in Aborlan Tagbanwa | Ausschnitt |
| ABVD, Tagbanwa Aborlan Dialect (Hussey in Reid 1971) | Ausschnitt |
| ASJP, Wordlist Central Tagbanwa | Ausschnitt (die Tabelle selbst nicht lesbar) |
| SIL Philippines, Tagbanwa Dictionary; Webonary Calamian Tagbanwa; SIL Aborlan Tagbanwa Word Concordance | nicht gelesen |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |

## Offene Punkte

- Zeichenliste `tagbanwa-zeichenliste.md` anlegen (neun Spalten, IPA, Beispiele).
- E4 (Endkonsonanten) und E5 (`h`, `r`) stehen als Annahme und brauchen eine ausdrückliche Bestätigung.
- Die Beispiele mit "berechnet" sind nur lateinisch belegt; die Schreibung von Wörtern mit `ʔ` und `ɨ` in der Schrift ist nur durch r12a gestützt.
