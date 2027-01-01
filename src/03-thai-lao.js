/* ---------- Thai / Laotisch (Rota) ---------- */
const ROTA_TH = {
  "`":["่","้","๊","๋"], q:["ช","ฉ","ฌ"], w:["ว","ะ"], e:["เ","แ"],
  r:["ร","ฤ","ฤๅ","ๅ","ฦ"], t:["ต","ฏ"], y:["ย","ญ"], u:["ุ","ู"], i:["ิ","ี"],
  o:["อ","โ","°"], p:["ป"], "[":["พ","ผ","ภ"], "|":["ํ","ฺ","๎"],
  a:["ั","า","ะ"], s:["ส","ศ","ซ","ษ"], d:["ด","ฎ"], f:["ฟ","ฝ"], g:["ก","์"],
  h:["ห","ฮ"], j:["จ"], k:["ค","ข","ฆ","ฃ","ฅ"], l:["ล","ฬ"], ";":["ฯ","๚","๏","๛"],
  z:["ท","ธ","ถ","ฐ","ฒ","ฑ"], x:["็","ๆ"], c:["ไ","ใ"], v:["ึ","ื"],
  b:["บ","฿"], n:["น","ณ"], m:["ม","ำ"]
};
const ROTA_LO = {
  "`":["\u0EC8","\u0EC9","\u0ECA","\u0ECB"], q:["ຊ","ສ"], w:["ວ","ະ"], e:["ເ","ແ"],
  r:["ຣ"], t:["ຕ"], y:["ຍ","ຢ","ຽ"], u:["ຸ","ູ"], i:["ິ","ີ"], o:["ອ","ໂ"], p:["ປ"],
  "[":["ພ","ຜ"], "|":["ໍ","໌"], a:["ັ","າ","ະ"], s:["ສ","ຊ"], d:["ດ"], f:["ຟ","ຝ"],
  g:["ກ","໌"], h:["ຫ","ຮ"], j:["ຈ"], k:["ຄ","ຂ"], l:["ລ","ຼ"], ";":["ຯ"],
  z:["ທ","ຖ"], x:["ົ","ໆ"], c:["ໄ","ໃ"], v:["ຶ","ື"], b:["ບ"], n:["ນ"], m:["ມ","ຳ"]
};
const rotaMap = (rota, ng) => {
  const m = {};
  for (const [k, v] of Object.entries(rota)) m[k] = v.join(" › ");
  m.ng = ng;
  m["\\"] = "Trenner (keine Rota)";
  return m;
};
Object.assign(SCHEMES, {
  th: { group:"", label:"Thai (Rota, QWERTY Farang)", type:"rota", zwsp:true,
        rota:ROTA_TH, dig:0x0E50, ng:"ง", map:rotaMap(ROTA_TH, "ง") },
  lo: { group:"", label:"Laotisch (Rota)", type:"rota",
        rota:ROTA_LO, dig:0x0ED0, ng:"ງ", map:rotaMap(ROTA_LO, "ງ") }
});

function convertRota(text, s) {
  const toks = [];
  let run = 0;
  for (const c of text) {
    const lc = c.toLowerCase();
    if (c === " " && s.zwsp) {
      if (run === 0) toks.push({ key:null, str:"\u200B" });
      else if (run === 1) toks[toks.length - 1].str = " ";
      else toks.push({ key:null, str:" " });
      run++; continue;
    }
    run = 0;
    if (c === "\\") { toks.push({ key:null, str:"" }); continue; }
    const last = toks[toks.length - 1];
    if (lc === "g" && last && last.key === "n" && last.idx === 0) {
      toks[toks.length - 1] = { key:"ng", seq:[s.ng], idx:0, str:s.ng };
      continue;
    }
    if (s.rota[lc]) {
      if (last && last.key === lc) {
        last.idx = (last.idx + 1) % last.seq.length;
        last.str = last.seq[last.idx];
      } else {
        toks.push({ key:lc, seq:s.rota[lc], idx:0, str:s.rota[lc][0] });
      }
      continue;
    }
    if (s.dig != null && c >= "0" && c <= "9") { toks.push({ key:null, str:String.fromCodePoint(s.dig + (c.charCodeAt(0) - 48)) }); continue; }
    toks.push({ key:null, str:c });
  }
  return toks.map(t => t.str).join("");
}


