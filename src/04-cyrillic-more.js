/* ---------- Weitere kyrillische Sprachen ---------- */
const jx = (l) => ({ je:l+"е", ja:l+"а", ju:l+"у", jo:l+"о" });
const cyrj = (extra) => cyr(Object.assign({}, jx("й"), extra));
const cyrx = (l, extra) => cyr(Object.assign({}, jx(l), extra));
Object.assign(SCHEMES, {
  ab: { group:"", label:"Abchasisch", map: cyrx("џ", {
    c:"ц",w:"ә",ae:"ә","ä":"ә",gh:"ӷ",dz:"ӡ",j:"џ",q:"қ",
    "k:":"ҟ","t:":"ҭ","ts:":"ҵ","ch:":"ҷ","p:":"ԥ","o:":"ҩ","ç":"ҽ","ç:":"ҿ",
    h:"ҳ",x:"х",y:"ы",ya:"ыа",yu:"ыу",yo:"ыо",ye:"ые" })},
  ady: { group:"", label:"Adygeisch", map: cyrj({
    c:"ц","|":"ӏ",q:"къ",x:"х",e:"э",ye:"е",y:"ы",j:"й","'":"ъ","`":"ь" })},
  ce: { group:"", label:"Tschetschenisch", map: cyrj({
    c:"ц","|":"ӏ",q:"къ",qh:"кх",xh:"хь",x:"х",
    ae:"аь","ä":"аь",oe:"оь","ö":"оь",ue:"уь","ü":"уь",
    yae:"яь","yä":"яь",yue:"юь","yü":"юь",y:"ы",j:"й" })},
  os: { group:"", label:"Ossetisch", map: cyrj({
    ae:"ӕ","æ":"ӕ","ä":"ӕ",c:"ц",q:"къ",x:"х",y:"ы",j:"й","'":"ъ" })},
  av: { group:"", label:"Awarisch", map: cyrj({ c:"ц","|":"ӏ",q:"къ",x:"х",y:"ы",j:"й" })},
  kbd: { group:"", label:"Kabardinisch", map: cyrj({ c:"ц","|":"ӏ",q:"къ",x:"х",y:"ы",j:"й" })},
  az: { group:"", label:"Aserbaidschanisch (Kyrillisch)", map: mk({
    g:"ҝ",q:"г",gh:"ғ","ğ":"ғ",h:"һ",x:"х",kh:"х",i:"и","ı":"ы","i:":"ы",
    j:"ж",zh:"ж",y:"ј",c:"ҹ",ch:"ч","ç":"ч",sh:"ш","ş":"ш",
    ae:"ә","ä":"ә","ə":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү" })},
  ba: { group:"", label:"Baschkirisch", map: cyrj({
    ae:"ә","ä":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү",gh:"ғ",q:"ҡ",
    ng:"ң","ñ":"ң",dh:"ҙ",th:"ҫ",h:"һ",y:"ы","ı":"ы",j:"й" })},
  cv: { group:"", label:"Tschuwaschisch", map: cyrj({
    aa:"ӑ","ă":"ӑ","ä":"ӑ",ee:"ӗ","ĕ":"ӗ","ë":"ӗ",
    sj:"ҫ","ç":"ҫ",ue:"ӳ","ü":"ӳ",y:"ы",j:"й" })},
  xal: { group:"", label:"Kalmückisch", map: cyrj({
    ae:"ә","ä":"ә",oe:"ө","ö":"ө",ue:"ү","ü":"ү",ng:"ң","ñ":"ң",
    h:"һ",dj:"җ",y:"ы",j:"й" })},
  kv: { group:"", label:"Komi", map: cyrj({ oe:"ӧ","ö":"ӧ","ï":"і","i:":"і",y:"ы",j:"й" })},
  udm: { group:"", label:"Udmurtisch", map: cyrj({
    oe:"ӧ","ö":"ӧ","ï":"ӥ","i:":"ӥ",dzh:"ӝ",dz:"ӟ",dch:"ӵ",y:"ы",j:"й" })},
  mhr: { group:"", label:"Mari (Wiesenmari)", map: cyrj({
    ae:"ӓ","ä":"ӓ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",ng:"ҥ","ñ":"ҥ",y:"ы",j:"й" })},
  sah: { group:"", label:"Jakutisch (Sacha)", map: cyrj({
    e:"\u044d",ye:"\u044b\u044d",ya:"\u044b\u0430",yu:"\u044b\u0443",yo:"\u044b\u043e",
    je:"\u0439\u044d",eh:"\u044d\u04bb",dj:"\u0434\u044c",nj:"\u043d\u044c",
    "ja_":"\u044f","ju_":"\u044e","jo_":"\u0451","je_":"\u0435",
    gh:"\u0495",ng:"\u04a5","\u00f1":"\u04a5",oe:"\u04e9","\u00f6":"\u04e9",
    ue:"\u04af","\u00fc":"\u04af",h:"\u04bb","\u0131":"\u044b",y:"\u044b",j:"\u0439" })},
  bua: { group:"", label:"Burjatisch", map: cyrj({
    e:"э",ye:"е",oe:"ө","ö":"ө",ue:"ү","ü":"ү",h:"һ",y:"ы",j:"й" })},
  tyv: { group:"", label:"Tuwinisch", map: cyrj({
    e:"э",ye:"е",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",ue:"ү","ü":"ү",y:"ы",j:"й" })},
  alt: { group:"", label:"Altaisch", map: cyrx("ј", {
    j:"ј","ĭ":"й",ng:"ҥ","ñ":"ҥ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",y:"ы" })},
  kjh: { group:"", label:"Chakassisch", map: cyrj({
    gh:"ғ","ç":"ӌ",ng:"ӈ","ñ":"ӈ",oe:"ӧ","ö":"ӧ",ue:"ӱ","ü":"ӱ",
    "ï":"і","i:":"і",y:"ы",j:"й" })},
  kk: { group:"", label:"Kasachisch", map: cyrj({
    ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    "ū":"ұ","u:":"ұ",ue:"ү","ü":"ү",h:"һ",i:"і","i:":"и","ï":"и",
    y:"ы","ı":"ы",j:"й" })},
  tk: { group:"", label:"Turkmenisch (Kyrillisch)", map: cyrx("җ", {
    j:"җ","ž":"ж",zh:"ж",ng:"ң","ň":"ң",oe:"ө","ö":"ө",ue:"ү","ü":"ү",
    ae:"ә","ä":"ә",h:"һ",x:"х",y:"ы","ý":"й",
    "ýa":"я","ýu":"ю","ýo":"ё","ýe":"е",ya:"ыа",yu:"ыу",yo:"ыо",ye:"ые","ç":"ч","ş":"ш" })},
  kaa: { group:"", label:"Karakalpakisch (Kyrillisch)", map: cyrx("ж", {
    j:"ж",ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    ue:"ү","ü":"ү",w:"ў",h:"ҳ",x:"х",y:"й","ı":"ы" })},
  ug: { group:"", label:"Uigurisch (Kyrillisch)", map: cyrx("ж", {
    j:"ж",ae:"ә","ä":"ә",gh:"ғ",q:"қ",ng:"ң","ñ":"ң",oe:"ө","ö":"ө",
    ue:"ү","ü":"ү",h:"һ",x:"х",y:"й","ı":"ы" })}
});

