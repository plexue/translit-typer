/* Anfuehrungszeichen-Engine: Laufzeit fuer quotes { open, close } nach SS-F48 und AZ2 bis AZ11 (#370) */
function quotesPlatz(text, belegt) {
  let c = 0xE000;
  while (text.includes(String.fromCharCode(c)) || belegt.includes(String.fromCharCode(c))) c++;
  return String.fromCharCode(c);
}

function quotesSchuetzen(text) {
  const s = { text, platz: null, auf: null, zu: null };
  if (/\\"/.test(text)) {
    s.platz = quotesPlatz(text, []);
    s.text = s.text.replace(/\\"/g, s.platz);
  }
  if (/<<|>>/.test(s.text)) {
    s.auf = quotesPlatz(text, [s.platz]);
    s.zu = quotesPlatz(text, [s.platz, s.auf]);
    s.text = s.text.replace(/<<|>>/g, (m) => (m === "<<" ? s.auf : s.zu));
  }
  return s;
}

function quotesAnwenden(text, quotes, schutz) {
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
  let r = out;
  if (schutz.platz) r = r.split(schutz.platz).join('"');
  if (schutz.auf) r = r.split(schutz.auf).join(quotes.open);
  if (schutz.zu) r = r.split(schutz.zu).join(quotes.close);
  return r;
}
