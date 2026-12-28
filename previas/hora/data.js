/* HORA — dados do site. O admin.html guarda alterações no navegador (localStorage). */
window.SITE_DEFAULT = {
  adminPass: "admin123",
  brand: {
    name: "HORA", logoText: "HORA", logoImg: "",
    tagline: "Relógios de edição curta",
    whatsapp: "84 000 0000", email: "ola@hora.co.mz",
    address: "Av. Julius Nyerere 1234", city: "Polana",
    hours: "Seg–Sáb · 09:00–18:00", taxa: 250,
    instagram: "https://instagram.com"
  },
  hero: {
    img: "__A1__", video: "", poster: "__A1__",
    title: "O tempo,\nbem usado.", sub: "Relógios de edição curta, montados e afinados à mão. Quando uma cápsula esgota, não volta.",
    cta: "Ver a coleção", ctaLink: "#colecao"
  },
  intro: {
    kicker: "Edições limitadas",
    title: "Nada herdado.\nTudo construído.",
    text: "Cada cápsula nasce de uma ideia e morre quando esgota. Sem reposições, sem pressa, sem barulho — só o relógio certo, no pulso certo.",
    img: "__A2__", img2: "__A3__",
    cta: "Conhecer as cápsulas", ctaLink: "#capsulas"
  },
  sections: {
    capsTitle: "Cápsulas", capsSub: "Séries curtas. Quando acabam, acabam.",
    shopTitle: "A coleção", shopSub: "Dezasseis modelos em permanência, sempre com garantia de dois anos.",
    craftTitle: "Por dentro", craftText: "Movimento automático de 24 rubis, caixa em aço 316L, vidro de safira. Montado e afinado à mão, peça a peça, antes de sair da oficina.",
    craftImg: "__A4__", craftImg2: "__A5__",
    craftVideo: "", craftPoster: "__A6__",
    galleryTitle: "No pulso", visitTitle: "A loja", visitImg: "__A0__",
    visitText: "Passe, experimente, sinta o peso. Café por nossa conta.",
    footerText: "HORA — relógios de edição curta, feitos para durar mais do que a moda."
  },
  capsulas: [
    { id:"c1", name:"Ouro Negro", sub:"Cápsula 01", cat:"automaticos", img:"__A7__",
      text:"Ouro sobre pedra negra. Para quem entra na sala e não precisa de anunciar nada — o pulso faz isso por si." },
    { id:"c2", name:"Maré Alta", sub:"Cápsula 02", cat:"mergulho", img:"__A8__",
      text:"Duzentos metros de profundidade e a mesma calma à superfície. Feito para o mar, pensado para todos os dias." },
    { id:"c3", name:"Pedra Negra", sub:"Cápsula 03", cat:"cronografos", img:"__A9__",
      text:"Preto sobre pedra, sem brilho a mais. Um cronógrafo que mede segundos e, sem querer, mede também quem o usa." },
    { id:"c4", name:"Luz Rasante", sub:"Cápsula 04", cat:"classicos", img:"__A10__",
      text:"Aquela hora em que o sol toca tudo de lado e tudo fica bonito. Guardámos essa hora numa caixa de 38 milímetros." },
    { id:"c5", name:"Noite Fechada", sub:"Cápsula 05", cat:"automaticos", img:"__A11__",
      text:"Preto sobre preto, esqueleto à vista. A máquina não se esconde — trabalha à frente de todos, sem pedir licença." },
    { id:"c6", name:"Areia Molhada", sub:"Cápsula 06", cat:"mergulho", img:"__A12__",
      text:"Descansou no fundo do mar e acordou pronto. Resistência a sério, sem aspeto de equipamento." }
  ],
  categories: [
    { id:"cronografos", name:"Cronógrafos" },
    { id:"automaticos", name:"Automáticos" },
    { id:"mergulho", name:"Mergulho" },
    { id:"classicos", name:"Clássicos" },
    { id:"femininos", name:"Femininos" },
    { id:"couro", name:"Couro" }
  ],
  products: [
    { id:"p1", name:"Meia-Noite 42", cat:"cronografos", price:18900, oldPrice:22400, badge:"Novo", stock:14, img:"__A13__", desc:"Cronógrafo preto mate, caixa de 42 mm, vidro de safira e pulseira em aço escovado." },
    { id:"p2", name:"Herança Ouro", cat:"classicos", price:24500, oldPrice:0, badge:"", stock:8, img:"__A14__", desc:"O clássico de sempre: mostrador champanhe, bracelete dourada e presença silenciosa." },
    { id:"p3", name:"Abissal", cat:"mergulho", price:21800, oldPrice:0, badge:"200 m", stock:11, img:"__A15__", desc:"Aro rotativo, lume forte e vedação para 200 metros. O mar que se cuide." },
    { id:"p4", name:"Biblioteca", cat:"classicos", price:16750, oldPrice:18900, badge:"", stock:9, img:"__A16__", desc:"Caixa rosé, mostrador escuro e couro macio. Para quem lê o tempo devagar." },
    { id:"p5", name:"Estrada", cat:"couro", price:12400, oldPrice:0, badge:"", stock:20, img:"__A17__", desc:"Couro castanho que ganha caráter com o uso e um mostrador que não grita." },
    { id:"p6", name:"Quadrante", cat:"femininos", price:14900, oldPrice:0, badge:"Novo", stock:12, img:"__A18__", desc:"Caixa quadrada dourada, pulseira fina e o tamanho exato de um gesto elegante." },
    { id:"p7", name:"Oval", cat:"femininos", price:13600, oldPrice:15200, badge:"", stock:7, img:"__A19__", desc:"Malha dourada e mostrador marfim. Um oval que dispensa qualquer outro adorno." },
    { id:"p8", name:"Cabedal", cat:"cronografos", price:17300, oldPrice:0, badge:"", stock:10, img:"__A20__", desc:"Preto total, números grandes, atitude de mota clássica. Sem meias medidas." },
    { id:"p9", name:"Reflexo", cat:"classicos", price:19800, oldPrice:0, badge:"", stock:6, img:"__A21__", desc:"Ouro e branco em equilíbrio perfeito. Brilha sem fazer esforço nenhum." },
    { id:"p10", name:"Azul Fundo", cat:"couro", price:11900, oldPrice:13400, badge:"", stock:16, img:"__A22__", desc:"Mostrador azul profundo com couro caramelo. A combinação que nunca falha." },
    { id:"p11", name:"Pulseiras", cat:"femininos", price:15800, oldPrice:0, badge:"", stock:9, img:"__A23__", desc:"Dourado para usar com tudo o resto que já tem no pulso. Nasceu para companhia." },
    { id:"p12", name:"Papel Rasgado", cat:"femininos", price:14200, oldPrice:0, badge:"Edição curta", stock:5, img:"__A24__", desc:"Oval dourado de linhas limpas. Simples como deve ser, raro como convém." },
    { id:"p13", name:"Pedra", cat:"mergulho", price:22600, oldPrice:24900, badge:"Automático", stock:8, img:"__A25__", desc:"Automático de mergulho com caixa robusta e mostrador que se lê debaixo de água." },
    { id:"p14", name:"Hora de Ouro", cat:"cronografos", price:23400, oldPrice:0, badge:"", stock:7, img:"__A26__", desc:"Cronógrafo bicolor apanhado pela luz do fim do dia. É essa a hora dele." },
    { id:"p15", name:"Cinza Seda", cat:"automaticos", price:20100, oldPrice:0, badge:"", stock:10, img:"__A27__", desc:"Aço cinzento, fundo de lua e um movimento que se ouve só encostando o ouvido." },
    { id:"p16", name:"Retângulo", cat:"femininos", price:13900, oldPrice:15500, badge:"", stock:13, img:"__A28__", desc:"Retangular, dourado e discreto. O relógio de quem já não precisa de provar nada." }
  ],
  gallery: [
    { img:"__A29__", legenda:"Na rua" },
    { img:"__A30__", legenda:"O coração" },
    { img:"__A31__", legenda:"Fim do dia" },
    { img:"__A32__", legenda:"Engrenagens" },
    { img:"__A33__", legenda:"Bolso" },
    { img:"__A34__", legenda:"Rubis" },
    { img:"__A35__", legenda:"Fato" },
    { img:"__A36__", legenda:"Oficina" },
    { img:"__A0__", legenda:"A mesa" },
    { img:"__A37__", legenda:"Movimento" }
  ]
};
window.SITE_KEY = "hora_data_v2";
window.SITE_ORDERS_KEY = "hora_orders_v1";
window.SITE_CHAT_KEY = "hora_chat_v1";
function siteDiff(v, def){
  if(JSON.stringify(v) === JSON.stringify(def)) return undefined;
  if(v && def && typeof v === "object" && typeof def === "object"){
    var out = Array.isArray(v) ? {__arr: v.length} : {}, any = false;
    Object.keys(v).forEach(function(k){
      var d = siteDiff(v[k], def[k]);
      if(d !== undefined){ out[k] = d; any = true; }
    });
    if(Array.isArray(v) && v.length !== (def.length || 0)) any = true;
    return any ? out : undefined;
  }
  return v;
}
function siteApply(base, diff){
  if(diff === undefined) return base;
  if(diff && typeof diff === "object" && !Array.isArray(diff) && ("__arr" in diff || (base && typeof base === "object"))){
    var out = ("__arr" in diff) ? (Array.isArray(base) ? base.slice() : []) : Object.assign({}, base);
    if("__arr" in diff) out.length = diff.__arr;
    Object.keys(diff).forEach(function(k){ if(k !== "__arr") out[k] = siteApply(out[k], diff[k]); });
    return out;
  }
  return diff;
}
window.SITE_LOAD = function(){
  var def = JSON.parse(JSON.stringify(window.SITE_DEFAULT));
  try{
    var raw = localStorage.getItem(window.SITE_KEY);
    if(raw){ var d = JSON.parse(raw); if(d && typeof d === "object") return siteApply(def, d); }
  }catch(e){}
  return def;
};
window.SITE_SAVE = function(d){
  var diff = siteDiff(d, window.SITE_DEFAULT);
  if(diff === undefined) localStorage.removeItem(window.SITE_KEY);
  else localStorage.setItem(window.SITE_KEY, JSON.stringify(diff));
};
window.SITE_ORDERS = function(){
  try{ return JSON.parse(localStorage.getItem(window.SITE_ORDERS_KEY)) || []; }catch(e){ return []; }
};
window.SITE_ORDERS_SAVE = function(o){ localStorage.setItem(window.SITE_ORDERS_KEY, JSON.stringify(o)); };
window.SITE_CHAT = function(){
  try{ return JSON.parse(localStorage.getItem(window.SITE_CHAT_KEY)) || []; }catch(e){ return []; }
};
window.SITE_CHAT_SAVE = function(c){ localStorage.setItem(window.SITE_CHAT_KEY, JSON.stringify(c)); };
