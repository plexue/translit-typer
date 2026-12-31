/* Regeltyp 15 (Kontextfunktion): Laufzeit fuer rules { sets, table } nach HS-W19 und SS-F38 (#863) */
const R15_TRENNER = /['`\\]/;
const R15_HAT = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

function regeltyp15Menge(sets, wert) {
  return String(R15_HAT(sets, wert) ? sets[wert] : wert).toLowerCase();
}

function regeltyp15Bedingung(b, sets, laenge) {
  const felder = Object.keys(b);
  const name = felder[0];
  if (felder.length !== 1) throw new Error("Regeltyp 15: Bedingung mit genau einem Feld erwartet: " + JSON.stringify(b));
  const wert = b[name];
  if (name === "wordStart") return (atStart, afterVowel, prev, text, i) => atStart && !R15_TRENNER.test(text[i - 1] || "");
  if (name === "wordUpper") return (atStart, afterVowel, prev, text, i) => {
    let a = i, b = i + laenge;
    while (a > 0 && (isLetter(text[a - 1]) || R15_TRENNER.test(text[a - 1]))) a--;
    while (b < text.length && (isLetter(text[b]) || R15_TRENNER.test(text[b]))) b++;
    const buchstaben = [...text.slice(a, b)].filter((c) => isLetter(c));
    return buchstaben.length >= 2 && buchstaben.every((c) => isUpper(c));
  };
  if (name === "wordEnd") return (atStart, afterVowel, prev, text, i) => {
    const c = text[i + laenge];
    return c === undefined || (!isLetter(c) && !R15_TRENNER.test(c));
  };
  if (name === "vowelBefore" || name === "charBefore") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev) => !!prev && menge.includes(prev.toLowerCase());
  }
  if (name === "letterBeforeExcept") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev) => !!prev && isLetter(prev) && !menge.includes(prev.toLowerCase());
  }
  if (name === "vowelAfter") {
    const menge = regeltyp15Menge(sets, wert);
    return (atStart, afterVowel, prev, text, i) => {
      const c = text[i + laenge];
      return c !== undefined && menge.includes(c.toLowerCase());
    };
  }
  if (name === "charsBefore") {
    if (!Array.isArray(wert) || wert.length !== 2) throw new Error("Regeltyp 15: charsBefore braucht zwei Mengen");
    const erste = regeltyp15Menge(sets, wert[0]), zweite = regeltyp15Menge(sets, wert[1]);
    return (atStart, afterVowel, prev, text, i, out) => {
      if (text[i - 1] === "\\" || !prev || !erste.includes(prev.toLowerCase())) return false;
      const c = out.length > 1 ? out[out.length - 2] : "";
      const wortanfang = !c || (!isLetter(c) && c !== "\u2019");
      return (wortanfang && zweite.includes("^")) || (!!c && zweite.includes(c.toLowerCase()));
    };
  }
  throw new Error("Regeltyp 15: unbekannte Bedingung " + name);
}

function regeltyp15Ctx(rules) {
  const sets = (rules && rules.sets) || {}, table = (rules && rules.table) || {};
  const ctx = {};
  for (const key of Object.keys(table)) {
    const faelle = table[key].map((f) => {
      if (f.output !== null && typeof f.output !== "string") throw new Error("Regeltyp 15: output muss Zeichenkette oder null sein (Schluessel " + key + ")");
      if (f.keepCase !== undefined && typeof f.keepCase !== "boolean") throw new Error("Regeltyp 15: keepCase muss ein Wahrheitswert sein (Schluessel " + key + ")");
      return { pruefe: (f.when || []).map((b) => regeltyp15Bedingung(b, sets, key.length)), output: f.output, keepCase: f.keepCase === true };
    });
    ctx[key] = (atStart, afterVowel, prev, text, i, out) => {
      for (const f of faelle) {
        if (!f.pruefe.length || f.pruefe.some((p) => p(atStart, afterVowel, prev, text, i, out))) return f.keepCase && f.output !== null ? { text: f.output, keepCase: true } : f.output;
      }
      return null;
    };
  }
  return ctx;
}

function regeltyp15Tabelle(t) {
  const map = t.map || {};
  const ctx = regeltyp15Ctx(t.rules);
  const keys = Object.keys(map).concat(Object.keys(ctx).filter((k) => !R15_HAT(map, k))).sort((a, b) => b.length - a.length);
  return { map, ctx, keys };
}

function regeltyp15Registrieren(schema) {
  const id = schema.id;
  const tab = regeltyp15Tabelle(schema);
  const sc = Object.assign({}, schema, { map: tab.map });
  if (Array.isArray(schema.variants)) {
    sc.variantTables = {};
    for (const v of schema.variants) if (v && v.map) sc.variantTables[v.key] = regeltyp15Tabelle(v);
  }
  SCHEMES[id] = sc;
  CTX[id] = tab.ctx;
  keysOf[id] = tab.keys;
  registerSchemes();
  return SCHEMES[id];
}
