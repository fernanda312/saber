/* MARÉ — dados do site. O admin.html guarda alterações no navegador (localStorage).
   Para publicar de forma definitiva, exportar no admin e substituir este ficheiro. */
window.MARE_DEFAULT = {
  adminPass: "admin123",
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
    img: __I[10],
    video: "",
    poster: __I[12],
    title: "MARÉ",
    sub: "Só o que importa.",
    cta: "Reservar"
  },
  intro: {
    title: "A natureza é a anfitriã.",
    text: "",
    img: __I[0],
    img2: __I[22]
  },
  suitesTitulo: { title: "Ficar" },
  suites: [
    { id:"s1", cap:"01", name:"Villa Maré Alta", price:18500, guests:4, size:"120 m²",
      desc:"Frente ao mar, piscina privada.",
      img:__I[32],
      gallery:[__I[20],__I[24]],
      amenities:["Piscina privada","Pequeno-almoço incluído","Ar condicionado"] },
    { id:"s2", cap:"02", name:"Suite Coral", price:12900, guests:2, size:"64 m²",
      desc:"Cama virada para o nascer do sol.",
      img:__I[28],
      gallery:[__I[7],__I[23]],
      amenities:["Vista mar","Pequeno-almoço incluído","Ar condicionado"] },
    { id:"s3", cap:"03", name:"Casa Areia", price:9800, guests:3, size:"78 m²",
      desc:"Entre palmeiras, a dois passos da praia.",
      img:__I[6],
      gallery:[__I[21],__I[33]],
      amenities:["Jardim privado","Pequeno-almoço incluído","Ar condicionado"] },
    { id:"s4", cap:"04", name:"Villa Lua", price:15400, guests:2, size:"95 m²",
      desc:"Escondida e silenciosa.",
      img:__I[31],
      gallery:[__I[17],__I[16]],
      amenities:["Banheira vista mar","Pequeno-almoço incluído","Ar condicionado"] },
    { id:"s5", cap:"05", name:"Suite Brisa", price:11400, guests:2, size:"58 m²",
      desc:"Varanda sobre as palmeiras, luz da manhã.",
      img:__I[27],
      gallery:[__I[3],__I[4]],
      amenities:["Varanda privada","Pequeno-almoço incluído","Ar condicionado"] },
    { id:"s6", cap:"06", name:"Villa Duna", price:16800, guests:5, size:"140 m²",
      desc:"Dois quartos entre a duna e o jardim.",
      img:__I[30],
      gallery:[__I[8],__I[9]],
      amenities:["Dois quartos","Pequeno-almoço incluído","Ar condicionado"] }
  ],
  pausa: { img: __I[1] },
  expTitulo: { title: "Viver" },
  experiencias: [
    { id:"e1", name:"Barco ao pôr-do-sol", price:3500, unit:"por pessoa", img:__I[2],
      desc:"Vela tradicional, mar calmo e o céu a mudar de cor." },
    { id:"e2", name:"Mergulho no recife", price:5200, unit:"por pessoa", img:__I[18],
      desc:"Corais, peixes e tartarugas com guia local." },
    { id:"e3", name:"Tartarugas", price:2800, unit:"por pessoa", img:__I[29],
      desc:"Nadar com tartarugas em água transparente." },
    { id:"e5", name:"Yoga ao amanhecer", price:900, unit:"por pessoa", img:__I[35],
      desc:"No deck, quando o sol nasce sobre o oceano." },
    { id:"e6", name:"Spa na sombra", price:2400, unit:"por pessoa", img:__I[26],
      desc:"Massagem ao ar livre, entre velas e folhas." },
    { id:"e7", name:"Pequeno-almoço flutuante", price:1800, unit:"para dois", img:__I[19],
      desc:"Fruta, sumo e café servidos na piscina." },
  ],
  restaurante: {
    title: "Comer",
    text: "",
    img: __I[15],
    video: "",
    img2: __I[5],
    img3: __I[25]
  },
  galeriaTitulo: { title: "Olhar" },
  galeria: [
    { img:__I[13], legenda:"Tempo para si" },
    { img:__I[14], legenda:"Ilha vizinha" },
    { img:__I[11], legenda:"Sobre o mar" },
    { img:__I[34], legenda:"As villas" }
  ],
  testemunhos: [
    { nome:"Ana M.", texto:"Acordar com o mar à frente. Voltamos.", img:"" }
  ],
  reserva: {
    title: "Reservar",
    text: ""
  },
  footer: {
    text: "",
    nota: ""
  }
};
/* Guardar só as diferenças face ao de fábrica: na prévia as imagens vão
   embutidas e guardar tudo rebentava o espaço do navegador. */
window.MARE_KEY = "mare_data_v4";
function mareDiff(v, def){
  if(JSON.stringify(v) === JSON.stringify(def)) return undefined;
  if(v && def && typeof v === "object" && typeof def === "object"){
    var out = Array.isArray(v) ? {__arr: v.length} : {}, any = false;
    Object.keys(v).forEach(function(k){
      var d = mareDiff(v[k], def[k]);
      if(d !== undefined){ out[k] = d; any = true; }
    });
    if(Array.isArray(v) && v.length !== (def.length || 0)) any = true;
    return any ? out : undefined;
  }
  return v;
}
function mareApply(base, diff){
  if(diff === undefined) return base;
  if(diff && typeof diff === "object" && !Array.isArray(diff) && ("__arr" in diff || (base && typeof base === "object"))){
    var out = ("__arr" in diff) ? (Array.isArray(base) ? base.slice() : []) : Object.assign({}, base);
    if("__arr" in diff) out.length = diff.__arr;
    Object.keys(diff).forEach(function(k){ if(k !== "__arr") out[k] = mareApply(out[k], diff[k]); });
    return out;
  }
  return diff;
}
window.MARE_LOAD = function(){
  var def = JSON.parse(JSON.stringify(window.MARE_DEFAULT));
  try{
    var raw = localStorage.getItem(window.MARE_KEY);
    if(raw){ var d = JSON.parse(raw); if(d && typeof d === "object") return mareApply(def, d); }
  }catch(e){}
  return def;
};
window.MARE_SAVE = function(d){
  localStorage.setItem(window.MARE_KEY, JSON.stringify(mareDiff(d, window.MARE_DEFAULT) || {}));
};
window.MARE_FMT = function(v){
  return String(Math.round(Number(v||0))).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " MT";
};
