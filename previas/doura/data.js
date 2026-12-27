window.DOURA_DEFAULT={
brand:"DOURA",adminPass:"admin123",tagline:"Uma mesa. Uma noite.",logo:"",
heroImg:__I[18],heroVideo:"",heroKicker:"Restaurante · Bar",heroTitle:"Uma mesa.\nUma noite.",heroBtn:"Reservar mesa",heroFrase:"Cozinha de autor, mar e brasa.",
whatsapp:"840000000",whatsappLabel:"84 000 0000",taxa:150,
hours:"Ter–Dom · 12h–23h",zone:"Zona da Polana",address:"Avenida principal, nº 00",
introKicker:"A casa",introTitle:"Cozinha de autor,\nluz baixa.",introText:"Pratos de assinatura, mar e brasa, servidos sem pressa numa sala de tons escuros e dourados.",introImg:__I[19],introVideo:("data:video/mp4;base64,"+window.__V),somAmbiente:("data:audio/mpeg;base64,"+window.__S),finalVideo:"",finalImg:__I[13],finalImgs:[__I[9],__I[10],__I[11],__I[12]],finalKicker:"A noite",finalTitle:"Uma mesa.\nUma noite.",
assinaturaKicker:"Assinatura do chef",assinaturaTitle:"Três pratos,\nnenhum acaso.",
cartaKicker:"A carta",cartaTitle:"Para pedir\nsem pressa.",
salaKicker:"A sala",salaTitle:"Escuro, dourado\ne silêncio bom.",salaText:"Mesas postas à luz das velas, bar de garrafas altas e serviço discreto. Para jantares a dois, família e noites privadas.",salaImg:__I[27],
barKicker:"Bar & bolhas",barTitle:"A noite começa\nna taça.",barText:"Espumante bem frio e cocktails de assinatura, antes ou depois do jantar.",barImg:__I[0],
eventoImg:__I[22],reservaTitle:"Reserve a sua mesa",
gallery:[__I[26],__I[28],__I[6],__I[4],__I[15],__I[16]],galleryLegendas:["A sala à noite","Mesas postas","A cozinha","O chef","O prato do chef","Escuro e dourado"],
dishes:[
{id:1,cat:"Entradas",name:"Vieiras Douradas",desc:"Purê de ervilha, flores comestíveis, manteiga noisette.",price:780,img:__I[7],assinatura:true},
{id:2,cat:"Entradas",name:"Polvo da Brasa",desc:"Tentáculo grelhado, legumes da estação, azeite fumado.",price:820,img:__I[24]},
{id:3,cat:"Entradas",name:"Camarão Tigre",desc:"Manteiga de alho negro, lima e ervas frescas.",price:950,img:__I[2]},
{id:14,cat:"Entradas",name:"Tartar de Atum",desc:"Atum cortado à faca, abacate e lima.",price:860,img:__I[31]},
{id:4,cat:"Do mar",name:"Peixe do Dia",desc:"Pele crocante, creme cítrico, legumes glaceados.",price:1350,img:__I[23]},
{id:5,cat:"Do mar",name:"Salmão da Casa",desc:"Selado, ervas, molho de champanhe.",price:1550,img:__I[29]},
{id:15,cat:"Do mar",name:"Lagosta da Brasa",desc:"Manteiga de ervas e limão queimado.",price:1850,img:__I[20]},
{id:6,cat:"Da brasa",name:"Carne Maturada",desc:"Corte premium fatiado, jus de pimenta, cogumelos.",price:1950,img:__I[3],assinatura:true},
{id:7,cat:"Da brasa",name:"Frango Crocante DOURA",desc:"Dois molhos da casa, limão queimado, ervas.",price:890,img:__I[14]},
{id:8,cat:"Da brasa",name:"Massa Fresca da Noite",desc:"Massa feita na casa, tomate confitado, manjericão.",price:720,img:__I[21]},
{id:16,cat:"Da brasa",name:"Borrego Lento",desc:"Cozido devagar, jus escuro e laranja.",price:1650,img:__I[1]},
{id:9,cat:"Assinatura",name:"O Prato do Chef",desc:"A criação da estação, servida em pedra negra.",price:2200,img:__I[25],assinatura:true},
{id:10,cat:"Bar",name:"Espumante Gelado",desc:"Taça bem fria, bolhas finas.",price:550,img:__I[8]},
{id:11,cat:"Bar",name:"Cocktail da Casa",desc:"Âmbar, cítrico, gelo claro.",price:480,img:__I[5]},
{id:12,cat:"Bar",name:"Vinho da Adega",desc:"Seleção do sommelier, por taça.",price:620,img:__I[33]},
{id:13,cat:"Sobremesa",name:"Chocolate & Framboesa",desc:"Esfera de chocolate negro, gelado da casa.",price:420,img:__I[30]},
{id:17,cat:"Sobremesa",name:"Tarte de Lima",desc:"Merengue tostado e lima fresca.",price:390,img:__I[32]},
{id:18,cat:"Sobremesa",name:"Gelado de Baunilha",desc:"Baunilha, crocante de amêndoa e mel.",price:450,img:__I[17]}
]};
/* Guardar só as diferenças face ao de fábrica: na prévia as imagens vão
   embutidas e guardar tudo rebentava o espaço do navegador. */
window.DOURA_KEY="doura_data_v6";
function douraDiff(v,def){
 if(JSON.stringify(v)===JSON.stringify(def))return undefined;
 if(v&&def&&typeof v==="object"&&typeof def==="object"){
  var out=Array.isArray(v)?{__arr:v.length}:{},any=false;
  Object.keys(v).forEach(function(k){var d=douraDiff(v[k],def[k]);if(d!==undefined){out[k]=d;any=true}});
  if(Array.isArray(v)&&v.length!==(def.length||0))any=true;
  return any?out:undefined;
 }
 return v;
}
function douraApply(base,diff){
 if(diff===undefined)return base;
 if(diff&&typeof diff==="object"&&!Array.isArray(diff)&&("__arr" in diff||(base&&typeof base==="object"))){
  var out=("__arr" in diff)?(Array.isArray(base)?base.slice():[]):Object.assign({},base);
  if("__arr" in diff)out.length=diff.__arr;
  Object.keys(diff).forEach(function(k){if(k!=="__arr")out[k]=douraApply(out[k],diff[k])});
  return out;
 }
 return diff;
}
window.loadDoura=function(){
 var def=JSON.parse(JSON.stringify(window.DOURA_DEFAULT));
 try{var s=JSON.parse(localStorage.getItem(window.DOURA_KEY));if(s&&typeof s==="object")return douraApply(def,s)}catch(e){}
 return def;
};
window.saveDoura=function(d){
 try{localStorage.setItem(window.DOURA_KEY,JSON.stringify(douraDiff(d,window.DOURA_DEFAULT)||{}));return true}
 catch(e){return false}
};
window.mt=function(v){return String(Math.round(Number(v||0))).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" MT"};
