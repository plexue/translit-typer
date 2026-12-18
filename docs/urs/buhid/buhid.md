# Buhid, Entscheidungen

Stand: 2026-12-18. Status: Entwurf. Issue: #627. Branch: `docs-urs-philippinisch`.
Alle Einträge sind Entwurf, Annahme oder offen, außer E2, E3 und E4 (bestätigt).

## Kopf

- Schema-Id: `buh`, Bezeichnung "Buhid (Mangyan)", in `src/21-philippine.js` (Blob `b40f060e`). Ordner: `docs/urs/buhid/` (AU-O2).
- Zeichenliste: noch nicht angelegt.

## Ist-Stand (Schema, aus dem Code gelesen, nicht mit der Engine berechnet)

- 3 Vokale, 15 Konsonanten (mit `ra`), Vokalzeichen für `i` und `u`. Ein Endzeichen gibt es nicht: Ein Konsonant ohne folgenden Vokal entfällt (wie Variante C bei `bay`).
- Aliasse, `ñ`, `e` und `o`, die Satzzeichen U+1735 und U+1736 und der Backslash verhalten sich wie bei `bay` (`docs/urs/tagalog/tagalog.md`, Ist-Stand).

## Entscheidungen

| Nr. | Frage | Entscheidung | Status | Datum |
|---|---|---|---|---|
| E1 | Umfang | 22 Zeilen: 3 Vokale (U+1740 bis U+1742), 15 Konsonanten (U+1743 bis U+1751, `ra` U+174D und `la` U+174E getrennt), 2 Vokalzeichen (U+1752, U+1753), 2 gemeinsame Satzzeichen (U+1735, U+1736); so auch Unicode 18, Codechart U+1740 und Wikipedia (en), Buhid script | Annahme | 2026-12-18 |
| E2 | Ordner und Schema-Id | Ordner `buhid`, Id `buh` (`docs/urs/tagalog/tagalog.md`, E2) | bestätigt (Nutzer: "Die Ordnernamen stimmen", 2026-12-18) | 2026-12-18 |
| E3 | `ng` und `mga` als Wörter | Vollform wie in `docs/urs/tagalog/tagalog.md`, E6 | bestätigt (Nutzerauftrag, 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E4 | Endkonsonanten | Eine Form ohne Endzeichen und ohne Umschalter: Ein Konsonant ohne folgenden Vokal entfällt. Regeltyp 12 (HS-W14, Branch `docs-regeltyp-12-endkonsonant`) mit dem Parameter "Zeichen: keines". Begründung: Unicode 17, Kapitel 17 (nicht alle Philippinen-Schriften haben ein Mittel für das aufgehobene `a`); r12a, Buhid orthography notes (Silbenausläute werden nie geschrieben); Unicode-Proposal L2/20257 (das Pamudpod wurde von den Buhid nicht übernommen) | bestätigt (Nutzer: "Ich wähle Option A", 2026-12-18); Parameter: Entwurf | 2026-12-18 |
| E5 | IPA | Phonetische Werte nach r12a, Buhid orthography notes (nach Barham): `a` und `ʌ` austauschbar, `k` und `ɡ` zwischen Vokalen auch `x` und `ɣ`, `p` auch `f`; selbständige Vokale mit vorangestelltem Kehlkopfverschluss | Annahme | 2026-12-18 |
| E6 | `f` | `f` bleibt Alias für `p` (Schema unverändert); r12a verwendet für den Laut ebenfalls U+1749 und vermerkt, das sei noch zu prüfen | Annahme | 2026-12-18 |
| E7 | Beispielwörter | Die Wörter in den zwei Tabellen unten sind als Beispiele für die Zeichenliste vorgesehen. Sechs Wörter sind in Schrift belegt (Wiktionary); 15 Wörter sind nur lateinisch belegt (ASJP, nach Barbian 1977), ihre Schrift ist mit den Schema-Regeln berechnet. Für `r` (U+174D) gibt es kein belegtes Wort | Annahme (Nutzer: "Übernehme die berechneten Wörter in buhid md", 2026-12-18) | 2026-12-18 |

## Beispielwörter

Wörter müssen den Buchstaben nicht am Wortanfang haben (Nutzer, 2026-12-18).

### In Schrift belegt (Wiktionary)

| Wort | Bedeutung | Schrift | IPA (Wiktionary) | Status |
|---|---|---|---|---|
| ama | Vater | ᝀᝋ | /ˈʔama/ | Entwurf (2026-12-18) |
| ina | Mutter | ᝁᝈ | /ˈʔina/ | Entwurf (2026-12-18) |
| afóy | Feuer | ᝀᝉᝓ | /ʔaˈfoj/ | Entwurf (2026-12-18) |
| talinga | Ohr | ᝆᝎᝒᝅ | /taˈliŋa/ | Entwurf (2026-12-18) |
| magdanon | Mond, Monat | ᝋᝇᝈᝓ | /maɡˈdanon/ | Entwurf (2026-12-18) |
| Buhíd | Buhid (Sprache) | ᝊᝓᝑᝒ | /buˈhid/ | Entwurf (2026-12-18) |

### Latein belegt (ASJP, nach Barbian 1977), Schrift berechnet

Die lateinische Lesung ist die des Entwurfs (`N` wird zu `ng`). Die Schrift ist mit einer eigenen Nachbildung der Schema-Regeln berechnet und nicht belegt.

| Wort | Bedeutung | Schrift (berechnet) | Zeile | Status |
|---|---|---|---|---|
| uyong | Nase | ᝂᝌᝓ | ᝂ (`u`) | Entwurf (2026-12-18) |
| kataywan | sterben | ᝃᝆᝏ | ᝃ (`k`), ᝏ (`w`) | Entwurf (2026-12-18) |
| bago | neu | ᝊᝄᝓ | ᝄ (`g`) | Entwurf (2026-12-18) |
| yabi | Nacht | ᝌᝊᝒ | ᝌ (`y`) | Entwurf (2026-12-18) |
| sadi | eins | ᝐᝇᝒ | ᝐ (`s`) | Entwurf (2026-12-18) |
| mata | Auge | ᝋᝆ | - | Entwurf (2026-12-18) |
| dila | Zunge | ᝇᝒᝎ | - | Entwurf (2026-12-18) |
| tagok | Blut | ᝆᝄᝓ | - | Entwurf (2026-12-18) |
| suso | Brust | ᝐᝓᝐᝓ | - | Entwurf (2026-12-18) |
| danum | Wasser | ᝇᝈᝓ | - | Entwurf (2026-12-18) |
| bato | Stein | ᝊᝆᝓ | - | Entwurf (2026-12-18) |
| ido | Hund | ᝁᝇᝓ | - | Entwurf (2026-12-18) |
| dua | zwei | ᝇᝓᝀ | - | Entwurf (2026-12-18) |
| lumag | sehen | ᝎᝓᝋ | - | Entwurf (2026-12-18) |
| dalan | Weg | ᝇᝎ | - | Entwurf (2026-12-18) |

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 18, Codechart U+1740 | vollständig |
| Unicode 17, Kapitel 17 | Ausschnitt |
| Unicode-Proposal L2/20257 (Pamudpod) | Ausschnitt |
| Wikipedia (en), Buhid script | Ausschnitt |
| Wikipedia (en), Buhid language | Ausschnitt |
| Omniglot, Buhid | Ausschnitt |
| r12a, Buhid orthography notes | Ausschnitt |
| scriptum.bplaced.net, Buhid | Ausschnitt |
| Wiktionary, Buhid-Einträge ama, ina, afoy, talinga, magdanon, Buhid | Ausschnitt |
| ASJP, Wordlist Buhid (Wichmann; nach Barbian 1977), über Terraverba | Ausschnitt (die ASJP-Tabelle selbst nicht lesbar) |
| Buhid Word List (Bacolod, Or, Tugas 2022, The Archive Journal 3) | nicht gelesen |
| Barbian 1977, English-Mangyan vocabulary | nicht gelesen |
| Rosetta Project (archive.org, Link bei Omniglot) | nicht gelesen |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |

## Offene Punkte

- Zeichenliste `buhid-zeichenliste.md` anlegen (neun Spalten, IPA, Beispiele).
- Für `r` (U+174D) fehlt ein belegtes Wort; für U+1740 bis U+1753 sind nicht alle Zeilen durch Wiktionary-Wörter in Schrift belegt.
- Omniglot schreibt den Namen *Buhid* als ᝊᝓᝑᝒᝇ (mit ᝇ am Ende), Wikipedia (en) und Wiktionary als ᝊᝓᝑᝒ; die Schreibung mit ᝇ ist ein Einzelfall bei Omniglot und keine Regel für Endkonsonanten.
