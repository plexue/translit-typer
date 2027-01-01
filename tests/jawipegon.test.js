"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const { SCHEMES, REGIONS, SCRIPTGROUPS, EXAMPLES } = require(latest("engine"));
const j = (t) => SCHEMES.jawi.convert(t), pj = (t) => SCHEMES.pegj.convert(t), ps = (t) => SCHEMES.pegs.convert(t);

test("Jawi: Beispielwörter und Alif-Regeln der englischen Wikipedia", () => {
  const W = { api: "اڤي", padi: "ڤادي", ikan: "ايکن", ubat: "اوبت", enam: "انم", emaq: "امق", "éloq": "ايلوق", "méja": "ميجا",
    kembang: "کمبڠ", wang: "واڠ", wap: "واڤ", wau: "واو", "léwah": "ليواه", "méwah": "ميواه", raba: "راب", mata: "مات" };
  for (const [k, v] of Object.entries(W)) assert.equal(j(k), v, k);
});

test("Jawi: Ausnahmewörter der Wikipedia-Liste", () => {
  const W = { ada: "اد", di: "د", dia: "دي", dan: "دان", ia: "اي", jika: "جک", juga: "جوݢ", lima: "ليم", ke: "ک", kita: "کيت",
    mereka: "مريک", ini: "اين", itu: "ايت", pada: "ڤد", suka: "سوک", tiga: "تيݢ" };
  for (const [k, v] of Object.entries(W)) assert.equal(j(k), v, k);
});

test("Jawi: Hamza bei Vokalfolgen (laut, main, buih) und nach ke- und se- (keenam, seindah, seorang)", () => {
  assert.equal(j("laut"), "لاءوت");
  assert.equal(j("main"), "ماءين");
  assert.equal(j("buih"), "بوءيه");
  assert.equal(j("keenam"), "کئنم");
  assert.equal(j("seindah"), "سئنده");
  assert.equal(j("seorang"), "سئورڠ");
  assert.equal(j("permintaan"), "ڤرمينتاءن");
  assert.equal(j("kebun"), "کبون");
  assert.equal(j("sekali"), "سکالي");
});

test("Jawi: k ergibt ک, q ergibt ق, Ziffern arabisch-indisch, Wiederholung, Satzzeichen", () => {
  assert.equal(j("k"), "ک");
  assert.equal(j("q"), "ق");
  assert.equal(j("12"), "\u0661\u0662");
  assert.equal(j("#12"), "12");
  assert.equal(j("anak2"), "انک٢");
  assert.equal(j("a, b; c?"), "ا، ب؛ چ؟");
  assert.equal(j("sy kh gh ng ny"), "ش خ غ ڠ ڽ");
  assert.equal(j("n\\g"), "نݢ");
  assert.equal(j(""), "");
});

test("Pegon: Buchstaben und Vokale in der kahlen Form", () => {
  assert.equal(pj("kaki"), "كاكي");
  assert.equal(pj("ng ny dh th"), "ڠ ۑ ڎ ڟ");
  assert.equal(pj("g p"), "ڮ ڤ");
  assert.equal(pj("ka ki ku"), "كا كي كو");
  assert.equal(pj("ké ko ke"), "كَي كَو كۤ");
});

test("Pegon: Anfangsformen der Vokale (indonesische Wikipedia)", () => {
  assert.equal(pj("a i u é o e è"), "أ إ أو إي او اۤ أي");
});

test("Pegon: Vokalfolgen nach einem Konsonanten (Tabelle der indonesischen Wikipedia)", () => {
  const T = { kai: "كاي", kau: "كاو", "kaé": "كاَي", kao: "كاَو", "kaê": "كاۤ", "kaè": "كاٰي", "kéi": "كَيِ", koi: "كَوِ" };
  for (const [k, v] of Object.entries(T)) assert.equal(pj(k), v, k);
  assert.equal(ps("kai"), "كاي");
});

test("Pegon: Cluster am Wortanfang, ia und ua, Wiederholung, Ziffern, Satzzeichen", () => {
  assert.equal(pj("mbah"), "اَمباه");
  assert.equal(pj("kraton").slice(0, 3), "كۤر");
  assert.equal(pj("tembung"), "تۤمبوڠ");
  assert.equal(pj("dia"), "دييا");
  assert.equal(pj("kua"), "كووا");
  assert.equal(pj("anggota2").endsWith("٢"), true);
  assert.equal(pj("12"), "١٢");
  assert.equal(pj("a, b; c?"), "أ، ب؛ چ؟");
});

test("Pegon Sundanesisch: p ergibt ف, kein ڎ und ڟ, eu wie Pepet", () => {
  assert.equal(ps("p f"), "ف ف");
  assert.equal(ps("dh th").includes("ڎ") || ps("dh th").includes("ڟ"), false);
  assert.equal(ps("keu"), "كۤ");
  assert.equal(ps("pamajikan"), "فاماجيكان");
});

test("Jawi und Pegon: jeder Buchstabe der Eingabetabelle ergibt allein getippt sein Zeichen", () => {
  const CONTEXT = new Set(["a", "e", "i", "o", "u"]);
  const fails = [];
  for (const id of ["jawi", "pegj", "pegs"]) for (const [k, v] of Object.entries(SCHEMES[id].map)) {
    if (CONTEXT.has(k) || !/^[a-z]+$/.test(k)) continue;
    const got = SCHEMES[id].convert(k);
    if (got !== v) fails.push(id + ": " + k + " -> " + got + " statt " + v);
  }
  assert.deepEqual(fails, []);
});

test("Jawi und Pegon stehen in Südostasien und Arabische Schrift, rtl, drei Beispiele", () => {
  for (const id of ["jawi", "pegj", "pegs"]) {
    assert.ok(REGIONS.find((r) => r.name === "Südostasien").ids.includes(id));
    assert.ok(SCRIPTGROUPS.find((g) => g.name === "Arabische Schrift").ids.includes(id));
    assert.equal(SCHEMES[id].group, "Südostasien");
    assert.equal(SCHEMES[id].rtl, true);
    assert.equal(EXAMPLES[id].length, 3);
  }
  assert.equal(j(EXAMPLES.jawi[0]), "اڤي، ڤادي، ايکن، اوبت، انم، ايلوق، ميجا.");
});
