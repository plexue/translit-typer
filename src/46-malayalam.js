const ML_CHILLU = { "ന":"ൻ", "ണ":"ൺ", "ര":"ർ", "ല":"ൽ", "ള":"ൾ" };
function mlChillu(s) {
  return s.replace(/([നണരലള])\u0D4D(?![\u0D00-\u0D7F\u200C\u200D])/g, (m, c) => ML_CHILLU[c]);
}
