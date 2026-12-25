const MARK = /=([0-9]+)$/;

export function stripMark(latin) {
  return String(latin).replace(MARK, "");
}

export function markOf(latin) {
  const m = MARK.exec(String(latin));
  return m ? Number(m[1]) : 0;
}

export function setMark(latin, n) {
  const base = stripMark(latin);
  return n > 1 ? base + "=" + n : base;
}

export function appendChar(latin, ch) {
  const s = String(latin);
  if (MARK.test(s) && !/^[0-9]$/.test(ch)) return stripMark(s) + ch;
  return s + ch;
}

export function numberFromCode(code) {
  const m = /^Digit([1-9])$/.exec(String(code || ""));
  return m ? Number(m[1]) : 0;
}

export function choose(num, count) {
  return num >= 1 && num <= count ? num : 0;
}

export function stepCursor(cur, dir, n) {
  if (n < 1) return 0;
  const c = cur >= 1 && cur <= n ? cur : 1;
  return ((c - 1 + dir + n) % n) + 1;
}

export function spaceRun(before, conv) {
  if (conv(" ") === " ") return null;
  const old = /[ \u200b]*$/.exec(String(before))[0];
  const typed = old === "" ? 0 : (old === "\u200b" ? 1 : old.length + 1);
  return { old, ins: conv(" ".repeat(typed + 1)) };
}
