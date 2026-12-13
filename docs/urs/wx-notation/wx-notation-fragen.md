# WX-Notation: offene Fragen

Stand: 13.12.2026. Alle Fragen sind offen.

1. Eigene Schemata oder Schalter (W1)? Welche Kürzel (`guwx`, `pawx`, `tewx`)?
2. Gurmukhi ੳ und ੲ: keine ISCII-Position. Als Träger auf a und i legen oder eigene Codes?
3. Gurmukhi Tippi (ੰ): Unterscheidung von Bindi (ਂ) über `MV` oder über die vorhandene Regel der Engine?
4. Gurmukhi Addak (ੱ): Verdopplung des Folgekonsonanten (nicht verlustfrei umkehrbar) oder eigenes Zeichen?
5. Gurmukhi ਸ਼: `S` als eigener Buchstabe oder `sZ` als Nukta-Form?
6. ऱ / ఱ: `rZ` (Nukta-Form) oder anderer Weg? Y kommt nicht in Frage, weil das nächste Zeichen nach र im Unicode-Block ल ist.
7. Candra-Vokale ऍ ऑ: `EY`, `OY` sind Annahme. Die ISCII-Positionen sind nicht geprüft.
8. Telugu ౘ ౙ ఴ: Zuordnung offen.
9. Soll das Nukta bei Telugu entfallen (W6) oder mit U+0C3C geschrieben werden?
10. Addak über Aspirate (`ASPIRATE_OF` kennt nur lateinische Schreibweisen): Engine-Parameter nötig?
11. Welche Schriften folgen nach gu, pa, te (Issue #97 nennt `hi bn pa gu or ta te kn ml mr ne sa mai doi hne anp as`, später Newa)?
12. Bengali ব: Steht für b und v. Welche Taste ist bei der Rückumschrift kanonisch?
13. Bengali ৎ (U+09CE): keine ISCII-Position. Eigener Code oder Schreibung mit explizitem Virama?
14. Bengali ৰ ৱ (Assamesisch): gehören sie zu einem späteren Schema `aswx`?
15. Kannada ೞ (veraltet): Zuordnung offen, im Kannada-Block gibt es keine Entsprechung zu U+0934.
16. Malayalam ഴ als `lYY` (Annahme) und ഩ als `nZ` (Annahme): Passen sie, oder gibt es eine belegte Form?
17. Malayalam Chillu-Buchstaben (ൺ ൻ ർ ൽ ൾ ൿ): keine ISCII-Position. Eigene Codes oder Schreibung mit explizitem Virama (`^`)?
18. Tamil und Odia (zurückgestellt): Tamil braucht ein eigenes Konzept, weil die WX-Form von der der anderen Schriften abweicht.
