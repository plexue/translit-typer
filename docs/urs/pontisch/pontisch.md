# Pontisch (pnt)

Datum: 2026-12-01. Status: bestätigt am 2026-12-02.

Quellen: Wikipedia (en) „Pontic Greek“; ISO 639-3 (SIL): Pontic [pnt]. Die Omniglot-Seite zu Pontisch war nur abgeschnitten lesbar und ist nicht ausgewertet. Die Alphabet-Tafel dort ist nicht geprüft.

## Entscheidungen

- P1: Variante der Tabelle in Wikipedia (en) mit Haček. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P2: [ʃ] = χ̌, [d͡ʒ] = τζ̌, [t͡ʃ] = τσ̌. Eingabe `sh`, `tzh`, `tsh`. Entscheidung des Nutzers am 2026-12-01 („passt so“). Status: bestätigt am 2026-12-02.
- P3: Das Haček ist das kombinierende Zeichen U+030C. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P4: [æ] = ια, [ø] = ιο (Eingabe `ia`, `io`). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P5: υ steht für [u]. Eingabe `u` ergibt υ (bei `el` ergibt `u` ου). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P6: Ξ, Ψ, Η, Ω bleiben wie bei `el`. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P7: Kürzel `pnt` (ISO 639-3), Schemaname „Pontisch“, Gruppe „Griechisch“, Region „Balkan und Südeuropa“. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P8: `ou` → ου bleibt bei `pnt` erhalten (aus `el` geerbt). Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P9: Eigenes Register `CONVERTERS.pontic` statt Wiederverwendung von `tsakonian`, um Konflikte zu vermeiden. Entscheidung des Nutzers am 2026-12-01. Status: bestätigt am 2026-12-02.
- P10: `u'` ergibt ύ (υ mit Akut, U+03CD). Entscheidung des Nutzers am 2026-12-09 (Chat). Status: Entwurf.
- P11: Für das Schluss-Sigma gilt das Muster von `aat` (A25): Kombinationszeichen werden beim Wortende übersprungen. Ein σ am Wortende vor einem Kombinationszeichen wird zu ς (zum Beispiel ς̌); ein σ vor einem Buchstaben bleibt σ (zum Beispiel σ̌ in τσ̌α). Ersetzt die Fassung vom selben Tag, nach der vor einem Kombinationszeichen σ stand. Regel zu Apostroph und Bindestrich: `docs/urs-allgemein/schluss-sigma.md` (S1, S2). Entscheidung des Nutzers am 2026-12-09 (Chat). Status: bestätigt am 2026-12-09.
- P12: Darstellung des Haček (U+030C) auf χ̌, τζ̌, τσ̌ und am Wortende τς̌ (P11). Geprüft am 2026-12-09 im Browser (macOS Tahoe, Helium Browser; Versionen nicht genannt) mit der Eingabe `sh tzh tsh katsh katsha`: Nach dem Neuladen von Service Worker und Cache gab der Nutzer an, es sei alles in Ordnung („nach cache reload alles schick“); ein erstes Bild vor dem Neuladen zeigte das Haček ebenfalls sauber über dem Buchstaben, ohne Kästchen. Eine eigene Schriftart je Schema ist für `pnt` nach diesem Test nicht nötig. Andere Umgebungen sind nicht geprüft. Quelle der Frage: #169. Prüfung des Nutzers am 2026-12-09 (Chat). Status: Entwurf.

## Alphabet

Α α, Β β, Γ γ, Δ δ, Ε ε, Ζ ζ, Θ θ, Ι ι, Κ κ, Λ λ, Μ μ, Ν ν, Ο ο, Π π, Ρ ρ, Σ σ/ς, Τ τ, Υ υ, Φ φ, Χ χ, Χ̌ χ̌, Τζ̌ τζ̌, Τσ̌ τσ̌ (am Wortende τς̌, P11). Dazu die Digraphen ια, ιο. Ξ Ψ Η Ω wie bei `el`.

## Abweichungen in der Quelle

- Die Beschreibung nennt Digraphen statt Diakritika, die Tabelle führt χ̌ und τζ̌ mit Haček.
- Kopfzelle für [t͡ʃ] zeigt „ΤΣ τς“, das Beispielwort *alaçeman* ist mit τσ̌ geschrieben. Gewählt ist τσ̌.

## Offen

- Quelle Omniglot ergänzen, wenn die Seite vollständig gelesen ist.
- Griechische Orthographie (σ̌, α̈, ο̈) ist nicht aufgenommen.
