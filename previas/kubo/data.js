const KUBO_DEFAULT={
 logoText:"kubo", logoImg:"",
 whatsapp:"+258 84 000 0000", email:"ola@kubo.exemplo", zone:"Entregas em todo o país",
 delivery:250,
 announce:"Kits por idade · entrega em todo o país",
 brands:["NWANA","brinca.","MADERA","toto & co","KAYA kids","pequeno mundo","LUMA","bebé & eu"],
 heroEyebrow:"Kits por idade · 0 aos 5 anos",
 heroTitle:"O brincar certo,\npara cada fase.",
 heroSub:"Brinquedos de madeira e livros escolhidos para o que o cérebro do seu filho está a aprender agora.",
 heroImgs:["asset:4"], galleryVideo:"asset:5",
 checks:["Madeira natural, sem ecrãs","Guia simples para os pais","Feito para durar e passar de irmão em irmão"],
 secAge:"Qual é a idade do seu filho?",
 secKits:"Kits por fase",
 secInside:"Dentro de cada caixa",
 secHow:"Como funciona",
 secGallery:"A brincar, a aprender",
 secVoices:"Mães que já brincam connosco",
 secFaq:"Perguntas frequentes",
 insideText:"Cada caixa traz brinquedos de madeira, um livro e um guia curto com ideias de brincadeira semana a semana. Sem ruído, sem ecrãs — só mãos curiosas.",
 insideImg:"asset:6",
 statText:"do crescimento do cérebro acontece até aos 5 anos. É agora que brincar conta mais.",
 steps:[
  {t:"Diga-nos a idade",d:"Escolha a fase do seu filho, dos 0 meses aos 5 anos."},
  {t:"Receba a caixa",d:"O kit chega a casa com brinquedos, livro e guia dos pais."},
  {t:"Brinquem juntos",d:"Ideias simples, semana a semana, ao ritmo da criança."}
 ],
 kits:[
  {id:1,name:"Kit Olhar",age:"0–3 meses",min:0,max:3,price:2450,img:"asset:7",color:"#ffffff",desc:"Contrastes, sons suaves e primeiros focos.",items:["Cartões de contraste","Roca de madeira","Livro de pano","Guia dos pais"]},
  {id:2,name:"Kit Agarrar",age:"4–6 meses",min:4,max:6,price:2850,img:"asset:8",color:"#ffffff",desc:"Mãos que agarram, boca que explora.",items:["Argolas de empilhar","Bola sensorial","Mordedor de madeira","Livro ilustrado","Guia dos pais"]},
  {id:3,name:"Kit Explorar",age:"7–12 meses",min:7,max:12,price:3400,img:"asset:9",color:"#ffffff",desc:"Causa e efeito, esconder e encontrar.",items:["Caixa de formas","Copo de encaixe","Carrinho de madeira","Livro ilustrado","Guia dos pais"]},
  {id:4,name:"Kit Empilhar",age:"13–24 meses",min:13,max:24,price:3950,img:"asset:10",color:"#ffffff",desc:"Torres, encaixes e primeiras palavras.",items:["Blocos de empilhar","Puzzle de encaixe","Ábaco pequeno","Livro de palavras","Guia dos pais"]},
  {id:5,name:"Kit Imaginar",age:"2–3 anos",min:25,max:36,price:4500,img:"asset:11",color:"#ffffff",desc:"Histórias, faz-de-conta e autonomia.",items:["Blocos de construir","Jogo de memória","Livro de histórias","Guia dos pais"]},
  {id:6,name:"Kit Criar",age:"4–5 anos",min:37,max:60,price:4950,img:"asset:12",color:"#ffffff",desc:"Lógica, letras e grandes invenções.",items:["Kit de construção","Jogo de letras","Livro de desafios","Guia dos pais"]}
 ],
 gallery:["asset:13","asset:14"],
 testimonials:[
  {name:"Ana, mãe do Tomás (14 meses)",text:"Ele passa meia hora a empilhar e a derrubar. Eu só observo — e aprendo com o guia.",img:""},
  {name:"Luísa, mãe da Nélia (8 meses)",text:"A caixa chegou e foi logo a primeira coisa que ela agarrou. Madeira bonita, sem barulho.",img:""},
  {name:"Carla, mãe do Enzo (3 anos)",text:"O livro da caixa virou o livro de todas as noites. Vale cada metical.",img:"asset:12"}
 ],
 faqs:[
  {q:"Como escolho o kit certo?",a:"Use a régua de idade nesta página ou fale connosco no WhatsApp. Se a criança estiver entre duas fases, recomendamos a seguinte."},
  {q:"Posso comprar só um kit, sem subscrição?",a:"Sim. Cada kit compra-se uma vez, sem compromisso. Quando a criança crescer, encomenda a fase seguinte."},
  {q:"Como pago e recebo?",a:"Confirme a encomenda nesta página ou pelo WhatsApp e combinamos o pagamento e a entrega. Entregamos em todo o país."},
  {q:"Os materiais são seguros?",a:"Madeira natural com acabamento suave e peças grandes para as idades mais novas, pensadas para mãos e bocas curiosas."}
 ]
};
function kuboLoad(){try{const s=localStorage.getItem("kubo_v6");if(s)return Object.assign({},JSON.parse(JSON.stringify(KUBO_DEFAULT)),JSON.parse(s))}catch(e){}return JSON.parse(JSON.stringify(KUBO_DEFAULT))}
function kuboSave(d){localStorage.setItem("kubo_v6",JSON.stringify(d))}
function kuboList(k){try{return JSON.parse(localStorage.getItem(k)||"[]")}catch(e){return[]}}
function kuboSetList(k,v){localStorage.setItem(k,JSON.stringify(v))}
const mt=n=>String(Math.round(Number(n||0))).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" MT";
