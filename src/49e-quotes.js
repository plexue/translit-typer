/* Anfuehrungszeichen-Engine: Laufzeit fuer quotes { open, close } nach SS-F48 und AZ2 bis AZ6 (#370) */
function quotesAnwenden(text, quotes) {
  return String(text).split("\n").map((zeile) => {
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
}
