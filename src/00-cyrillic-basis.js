const CORE = {a:"а",b:"б",v:"в",d:"д",e:"е",z:"з",k:"к",l:"л",m:"м",n:"н",
              o:"о",p:"п",r:"р",s:"с",t:"т",u:"у",f:"ф"};
const mk = (extra) => Object.assign({}, CORE, extra);

const CYR = mk({
  g:"г",h:"х",i:"и",j:"й",y:"ы",x:"х",
  zh:"ж",kh:"х",ts:"ц",ch:"ч",sh:"ш",shch:"щ",sch:"щ",
  yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь",'"':"ъ",
  ye:"е",je:"е" });
const cyr = (extra) => Object.assign({}, CYR, extra);

/* Das Feld "group" wird unten durch REGIONS überschrieben. */
const SCHEMES = {
  ru: { group:"", label:"Russisch", map: mk({
    c:"ц",g:"г",h:"х",i:"и",j:"й",y:"ы",x:"кс",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",shch:"щ",sch:"щ",
    yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь",'"':"ъ",
    ye:"е",je:"е",yje:"ые",yye:"ые" })},

  be: { group:"", label:"Belarussisch", map: mk({
    c:"ц",h:"г",g:"ґ",i:"і",j:"й",y:"ы",w:"ў","ŭ":"ў",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",dz:"дз",dzh:"дж",
    yo:"ё",yu:"ю",ya:"я",jo:"ё",ju:"ю",ja:"я",eh:"э","'":"ь","''":"’",
    ie:"е",ye:"е",je:"е",yje:"ые",yye:"ые",
    ia:"я",io:"ё",iu:"ю" })},

  uk: { group:"", label:"Ukrainisch", map: mk({
    c:"ц",h:"г",g:"ґ",i:"і",y:"и",j:"й",x:"кс",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",shch:"щ",sch:"щ",
    ye:"є",ie:"є",yi:"ї",ji:"ї",yu:"ю",ya:"я",ju:"ю",ja:"я","'":"ь","''":"’" })},

  bg: { group:"", label:"Bulgarisch", map: mk({
    c:"ц",g:"г",h:"х",i:"и",j:"й",y:"ъ",
    zh:"ж",kh:"х",ch:"ч",sh:"ш",sht:"щ",shch:"щ",
    yu:"ю",ya:"я",ju:"ю",ja:"я","'":"ь" })},

  sr: { group:"", label:"Serbisch", map: mk({
    g:"г",h:"х",i:"и",j:"ј",c:"ц","č":"ч","ć":"ћ","š":"ш","ž":"ж","đ":"ђ",
    ch:"ч",sh:"ш",zh:"ж",dj:"ђ","dž":"џ",dzh:"џ",lj:"љ",nj:"њ" })},

  mk: { group:"", label:"Mazedonisch", map: mk({
    g:"г",h:"х",i:"и",j:"ј",c:"ц","č":"ч","š":"ш","ž":"ж",
    ch:"ч",sh:"ш",zh:"ж",gj:"ѓ",kj:"ќ",dz:"ѕ","dž":"џ",dzh:"џ",lj:"љ",nj:"њ" })},

  uz: { group:"", label:"Usbekisch (Kyrillisch)", map: mk({
    g:"г",h:"ҳ",x:"х",i:"и",j:"ж",y:"й",q:"қ",
    sh:"ш",ch:"ч",ts:"ц","o'":"ў","g'":"ғ",
    yo:"ё",yu:"ю",ya:"я",ye:"е",eh:"э","'":"ъ" })},

  ky: { group:"", label:"Kirgisisch", map: cyr({
    ng:"ң","ñ":"ң","ö":"ө",oe:"ө","ü":"ү",ue:"ү" })},

  tg: { group:"", label:"Tadschikisch", map: cyr({
    gh:"ғ",q:"қ",h:"ҳ",j:"ҷ",y:"й",
    jo:"ҷо",ju:"ҷу",ja:"ҷа",je:"ҷе",
    "ī":"ӣ","ū":"ӯ","i:":"ӣ","u:":"ӯ","'":"ъ" })},

  mn: { group:"", label:"Mongolisch", map: cyr({
    e:"э","ö":"ө",oe:"ө","ü":"ү",ue:"ү" })},

  tt: { group:"", label:"Tatarisch", map: cyr({
    h:"һ","ä":"ә",ae:"ә","ö":"ө",oe:"ө","ü":"ү",ue:"ү",
    ng:"ң","ñ":"ң",dj:"җ","ı":"ы","ç":"ч","ş":"ш" })},

  el: { group:"", label:"Neugriechisch", finalSigma:true, map: {
    a:"α",b:"β",v:"β",g:"γ",d:"δ",e:"ε",z:"ζ","ē":"η","e:":"η",ee:"η",th:"θ",i:"ι",k:"κ",
    l:"λ",m:"μ",n:"ν",x:"ξ",ks:"ξ",o:"ο",p:"π",r:"ρ",s:"σ",t:"τ",y:"υ",u:"ου",ou:"ου",au:"αυ",eu:"ευ","ēu":"ηυ","e:u":"ηυ",eeu:"ηυ",
    f:"φ",ph:"φ",ch:"χ",ps:"ψ",w:"ω",
    "a'":"ά","e'":"έ","ē'":"ή","e:'":"ή","ee'":"ή","i'":"ί","o'":"ό","y'":"ύ","u'":"ού","ou'":"ού","au'":"αύ","eu'":"εύ","ēu'":"ηύ","e:u'":"ηύ","eeu'":"ηύ","w'":"ώ",
    "i:":"ϊ","y:":"ϋ","i:'":"ΐ","y:'":"ΰ" }},

  ka: { group:"", label:"Georgisch (Mchedruli)", noCase:true,
    upper:{ t:"ტ", k:"კ", p:"პ", ts:"წ", ch:"ჭ" }, map: {
    a:"ა",b:"ბ",g:"გ",d:"დ",e:"ე",v:"ვ",z:"ზ",t:"თ",i:"ი",l:"ლ",m:"მ",n:"ნ",
    o:"ო",r:"რ",s:"ს",u:"უ",p:"ფ",k:"ქ",q:"ყ",j:"ჯ",h:"ჰ",
    w:"ვ",x:"ხ",
    zh:"ჟ",gh:"ღ",sh:"შ",ch:"ჩ",ts:"ც",dz:"ძ",kh:"ხ",
    "t'":"ტ","k'":"კ","p'":"პ","ts'":"წ","ch'":"ჭ" }},

  hy: { group:"", label:"Armenisch (phonetisch)", map: {
    a:"ա",b:"բ",g:"գ",d:"դ",e:"ե",z:"զ",i:"ի",l:"լ",m:"մ",n:"ն",
    o:"ո",p:"պ",j:"ջ",r:"ր",s:"ս",v:"վ",t:"տ",u:"ու",k:"կ",f:"ֆ",
    h:"հ",y:"յ",w:"ւ",q:"ք",c:"ց",x:"խ",
    th:"թ",ph:"փ",kh:"խ",gh:"ղ",zh:"ժ",sh:"շ",ch:"չ",tch:"ճ",
    ts:"ծ",dz:"ձ",rr:"ռ",oh:"օ",eh:"է","e'":"ը","ə":"ը",ew:"և" }}
};

