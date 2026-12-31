/* Georgisch und Armenisch; aus 00-cyrillic-basis.js ausgelagert, Inhalt unverändert. */
Object.assign(SCHEMES, {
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
    ts:"ծ",dz:"ձ",rr:"ռ",oh:"օ",eh:"է","e'":"ը","ə":"ը",ew:"և",
    "\u00f6":"\u0575\u0578","\u00fc":"\u0575\u0578\u0582" }}
});

