/* Zusätzliche Beispielsätze: seit v53 haben alle Schriften genau drei Beispiele, dieser Block ist leer */
const EXTRA_EXAMPLES = {
};
for (const id in EXTRA_EXAMPLES) {
  const list = EXAMPLES[id] || (EXAMPLES[id] = []);
  for (const x of EXTRA_EXAMPLES[id]) if (!list.includes(x)) list.push(x);
}

