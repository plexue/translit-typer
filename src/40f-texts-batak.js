/* ---------- Beispiele und Hinweise 1.8.0 (Gruppe 3: Batak) ---------- */
/* Eigene Wörter und Ortsnamen, nicht von Muttersprachlern geprüft. Entwurf: docs/entscheidungen-1.8.0/batak.md */
REGIONS.find((r) => r.name === "Südostasien").ids.push("bbc");
SCRIPTGROUPS.find((g) => g.name === "Indonesische Schriften").ids.push("bbc");
SCRIPT_OF.bbc = "Indonesische Schriften";
Object.assign(EXAMPLES, {
  bbc: ["toba, samosir, balige, parapat, tarutung, siborongborong", "horas, mauliate, hita, dongan, tondi, ambar, sombaon, nyaman", "a i u e é è ê o, ka ha ba pa ta da ga ja sa ma na nga nya ra la wa ya ca fa va za qa ki ku ke ko, kak kah kang kam kan kap kar kat, ka\\ng"]
});
Object.assign(NOTES, {
  bbc: "Batak (Toba), Eingabe in lateinischer Schreibung. a ist inhärent; i und u am Anfang ergeben ᯤ ᯥ, e é è ê ergeben ᯩ. Ein Konsonant ohne Vokal bekommt den Pangolat ᯲; nur ng und h am Silbenende werden zu ᯰ ᯱ. h und k ergeben beide ᯂ. Fremdlaute: f v → p, z → j, c → ᯚ᯦, q → k. nd und mb sind zwei Buchstaben. \\ trennt (ka\\ng). Ziffern und Satzzeichen bleiben. Nicht von Muttersprachlern geprüft."
});
