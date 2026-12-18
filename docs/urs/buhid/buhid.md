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

## Quellen (Lesestand 2026-12-18)

| Quelle | Stand |
|---|---|
| `src/21-philippine.js` | vollständig |
| Unicode 18, Codechart U+1740 | vollständig |
| Unicode 17, Kapitel 17 | Ausschnitt |
| Unicode-Proposal L2/20257 (Pamudpod) | Ausschnitt |
| Wikipedia (en), Buhid script | Ausschnitt |
| Omniglot, Buhid | Ausschnitt |
| r12a, Buhid orthography notes | Ausschnitt |
| scriptum.bplaced.net, Buhid | Ausschnitt |
| Wiktionary, Buhid-Kategorien | Ausschnitt (Einträge nicht gelesen) |
| Rosetta Project (archive.org, Link bei Omniglot) | nicht gelesen |
| Erstquellen in der Schrift (ZL-B12 Punkt 2) | nicht gelesen |

## Offene Punkte

- Zeichenliste `buhid-zeichenliste.md` anlegen (neun Spalten, IPA, Beispiele).
- Belegte Beispielwörter mit lateinischer und Schriftform fehlen (r12a hat nur Beispiele ohne Umschrift).
- Omniglot und scriptum schreiben den Namen *Buhid* als ᝊᝓᝑᝒᝇ (mit ᝇ am Ende); das ist eine Schreibung dieses Namens, keine Regel für Endkonsonanten.
