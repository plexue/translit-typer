/* ---------- Hangul ---------- */
const HG_ONSET = {g:0,gg:1,kk:1,n:2,d:3,dd:4,tt:4,r:5,l:5,m:6,b:7,bb:8,pp:8,s:9,ss:10,j:12,jj:13,ch:14,k:15,t:16,p:17,h:18};
const HG_VOW = {a:0,ae:1,ya:2,yae:3,eo:4,e:5,yeo:6,ye:7,o:8,wa:9,wae:10,oe:11,yo:12,u:13,wo:14,we:15,wi:16,yu:17,eu:18,ui:19,i:20};
const HG_FINAL = {g:1,k:1,gg:2,kk:2,n:4,d:7,t:7,l:8,r:8,m:16,b:17,p:17,s:19,ss:20,ng:21,j:22,ch:23,h:27};
const HG_CLUSTER = {"g+s":3,"k+s":3,"n+j":5,"n+h":6,"l+g":9,"l+k":9,"l+m":10,"l+b":11,"l+s":12,"l+t":13,"l+p":14,"l+h":15,"b+s":18,"p+s":18};
const HG_JAMO = {g:"ㄱ",gg:"ㄲ",kk:"ㄲ",n:"ㄴ",d:"ㄷ",dd:"ㄸ",tt:"ㄸ",r:"ㄹ",l:"ㄹ",m:"ㅁ",b:"ㅂ",bb:"ㅃ",pp:"ㅃ",s:"ㅅ",ss:"ㅆ",ng:"ㅇ",j:"ㅈ",jj:"ㅉ",ch:"ㅊ",k:"ㅋ",t:"ㅌ",p:"ㅍ",h:"ㅎ"};
const HG_VKEYS = Object.keys(HG_VOW).sort((a, b) => b.length - a.length);
const HG_CKEYS = Object.keys(HG_JAMO).sort((a, b) => b.length - a.length);
const HG_VOWEL_JAMO = {a:"ㅏ",ae:"ㅐ",ya:"ㅑ",yae:"ㅒ",eo:"ㅓ",e:"ㅔ",yeo:"ㅕ",ye:"ㅖ",o:"ㅗ",wa:"ㅘ",wae:"ㅙ",oe:"ㅚ",yo:"ㅛ",u:"ㅜ",wo:"ㅝ",we:"ㅞ",wi:"ㅟ",yu:"ㅠ",eu:"ㅡ",ui:"ㅢ",i:"ㅣ"};

function hangulRun(run) {
  const toks = [];
  let i = 0;
  while (i < run.length) {
    const ch = run[i];
    if (ch === "'" || ch === "\\") { toks.push({ t:"sep" }); i++; continue; }
    const v = HG_VKEYS.find(k => run.startsWith(k, i));
    if (v) { toks.push({ t:"v", k:v }); i += v.length; continue; }
    let c = HG_CKEYS.find(k => run.startsWith(k, i));
    if (c === "ng" && /[aeiouyw]/.test(run[i + 2] || "")) c = "n";
    if (!c) { toks.push({ t:"raw", k:ch }); i++; continue; }
    toks.push({ t:"c", k:c }); i += c.length;
  }
  let out = "", cur = null, pending = [];
  const jamo = (units) => units.map(x => HG_JAMO[x] || x).join("");
  const emitSyl = () => {
    if (cur) { out += String.fromCharCode(0xAC00 + (cur.L * 21 + cur.V) * 28 + cur.T); cur = null; }
  };
  const setFinal = (units) => {
    if (!units.length || !cur) return units;
    if (units.length >= 2) {
      const a = units[0] === "r" ? "l" : units[0], b = units[1];
      const key = a + "+" + b;
      if (HG_CLUSTER[key] !== undefined) { cur.T = HG_CLUSTER[key]; return units.slice(2); }
    }
    const f = HG_FINAL[units[0]];
    if (f !== undefined) { cur.T = f; return units.slice(1); }
    return units;
  };
  const settle = (hasVowel) => {
    const before = [], after = [];
    let sepSeen = false;
    for (const t of pending) {
      if (t.t === "sep") { sepSeen = true; continue; }
      (sepSeen ? after : before).push(t.k);
    }
    let onset = null, fin = before, rest = [];
    if (sepSeen) {
      if (hasVowel && after.length) { onset = after[after.length - 1]; rest = after.slice(0, -1); }
      else rest = after;
    } else if (hasVowel && before.length) {
      onset = before[before.length - 1]; fin = before.slice(0, -1);
    }
    const left = setFinal(fin);
    emitSyl();
    out += jamo(left) + jamo(rest);
    pending = [];
    return onset;
  };
  for (const tk of toks) {
    if (tk.t === "v") {
      const on = settle(true);
      const L = (on !== null && HG_ONSET[on] !== undefined) ? HG_ONSET[on] : 11;
      if (on !== null && HG_ONSET[on] === undefined) out += jamo([on]);
      cur = { L, V:HG_VOW[tk.k], T:0 };
    } else if (tk.t === "raw") {
      settle(false); out += tk.k;
    } else pending.push(tk);
  }
  settle(false);
  return out;
}

function convertHangul(text) {
  const t = text.replace(/[ʻʼ’‘]/g, "'").replace(/[A-Z]/g, c => c.toLowerCase());
  return t.replace(/\\\+|[a-z]+(?:['\\]+[a-z]+)*/g, (m) => (m === "\\+" ? "+" : hangulRun(m)));
}

