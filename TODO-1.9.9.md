# Arbeitsstand Version 1.9.9 (Entwurf)

Diese Datei ist die Detailfassung des Plans für Version 1.9.9. Offene Punkte dieser Version stehen nur hier; `TODO.md` verweist nur auf diese Datei.

Stand: 30.11.2026. Status: Entwurf. Angelegt auf Wunsch des Nutzers (30.11.2026). Der Umfang ist bisher nur der Punkt unten; alle weiteren Angaben sind Annahmen (nicht bestätigt). Die Entscheidung dazu steht in `docs/entscheidungen-1.9.9/schriftlinks.md`.

## Offene Punkte

- [ ] Links zu Omniglot.com und Wikipedia je Schriftsystem auf der Eingabeseite, direkt über der Eingabeschema-Tabelle (Auftrag des Nutzers, 30.11.2026; Entscheidung G1). Code und Konfiguration brauchen eine eigene Bestätigung. Die Fragen Q1 bis Q6 sind offen.
- [ ] Q1 Wikipedia-Sprache: nur `de`, nur `en` oder beide? Annahme (nicht bestätigt): beide, wenn vorhanden (so verlangt es die Projektregel für Entscheidungen bei Schriftsystemen).
- [ ] Q2 Datenhaltung: Annahme (nicht bestätigt): eine neue Datei unter `src/` mit einer Tabelle Schrift-ID → Links. Name und Einbindung in den Build sind nicht festgelegt; `src/` und `index.html` sind für diesen Punkt nicht gelesen.
- [ ] Q3 Schriften ohne passende Seite: Annahme (nicht bestätigt): der Link entfällt, kein Platzhalter.
- [ ] Q4 Zuordnung: Mehrere Schemata teilen sich ein Schriftsystem (zum Beispiel die kyrillischen). Link zum Schriftsystem oder zur Sprache? Offen.
- [ ] Q5 Prüfung: Jeder Link wird vor dem Einbau auf Existenz und Inhalt geprüft, die Quelle je Link wird festgehalten. Annahme (nicht bestätigt).
- [ ] Q6 Darstellung: Beschriftung, Öffnen in neuem Tab (`rel="noopener"`), Verhalten ohne Netz (PWA). Offen.
- Umfang von Version 1.9.9 festlegen.
