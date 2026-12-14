# Khmer: Fragen

Stand 2026-12-11. Status: Entwurf. Issue #466, Meilenstein 1.8.5.

## Quellenstand

| Quelle | Stand |
|---|---|
| src/23-myanmar-khmer.js (main, Blob 576c4af1) | vollständig |
| Wikipedia de, Khmer-Schrift | Ausschnitt |
| Wikipedia en, Khmer script | Ausschnitt (ohne Konsonantentabelle, Ziffern, Interpunktion) |
| Omniglot, Khmer | Ausschnitt (nur Hinweis auf UNGEGN) |
| languages.fandom.com/wiki/Khmer | Ausschnitt (ohne Schriftinhalt) |
| eurphon.info, Central Khmer (lang_id=126) | Ausschnitt |

## F1 Widersprüche

Quellen gegeneinander:
- Unabhängiges ឪ: Wikipedia de "ov", Wikipedia en (UNGEGN) "âu".
- Unabhängiges ឫ: Wikipedia de "rŏe", Wikipedia en (UNGEGN) "rœ̆".
- ឨ: de "ŭ", en "veraltet (entspricht ឧក)".
- ឩ: de "o", en UNGEGN "nicht angegeben".
- ឿ: de "eua", en UNGEGN "œă".
- ឣ und ឤ: nur de, en führt sie nicht.

Code gegen Quellen:
- ដ steht im Code als `dd`, ឋ als `tth`, ឍ als `Tth`. Die Umschrift der Quellen lautet dâ, thâ und thô.
- ឆ ist `chh`, ជ ist `J`, ឈ ist `Jh`.
- ង hat zwei Eingaben (`ng` und `Ng`).

Frage: Soll die Eingabe der Umschrift folgen oder eine eigene Tastenbelegung bleiben? Welche Quelle gilt bei Widerspruch?

## F2 Zielnorm

Omniglot nutzt UNGEGN. Wikipedia de nutzt eine eigene Transkription. Wikipedia en führt GD (Geographic Department), UNGEGN und ALA-LC. Welche Umschrift gilt für die Hilfeseite?

## F3 Ungebräuchliche Konsonanten

ឝ und ឞ gelten als ungebräuchlich. Sollen sie ins Schema?

## F4 Konsonantenreihen

Der Code trennt die â-Reihe (klein) und die ô-Reihe (groß: `K`, `T`, `P` ...). Soll das so bleiben? Oder soll die Reihe über die Diakritika ៉ und ៊ gesteuert werden?

## F5 Vokale

Es fehlen die selbstständigen Vokale (ឥ ឦ ឧ ឩ ឪ ឫ ឬ ឭ ឮ ឯ ឰ ឱ ឲ ឳ, optional ឣ ឤ). Welche kommen in den Umfang? Die Folgen ុំ, ាំ, ុះ, េះ und ោះ entstehen heute aus Einzelzeichen. Reicht das?

## F6 Zeichen

Es fehlen ៈ ៌ ៎ ៏ ៑ sowie ៕ ៖ ៗ ៘ ៙ ៚ ៛. Welche kommen in den Umfang? Der Punkt wird heute nur am Wortende oder vor Leerraum zu ។. Laut T10 (trenner-plus.md) ist `+` in Khmer frei. Soll es ein Khmer-Zeichen tragen?
