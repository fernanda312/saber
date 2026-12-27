/* MARÉ — dados do site. O admin.html guarda alterações no navegador (localStorage).
   Para publicar de forma definitiva, exportar no admin e substituir este ficheiro. */
window.MARE_DEFAULT = {
  brand: {
    name: "MARÉ",
    logoText: "MARÉ",
    logoImg: "",
    tagline: "Só o que importa.",
    local: "Costa de Moçambique",
    whatsapp: "84 000 0000",
    taxa: 5
  },
  hero: {
    img: __I[7],
    video: "",
    poster: __I[8],
    title: "MARÉ",
    sub: "Só o que importa.",
    cta: "Reservar"
  },
  intro: {
    title: "A natureza é a anfitriã.",
    text: "Pés na areia, sal na pele. O tempo abranda.",
    img: __I[0],
    img2: __I[16]
  },
  suitesTitulo: { title: "Ficar" },
  suites: [
    { id:"s1", cap:"01", name:"Villa Maré Alta", price:18500, guests:4, size:"120 m²",
      desc:"Frente ao mar, piscina privada.",
      img:__I[24],
      gallery:[__I[24],__I[14],__I[18]],
      amenities:["Piscina privada","Pequeno-almoço incluído","Ar condicionado","Deck frente mar","Wi-Fi"] },
    { id:"s2", cap:"02", name:"Suite Coral", price:12900, guests:2, size:"64 m²",
      desc:"Cama virada para o nascer do sol.",
      img:__I[21],
      gallery:[__I[21],__I[6],__I[17]],
      amenities:["Vista mar","Pequeno-almoço incluído","Ar condicionado","Varanda","Wi-Fi"] },
    { id:"s3", cap:"03", name:"Casa Areia", price:9800, guests:3, size:"78 m²",
      desc:"Entre palmeiras, a dois passos da praia.",
      img:__I[5],
      gallery:[__I[5],__I[15],__I[16]],
      amenities:["Jardim privado","Pequeno-almoço incluído","Ar condicionado","Rede na varanda","Wi-Fi"] },
    { id:"s4", cap:"04", name:"Villa Lua", price:15400, guests:2, size:"95 m²",
      desc:"Escondida e silenciosa.",
      img:__I[23],
      gallery:[__I[23],__I[25],__I[12]],
      amenities:["Banheira vista mar","Pequeno-almoço incluído","Ar condicionado","Pátio privado","Wi-Fi"] }
  ],
  pausa: { img: __I[1] },
  expTitulo: { title: "Viver" },
  experiencias: [
    { id:"e1", name:"Barco ao pôr-do-sol", price:3500, unit:"por pessoa", img:__I[3],
      desc:"Vela tradicional, mar calmo e o céu a mudar de cor." },
    { id:"e2", name:"Mergulho no recife", price:5200, unit:"por pessoa", img:__I[13],
      desc:"Corais, peixes e tartarugas com guia local." },
    { id:"e3", name:"Tartarugas", price:2800, unit:"por pessoa", img:__I[22],
      desc:"Nadar com tartarugas em água transparente." },
    { id:"e4", name:"Spa da maré", price:2400, unit:"por sessão", img:__I[20],
      desc:"Massagem com óleos naturais, ao som do mar." },
    { id:"e5", name:"Yoga ao amanhecer", price:900, unit:"por pessoa", img:__I[26],
      desc:"No deck, quando o sol nasce sobre o oceano." },
    { id:"e6", name:"Bar da praia", price:650, unit:"desde", img:__I[2],
      desc:"Sumos, cocktails e coco gelado, pés na areia." }
  ],
  restaurante: {
    title: "Comer",
    text: "Do mar para a mesa. Jantar na areia, sob as estrelas.",
    img: __I[11],
    img2: __I[4],
    img3: __I[19]
  },
  galeriaTitulo: { title: "Olhar" },
  galeria: [
    { img:__I[25], legenda:"A piscina e o mar" },
    { img:__I[1], legenda:"A baía" },
    { img:__I[9], legenda:"Tempo para si" },
    { img:__I[14], legenda:"Noite na piscina" },
    { img:__I[10], legenda:"Ilha vizinha" },
    { img:__I[12], legenda:"Pôr-do-sol a dois" },
    { img:__I[15], legenda:"Entre palmeiras" },
    { img:__I[6], legenda:"O deck" }
  ],
  testemunhos: [
    { nome:"Ana M.", texto:"Acordar com o mar à frente e não fazer nada. Voltamos.", img:__I[9] },
    { nome:"Família Tembe", texto:"As crianças viveram na água. Nós, no deck. Perfeito.", img:__I[0] }
  ],
  reserva: {
    title: "Reservar",
    text: "Escolha as datas. Confirmamos pelo WhatsApp."
  },
  footer: {
    text: "Lodge boutique na costa de Moçambique.",
    nota: "Check-in 14:00 · Check-out 11:00"
  }
};
window.MARE_LOAD = function(){
  try{
    var raw = localStorage.getItem("mare_data_v2");
    if(raw){ var d = JSON.parse(raw); if(d && d.brand) return d; }
  }catch(e){}
  return JSON.parse(JSON.stringify(window.MARE_DEFAULT));
};
window.MARE_FMT = function(v){ return Number(v||0).toLocaleString("pt-PT").replace(/,/g,".") + " MT"; };
