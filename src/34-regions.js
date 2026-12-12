/* ---------- Regionen ---------- */
const REGIONS = [
  { name:"Osteuropa",              ids:["ru","be","uk","rue","rsk","mol","crh","krl","sjd","gag"] },
  { name:"Wolga und Ural",         ids:["tt","ba","cv","xal","kv","udm","mhr","mrj","myv","mdf"] },
  { name:"Balkan und Südeuropa",   ids:["bg","sr","cnr","mk","el","bs"] },
  { name:"Historisches Europa",    ids:["run","run2","fuh","ogam","got","ital","glag","cu","linb","bsar","bear"] },
  { name:"Kaukasus",               ids:["ka","xmf","sva","hy","ab","abq","ady","kbd","ce","inh","av","dar","lbe","lez","agx","rut","tab","nog","os","krc","kum","kmr","az","tkr","ddo","kjj","ani","udi","ttt"] },
  { name:"Naher Osten",            ids:["ar","arn","fa","ur","ps","ckb","he","syr","thaa","sam","man","phn","uga","peo"] },
  { name:"Sibirien",               ids:["sah","bua","tyv","alt","kjh","cjs","evn","ckt","yrk","kca","mns","sel","eve","gld","itl","dlg","kpy","alr","niv","neg","ude","tof","ess"] },
  { name:"Zentralasien",           ids:["uz","kk","ky","tg","tk","kaa","ug","dng","mn","wbl"] },
  { name:"Ostasien",               ids:["ko","hira","kata","bopo","mnt","mnc","sib","tod","phags","lisu","ii"] },
  { name:"Südasien",               ids:["hi","bn","pa","gu","or","ta","te","kn","ml","si","bo","olck","mr","ne","sa","mai","doi","hne","anp","as","sd","pnb"] },
  { name:"Südostasien",            ids:["th","lo","my","km","tth","ntl","vi","jv","ban","sun","rej","bug","bay","hnn","buh","tbw"] },
  { name:"Afrika",                 ids:["tfng","gez","cop","egy","mrc","mrh","nko","adlm","vai","bam","osm","bass","gara","mnd","med"] },
  { name:"Nordamerika",            ids:["chr","cr","oj","iu","dsrt"] }
];
REGIONS.forEach(r => r.ids.forEach(id => { SCHEMES[id].group = r.name; }));

