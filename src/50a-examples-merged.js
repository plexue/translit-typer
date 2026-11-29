/* ---------- Ein zusammengeführtes Beispiel je Schrift (Oberfläche) ---------- */
/* EXAMPLES bleibt unverändert (Tests, golden.json, Markdown-Beispiel). */
const EXAMPLE_TEXTS = {};
for (const id of Object.keys(SCHEMES)) EXAMPLE_TEXTS[id] = (EXAMPLES[id] || []).join("\n");
