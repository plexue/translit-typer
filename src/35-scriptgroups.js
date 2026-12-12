/* Zweite Ansicht der Sprachauswahl: Gruppierung nach Schriftsystem */
const SCRIPTGROUPS = [
  { name:"Kyrillisch", ids:["ru", "be", "uk", "bg", "sr", "mk", "tt", "ba", "cv", "xal", "kv", "udm", "mhr", "ab", "ady", "kbd", "ce", "av", "os", "az", "sah", "bua", "tyv", "alt", "kjh", "uz", "kk", "ky", "tg", "tk", "kaa", "ug", "mn", "cnr", "cu", "rue", "rsk", "lez", "dar", "lbe", "agx", "rut", "tab", "nog", "crh", "cjs", "inh", "abq", "krc", "kum", "dng", "evn", "mrj", "myv", "mdf", "ckt", "kmr", "mol", "tkr", "ddo", "kjj", "ani", "udi", "ttt", "yrk", "kca", "mns", "sel", "eve", "gld", "itl", "dlg", "kpy", "alr", "niv", "neg", "ude", "tof", "ess", "krl", "sjd", "gag", "wbl", "bs"] },
  { name:"Griechisch", ids:["el"] },
  { name:"Georgisch und Armenisch", ids:["ka", "xmf", "sva", "hy"] },
  { name:"Arabische Schrift", ids:["ar", "arn", "fa", "ur", "ps", "ckb", "sd", "pnb", "bsar", "bear"] },
  { name:"Hebräisch, Syrisch und Verwandte", ids:["he", "syr", "sam", "man"] },
  { name:"Altorientalische Schriften", ids:["phn", "uga", "peo"] },
  { name:"Indische Schriften (Brahmi)", ids:["hi", "bn", "pa", "gu", "or", "ta", "te", "kn", "ml", "si", "bo", "mr", "ne", "sa", "mai", "doi", "hne", "anp", "as"] },
  { name:"Festlandsüdostasien", ids:["th", "lo", "my", "km", "tth", "ntl"] },
  { name:"Indonesische Schriften", ids:["jv", "ban", "sun", "rej", "bug"] },
  { name:"Philippinische Schriften", ids:["bay", "hnn", "buh", "tbw"] },
  { name:"Koreanisch und Japanisch", ids:["ko", "hira", "kata"] },
  { name:"Mongolisch und Phags-pa", ids:["mnt", "mnc", "sib", "tod", "phags"] },
  { name:"Bopomofo, Yi und Lisu", ids:["bopo", "ii", "lisu"] },
  { name:"Nordafrika und Äthiopien", ids:["tfng", "gez"] },
  { name:"Ägypten und Nubien", ids:["cop", "egy", "mrc", "mrh"] },
  { name:"Neuere afrikanische Schriften", ids:["nko", "adlm", "vai", "bam", "osm", "bass", "gara", "mnd", "med"] },
  { name:"Silbenschriften Nordamerikas", ids:["chr", "cr", "oj", "iu"] },
  { name:"Runen und Ogham", ids:["run", "run2", "fuh", "ogam"] },
  { name:"Antike und frühe Alphabete", ids:["got", "ital", "glag", "linb"] },
  { name:"Weitere Schriften", ids:["thaa", "olck", "dsrt", "vi"] }
];
const SCRIPT_OF = {};
SCRIPTGROUPS.forEach(g => g.ids.forEach(id => { SCRIPT_OF[id] = g.name; }));

