"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { latest } = require("./_helpers");
const m = require(latest("engine"));
const { SCHEMES, EXAMPLES } = m;

// Artikel 1 der Allgemeinen Erklärung der Menschenrechte (Omniglot, UDHR-Übersetzungen), Original in der Schrift
const UDHR = {
 "mr": [
  "सर्व मनुष्यजात जन्मतःच स्वतंत्र आहे व सर्वजणांना समान प्रतिष्ठा व समान अधिकार आहेत.",
  "त्यांना विचारशक्ती व सदसद्विवेकबुद्धी लाभलेली आहे व त्यांनी एकमेकांशी बंधुत्वाच्या भावनेने आचरण करावे."
 ],
 "ne": [
  "सबै व्यक्तिहरू जन्मजात स्वतन्त्र हुन् ती सबैको समान अधिकार र महत्व छ।",
  "निजहरूमा विचार शक्ति र सद्विचार भएकोले निजहरूले आपस्तमा भ्रातृत्वको भावनाबाट व्यवहार गर्नु पर्छ।"
 ],
 "sa": [
  "सर्वे मानवाः जन्मना स्वतन्त्राः वैयक्तिकगौरवेण अधिकारेण च तुल्याः एव ।",
  "सर्वेषां विवेकः आत्मसाक्षी च वर्तते । सर्वे परस्परं भ्रातृभावेन व्यवहरेयुः ॥"
 ],
 "mai": [
  "सभ मानव जन्मतः स्वतन्त्र अछि तथा गरिमा आ' अधिकारमे समान अछि।",
  "सभकेँ अपन–अपन बुद्धि आ' विवेक छैक आओर सभकेँ एक दोसराक प्रति सौहार्दपूर्ण व्यवहार करबाक चाही।"
 ],
 "doi": [
  "सारे मनुक्ख मैह्मा ते अधिकारें दे बिशे च जनमै थमां सुतैंतर ते बरोबर न।",
  "उ'नेंगी बुद्धि ते जमीरै दी देन थ्होई ऐ ते उ'नेंगी आपूं-बिच्चें भाईचारे दे भावै कन्नै ब्यहार करना लोड़दा ऐ।"
 ],
 "hne": [
  "सबो लोगन मन के गौरव अऊ अधिकार मन के मामला म जनम ले मिले स्वतंत्रता अऊ बरोबरी मिले हे।",
  "ओमन ल बुद्धि अऊ अन्तरात्मा के देन मिले हे अऊ ओमन ल एक दूसर ल परेम भाईचारा के भाव ले बेवहार करना चाही।"
 ],
 "anp": [
  "सब्भे मनुष्प के गौरव आरू आधिकार रॉ संदर्भ मं जन्मजात स्वतंत्रता व समानता प्राप्त छै ।",
  "हुनका सब के अंतरात्मा रॉ देन प्राप्त छै आरू हुनका परस्पर बंधुता रॉ भाव सं स्वाभाव करना चाहियॉ ।"
 ],
 "as": [
  "জন্মগতভাৱে সকলো মানুহ মৰ্য্যদা আৰু অধিকাৰত সমান আৰু স্বতন্ত্ৰ।",
  "তেওঁলোকৰ বিবেক আছে, বুদ্ধি আছে। তেওঁলোকে প্ৰত্যেকে প্ৰেত্যেকক ভ্ৰাতৃভাৱে ব্যৱহাৰ কৰা উচিত।"
 ]
};

test("Südasiatische Sprachen: Beispiele geben den Originaltext von Artikel 1 genau wieder", () => {
  for (const id of Object.keys(UDHR)) {
    assert.equal(SCHEMES[id].convert(EXAMPLES[id][0]), UDHR[id][0], id + " Satz 1");
    assert.equal(SCHEMES[id].convert(EXAMPLES[id][1]), UDHR[id][1], id + " Satz 2");
  }
});

test("Assamesisch: ৰ und ৱ", () => {
  assert.equal(SCHEMES.as.convert("ra va wa"), "\u09F0 \u09F1 \u09F1");
});

test("Marathi bleibt bei Punkt, Nepalesisch und Sanskrit setzen Danda", () => {
  assert.ok(SCHEMES.mr.convert("ka.").endsWith("."));
  for (const id of ["ne", "sa", "mai", "doi", "hne", "anp", "as"]) assert.ok(SCHEMES[id].convert("ka.").endsWith("\u0964"), id);
});

test("Alle Schriften haben drei Beispiele und stehen in Region und Schriftgruppe", () => {
  const inR = new Set(m.REGIONS.flatMap((r) => r.ids)), inS = new Set(m.SCRIPTGROUPS.flatMap((r) => r.ids));
  for (const id of Object.keys(SCHEMES)) {
    assert.equal((EXAMPLES[id] || []).length, 3, id);
    assert.ok(inR.has(id) && inS.has(id), id);
  }
});
