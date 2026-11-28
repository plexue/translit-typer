"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { latest } = require("./_helpers");
const { convert } = require(latest("engine"));

/* Vorlage: bosnische Wikipedia, Seite "Arebica" (Artikel 1 der Menschenrechtserklärung und der Teheran-Satz).
   Im Teheran-Satz fehlt dort bei "gradova" das erste Zeichen (رادۉوا statt غرادۉوا); hier steht die ergänzte Form. */
const CASES = [
  ["Sva ljudska bića rađaju se slobodna i jednaka u dostojanstvu i pravima. Ona su obdarena razumom i sviješću i treba da jedno prema drugome postupaju u duhu bratstva",
   "سوا ڵۆدسقا باٖىڃا راݗايۆ سە سلۉبۉدنا اٖى يەدناقا ۆ دۉستۉيانستوۆ اٖى پراواٖىما. ۉنا سۆ ۉبدارەنا رازۆمۉم اٖى سواٖىيەشڃۆ اٖى ترەبا دا يەدنۉ پرەما درۆغۉمە پۉستۆپايۆ ۆ دۆحۆ براتستوا"],
  ["Teheran je glavni i najveći grad Irana, sjedište Teheranske pokrajine i jedan od najvećih gradova svijeta",
   "تەحەران يە غلاوناٖى اٖى نايوەڃاٖى غراد اٖىرانا، سيەداٖىشتە تەحەرانسقە پۉقراياٖىنە اٖى يەدان ۉد نايوەڃاٖىح غرادۉوا سواٖىيەتا"]
];

test("Bosnisch-Arabisch (Arebica): Beispieltexte stimmen mit der Vorlage überein", () => {
  for (const [lat, ar] of CASES) assert.strictEqual(convert(lat, "bsar"), ar);
});

test("Bosnisch-Arabisch (Arebica): i ist immer اٖى, a am Wortanfang آ, sonst ا", () => {
  assert.strictEqual(convert("i", "bsar"), "\u0627\u0656\u0649");
  assert.strictEqual(convert("bi", "bsar"), "\u0628\u0627\u0656\u0649");
  assert.strictEqual(convert("ada", "bsar"), "\u0622\u062F\u0627");
});
