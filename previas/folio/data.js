const A=window.A||{};
/* FÓLIO — dados editáveis no admin (admin.html). Guardados no navegador. */
const FOLIO_KEY='folioDataV2';
const FOLIO_DEFAULT={
brand:{name:'FÓLIO',tag:'Livraria',logo:''},
hero:{title:'Ler é chegar.',cta:'Abrir o catálogo',video:A.hero_mp4,poster:A.hero,
 images:[A.hero,A.leitora,A.corredor,A.pilha]},
sections:{
 bestTitle:'Mais vendidos',bestNote:'Preço de sócio em todos os títulos.',
 catTitle:'Estantes',shopTitle:'Catálogo',
 spaceTitle:'A casa',spaceText:'Estantes altas, luz quente e tempo para folhear sem pressa.',
 eventsTitle:'Encontros',contactTitle:'Fala connosco'},
contact:{whats:'258840000000',phone:'+258 84 000 0000',email:'ola@folio.exemplo',address:'Av. Julius Nyerere, nº 000',hours:'Seg–Sáb · 08:30–20:00'},
delivery:{fee:150,freeAbove:2500,note:'Entrega em 24–48h. Levantamento na loja sem custo.'},
memberDiscount:10,
categories:[
 {id:'ficcao',name:'Ficção',img:A.biblioteca},
 {id:'infantil',name:'Infantil',img:A.crianca},
 {id:'negocios',name:'Negócios',img:A.antigos},
 {id:'poesia',name:'Poesia',img:A.aberto},
 {id:'bd',name:'BD & Manga',img:A.manga},
 {id:'papelaria',name:'Papelaria',img:A.caderno}],
books:[
 {id:1,title:'A Casa das Páginas',author:'Lúcia Tembe',cat:'ficcao',price:1450,img:A.loja,desc:'Um romance de família, segredos e uma biblioteca que guarda tudo.',stock:14,badge:'Nº 1',spine:'#8f0f14'},
 {id:2,title:'Noite Aberta',author:'Mário Cossa',cat:'poesia',price:890,img:A.aberto,desc:'Poemas curtos para ler devagar, um por noite.',stock:22,badge:'',spine:'#111111'},
 {id:3,title:'O Rio e a Montanha',author:'Ana Sitoe',cat:'ficcao',price:1280,img:A.paginas,desc:'Uma viagem pelo interior do país contada a duas vozes.',stock:9,badge:'Novo',spine:'#5c0a0a'},
 {id:4,title:'Negócio com Alma',author:'Jorge Mário',cat:'negocios',price:1750,img:A.antigos,desc:'Estratégia prática para marcas pequenas com ambição grande.',stock:17,badge:'',spine:'#8f0f14'},
 {id:5,title:'Estante Infinita',author:'Rita Nhantumbo',cat:'bd',price:1150,img:A.manga2,desc:'Banda desenhada de aventura entre prateleiras que nunca acabam.',stock:26,badge:'Nº 2',spine:'#111111'},
 {id:6,title:'Cores da Manhã',author:'Equipa Fólio',cat:'infantil',price:650,img:A.crianca,desc:'Histórias ilustradas para os primeiros leitores.',stock:40,badge:'',spine:'#b3121a'},
 {id:7,title:'Ler no Colo',author:'Sara Muchanga',cat:'ficcao',price:1190,img:A.leitora,desc:'Contos de domingo, chá quente e páginas sublinhadas.',stock:12,badge:'',spine:'#5c0a0a'},
 {id:8,title:'Alma & Rio',author:'Dina Fernando',cat:'poesia',price:820,img:A.janela,desc:'Versos de amor e distância, edição de bolso.',stock:19,badge:'Novo',spine:'#8f0f14'},
 {id:9,title:'Manual do Leitor',author:'Paulo Guambe',cat:'negocios',price:990,img:A.pilha,desc:'Como ler mais, reter melhor e organizar a tua estante.',stock:15,badge:'',spine:'#111111'},
 {id:10,title:'Café e Capítulo',author:'Lúcia Tembe',cat:'ficcao',price:1320,img:A.cafe,desc:'Romance leve passado numa livraria com café ao fundo.',stock:11,badge:'Nº 3',spine:'#8f0f14'},
 {id:11,title:'Folhas de Outono',author:'Ana Sitoe',cat:'infantil',price:720,img:A.escolha,desc:'Um álbum ilustrado sobre estações e recomeços.',stock:28,badge:'',spine:'#5c0a0a'},
 {id:12,title:'Papel & Tinta',author:'Equipa Fólio',cat:'papelaria',price:540,img:A.caderno,desc:'Caderno de capa dura, papel pautado e fita marcadora.',stock:50,badge:'',spine:'#111111'}],
events:[
 {title:'Clube de leitura',when:'Quintas · 18:00',img:A.leitora,text:'Um livro por mês, conversa sem pressa.'},
 {title:'Lançamentos & autógrafos',when:'Sábados · 11:00',img:A.cantinho,text:'Autores da casa, primeiras edições.'},
 {title:'Hora do conto',when:'Domingos · 10:00',img:A.crianca,text:'Histórias lidas em voz alta para crianças.'}],
spaceImages:[A.corredor,A.loja,A.biblioteca,A.escada,A.manga2,A.pilha],
orders:[],clients:[],
chat:[{from:'loja',text:'Olá! Bem-vindo à FÓLIO. Procuras algum título?',at:''}]
};
function folioLoad(){try{const r=localStorage.getItem(FOLIO_KEY);if(r){const d=JSON.parse(r);const base=JSON.parse(JSON.stringify(FOLIO_DEFAULT));return Object.assign(base,d);}}catch(e){}return JSON.parse(JSON.stringify(FOLIO_DEFAULT));}
function folioSave(d){try{localStorage.setItem(FOLIO_KEY,JSON.stringify(d));return true;}catch(e){return false;}}
function mt(v){return Number(v||0).toLocaleString('pt-MZ')+' MT';}
