"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const m = require(latest("engine"));
const { SCHEMES, EXAMPLES } = m;

test("Tsachurisch, Tsesisch, Chinalugisch, Andisch, Udisch, Tatisch", () => {
  const S = SCHEMES;
  assert.equal(S.tkr.convert("gh h q kj xq xj dj"), "гъ гь къ кь хъ хь дж");
  assert.equal(S.tkr.convert("k| p| t| ts| ch| a| o| u| y|"), "кӏ пӏ тӏ цӏ чӏ аӏ оӏ уӏ ыӏ");
  assert.equal(S.ddd.convert("lq l| ā"), "лъ лӏ а\u0304");
  assert.equal(S.kjj.convert("Xinalug"), "Хиналуг");
  assert.equal(S.ani.convert("lq lj zq g| gh h"), "лъ ль жъ гӏ гъ гь");
  assert.equal(S.udi.convert("udin muz"), "удин муз");
  assert.equal(S.udi.convert('ae oe ue a" gh h q xq kg dj dj|'), "аь оь уь аъ гъ гь къ хъ ҝ дж джӏ");
  assert.equal(S.udi.convert("c` ch`"), "ц' ч'");
  assert.equal(S.ttt.convert("Zhuhuri"), "Жугьури");
  assert.equal(S.ttt.convert("gh h g| xj ue"), "гъ гь гӏ хь уь");
});

test("Nenzisch, Chantisch, Mansisch, Selkupisch, Ewenisch, Nanaisch", () => {
  const S = SCHEMES;
  assert.equal(S.yrk.convert("nenehcya` vada"), "ненэцяʼ вада");
  assert.equal(S.yrk.convert("ng `` `"), "ӈ \u02EE \u02BC");
  assert.equal(S.kca.convert("ng oe lh"), "ӈ ӧ ԓ");
  assert.equal(S.mns.convert("Man'si"), "Маньси");
  assert.equal(S.sel.convert("ng ñ oe"), "ң ӈ ӧ");
  assert.equal(S.eve.convert("Even ng oe ō"), "Эвен ӈ ө ӫ");
  assert.equal(S.gld.convert("Nanaj Amur"), "Нанай Амур");
});

test("Itelmenisch, Dolganisch, Kildin-Samisch, Gagausisch, Wachi, Bosnisch", () => {
  const S = SCHEMES;
  assert.equal(S.itl.convert("q ng lh lj nj h w ə"), "ӄ ӈ ӆ љ њ ҳ ў ә");
  assert.equal(S.itl.convert("k` ch` q`"), "кʼ чʼ ӄʼ");
  assert.equal(S.dlg.convert("ng oe ue h"), "ӈ ө ү һ");
  assert.equal(S.dlg.convert("Khatan\\ga"), "Хатанга");
  assert.equal(S.sjd.convert("Kīllt sām' kīll"), "Кӣллт са\u0304мь кӣлл");
  assert.equal(S.sjd.convert("lh mh nh rh jh ng"), "ӆ ӎ ӊ ҏ ј ӈ");
  assert.equal(S.gag.convert("ä ö ü dj"), "ӓ ӧ ӱ ӂ");
  assert.equal(S.wbl.convert("x^ik zik"), "х\u030Cик зик");
  assert.equal(S.wbl.convert("gh q h j dz"), "ғ қ ҳ ҷ ҙ");
  assert.equal(S.bs.convert("Bosanski jezik"), S.sr.convert("Bosanski jezik"));
});

test("Korjakisch, Alutorisch, Niwchisch, Negidalisch, Udegeisch, Karelisch", () => {
  const S = SCHEMES;
  assert.equal(S.kpy.convert("nymylan chav`chyvehn"), "нымылан чав\u02BCчывэн");
  assert.equal(S.alr.convert('nəməl"u'), "нәмәлъу");
  assert.equal(S.niv.convert("nivxgu"), "нивхгу");
  assert.equal(S.niv.convert("gq gh ghq q q` ng xh xq"), "ӷ ғ ӻ ӄ ӄ\u02BC ӈ ӽ ӿ");
  assert.equal(S.neg.convert("Neghida hehsehnin"), "Неғида хэсэнин");
  assert.equal(S.ude.convert("Udieh"), "Удиэ");
  assert.equal(S.krl.convert("Dyadya Rimusan Suarnat"), "Дядя Римусан Суарнат");
});

test("Tofalarisch und Tschaplino-Jupik", () => {
  const S = SCHEMES;
  assert.equal(S.tof.convert("Tofa"), "Тофа");
  assert.equal(S.tof.convert("gh ə ï i_ q ng oe ue h dj"), "ғ ә і і қ ң ө ү һ ҷ");
  assert.equal(S.ess.convert("Ungazigqmit"), "Уӈазиӷмит");
  assert.equal(S.ess.convert("gq q lq nq ng w xh"), "ӷ ӄ лъ нъ ӈ ў ӽ");
});

test("Neue Schriften: genau drei Beispiele ohne Lateinreste", () => {
  for (const id of ["tkr", "ddd", "kjj", "ani", "udi", "ttt", "yrk", "kca", "mns", "sel", "eve", "gld", "itl", "dlg", "kpy", "alr", "niv", "neg", "ude", "tof", "ess", "krl", "sjd", "gag", "wbl", "bs"]) {
    assert.equal(EXAMPLES[id].length, 3, id);
    for (const x of EXAMPLES[id]) assert.ok(!/[A-Za-z]/.test(SCHEMES[id].convert(x)), id + ": " + x);
  }
});

test("Alle Schriften haben drei Beispiele und stehen in Region und Schriftgruppe", () => {
  const inR = new Set(m.REGIONS.flatMap((r) => r.ids)), inS = new Set(m.SCRIPTGROUPS.flatMap((r) => r.ids));
  for (const id of Object.keys(SCHEMES)) {
    assert.equal((EXAMPLES[id] || []).length, 3, id);
    assert.ok(inR.has(id) && inS.has(id), id);
  }
});
