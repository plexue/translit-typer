/* Anfuehrungszeichen-Engine: Laufzeit fuer quotes { open, close } nach SS-F48 und AZ2 bis AZ7 (#370) */
function quotesSchuetzen(text) {
  if (!/\\"/.test(text)) return { text, platz: null };
  let c = 0xE000;
  while (text.includes(String.fromCharCode(c))) c++;
  const platz = String.fromCharCode(c);
  return { text: text.replace(/\\"/g, platz), platz };
}

function quotesAnwenden(text, quotes, platz) {
  const out = String(text).split("\n").map((zeile) => {
    const teile = [];
    let n = 0;
    for (let i = 0; i < zeile.length; i++) {
      if (zeile[i] !== '"') { teile.push(zeile[i]); continue; }
      if (zeile[i + 1] === '"') { teile.push('"'); i++; continue; }
      teile.push(null);
      n++;
    }
    let k = 0;
    return teile.map((t) => {
      if (t !== null) return t;
      const j = k++;
      if (j % 2 === 0) return j + 1 < n ? quotes.open : '"';
      return quotes.close;
    }).join("");
  }).join("\n");
  return platz ? out.split(platz).join('"') : out;
}
