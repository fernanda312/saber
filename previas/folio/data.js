const A=window.A||{};
/* FÓLIO — dados editáveis no admin (admin.html). Guardados no navegador. */
const FOLIO_KEY='folioDataV8';
const FOLIO_DEFAULT={
adminPass:'admin123',brand:{name:'FÓLIO',tag:'Livraria',logo:''},
hero:{video:'',poster:A.hero,images:[A.hero]},
menuImg:A.menu,
sections:{
 bestTitle:'Mais vendidos',bestNote:'Preço de sócio em todos os títulos.',
 catTitle:'Estantes',shopTitle:'Catálogo',
 spaceTitle:'A casa',spaceText:'Estantes altas, luz quente e tempo para folhear sem pressa.',
 eventsTitle:'Encontros',contactTitle:'Fala connosco'},
contact:{whats:'258840000000',phone:'+258 84 000 0000',email:'ola@folio.exemplo',address:'Av. Julius Nyerere, nº 000',hours:'Seg–Sáb · 08:30–20:00'},
delivery:{fee:150,freeAbove:2500,note:'Entrega em 24–48h. Levantamento na loja sem custo.'},
memberDiscount:10,
categories:[
 {id:'ficcao',name:'Ficção',img:A.cat_ficcao},
 {id:'infantil',name:'Infantil',img:A.cat_infantil},
 {id:'negocios',name:'Negócios',img:A.cat_negocios},
 {id:'poesia',name:'Poesia',img:A.cat_poesia},
 {id:'bd',name:'BD & Manga',img:A.cat_bd},
 {id:'papelaria',name:'Papelaria',img:A.cat_papelaria}],
books:[
 {id:1,title:'A Casa das Páginas',author:'Lúcia Tembe',cat:'ficcao',price:1450,img:A.livro1,desc:'Um romance de família, segredos e uma biblioteca que guarda tudo.',stock:14,badge:'Nº 1',spine:'#000000'},
 {id:2,title:'Noite Aberta',author:'Mário Cossa',cat:'poesia',price:890,img:A.livro2,desc:'Poemas curtos para ler devagar, um por noite.',stock:22,badge:'',spine:'#111111'},
 {id:3,title:'O Rio e a Montanha',author:'Ana Sitoe',cat:'ficcao',price:1280,img:A.livro3,desc:'Uma viagem pelo interior do país contada a duas vozes.',stock:9,badge:'Novo',spine:'#000000'},
 {id:4,title:'Negócio com Alma',author:'Jorge Mário',cat:'negocios',price:1750,img:A.livro4,desc:'Estratégia prática para marcas pequenas com ambição grande.',stock:17,badge:'',spine:'#000000'},
 {id:5,title:'Estante Infinita',author:'Rita Nhantumbo',cat:'bd',price:1150,img:A.livro5,desc:'Banda desenhada de aventura entre prateleiras que nunca acabam.',stock:26,badge:'Nº 2',spine:'#111111'},
 {id:6,title:'Cores da Manhã',author:'Equipa Fólio',cat:'infantil',price:650,img:A.livro6,desc:'Histórias ilustradas para os primeiros leitores.',stock:40,badge:'',spine:'#000000'},
 {id:7,title:'Ler no Colo',author:'Sara Muchanga',cat:'ficcao',price:1190,img:A.livro7,desc:'Contos de domingo, chá quente e páginas sublinhadas.',stock:12,badge:'',spine:'#000000'},
 {id:8,title:'Alma & Rio',author:'Dina Fernando',cat:'poesia',price:820,img:A.livro8,desc:'Versos de amor e distância, edição de bolso.',stock:19,badge:'Novo',spine:'#000000'},
 {id:9,title:'Manual do Leitor',author:'Paulo Guambe',cat:'negocios',price:990,img:A.livro9,desc:'Como ler mais, reter melhor e organizar a tua estante.',stock:15,badge:'',spine:'#111111'},
 {id:10,title:'Café e Capítulo',author:'Lúcia Tembe',cat:'ficcao',price:1320,img:A.livro10,desc:'Romance leve passado numa livraria com café ao fundo.',stock:11,badge:'Nº 3',spine:'#000000'},
 {id:11,title:'Folhas de Outono',author:'Ana Sitoe',cat:'infantil',price:720,img:A.livro11,desc:'Um álbum ilustrado sobre estações e recomeços.',stock:28,badge:'',spine:'#000000'},
 {id:12,title:'Papel & Tinta',author:'Equipa Fólio',cat:'papelaria',price:540,img:A.livro12,desc:'Caderno de capa dura, papel pautado e fita marcadora.',stock:50,badge:'',spine:'#111111'},
 {id:13,title:'A Maçã do Banco',author:'Equipa Fólio',cat:'infantil',price:690,img:A.livro13,desc:'Uma maçã, um banco de jardim e uma manhã inteira de descobertas.',stock:32,badge:'',spine:'#000000'},
 {id:14,title:'Voa, Pequeno',author:'Sara Muchanga',cat:'infantil',price:740,img:A.livro14,desc:'Um álbum ilustrado sobre coragem e primeiros voos.',stock:24,badge:'Novo',spine:'#111111'},
 {id:15,title:'Pensar de Novo',author:'Jorge Mário',cat:'negocios',price:1680,img:A.livro15,desc:'Ideias práticas para mudar de ideias e decidir melhor.',stock:16,badge:'',spine:'#000000'},
 {id:16,title:'Trabalhar com Estilo',author:'Paulo Guambe',cat:'negocios',price:1490,img:A.livro16,desc:'Imagem, presença e confiança no trabalho de todos os dias.',stock:13,badge:'',spine:'#111111'},
 {id:17,title:'Não Digas Adeus',author:'Dina Fernando',cat:'poesia',price:860,img:A.livro17,desc:'Poemas de despedida e reencontro, para ler na relva.',stock:18,badge:'',spine:'#000000'},
 {id:18,title:'Cartas ao Vento',author:'Mário Cossa',cat:'poesia',price:910,img:A.livro18,desc:'Versos escritos em viagem, entre árvores e estações.',stock:15,badge:'Novo',spine:'#111111'},
 {id:19,title:'A Rapariga da Passadeira',author:'Rita Nhantumbo',cat:'bd',price:1180,img:A.livro19,desc:'Manga urbano sobre atravessar a cidade e os dias maus.',stock:21,badge:'',spine:'#000000'},
 {id:20,title:'Maré Baixa',author:'Rita Nhantumbo',cat:'bd',price:1120,img:A.livro20,desc:'Banda desenhada de rio, silêncio e segredos guardados.',stock:19,badge:'',spine:'#111111'},
 {id:21,title:'Anjos de Papel',author:'Ana Sitoe',cat:'bd',price:1240,img:A.livro21,desc:'Um manga delicado sobre amizade e cartas nunca enviadas.',stock:17,badge:'Novo',spine:'#000000'},
 {id:22,title:'Caderno da Lua',author:'Equipa Fólio',cat:'papelaria',price:580,img:A.livro22,desc:'Caderno espiral de capa dura com lua e montanhas.',stock:44,badge:'',spine:'#111111'},
 {id:23,title:'Caderno Castanho',author:'Equipa Fólio',cat:'papelaria',price:520,img:A.livro23,desc:'Caderno de pele sintética castanha, elástico e marcador.',stock:38,badge:'',spine:'#000000'},
 {id:24,title:'Caderno Preto',author:'Equipa Fólio',cat:'papelaria',price:610,img:A.livro24,desc:'Caderno preto de capa dura para ideias de todos os dias.',stock:41,badge:'',spine:'#111111'}],
events:[
 {title:'Clube de leitura',when:'Quintas · 18:00',img:A.clube,text:'Um livro por mês, conversa sem pressa.'},
 {title:'Lançamentos & autógrafos',when:'Sábados · 11:00',img:A.lancamentos,text:'Autores da casa, primeiras edições.'},
 {title:'Hora do conto',when:'Domingos · 10:00',img:A.conto,text:'Histórias lidas em voz alta para crianças.'}],
spaceVideo:'',spacePoster:A.casa_poster,
orders:[],clients:[],
chat:[{from:'loja',text:'Olá! Bem-vindo à FÓLIO. Procuras algum título?',at:''}]
};
function folioLoad(){try{const r=localStorage.getItem(FOLIO_KEY);if(r){const d=JSON.parse(r);const base=JSON.parse(JSON.stringify(FOLIO_DEFAULT));const out=Object.assign(base,d);
 if(Array.isArray(out.books)){const ids=new Set(out.books.map(b=>b.id));FOLIO_DEFAULT.books.forEach(b=>{if(!ids.has(b.id))out.books.push(JSON.parse(JSON.stringify(b)))})}
 if(Array.isArray(out.categories)){const ids=new Set(out.categories.map(c=>c.id));FOLIO_DEFAULT.categories.forEach(c=>{if(!ids.has(c.id))out.categories.push(JSON.parse(JSON.stringify(c)))})}
 (out.books||[]).forEach(b=>{if(!b.img){const o=FOLIO_DEFAULT.books.find(x=>x.id===b.id);if(o)b.img=o.img}});
 (out.categories||[]).forEach(x=>{if(!x.img){const o=FOLIO_DEFAULT.categories.find(y=>y.id===x.id);if(o)x.img=o.img}});
 (out.events||[]).forEach((x,i)=>{if(!x.img&&FOLIO_DEFAULT.events[i])x.img=FOLIO_DEFAULT.events[i].img});
 if(out.hero&&!out.hero.poster)out.hero.poster=FOLIO_DEFAULT.hero.poster;
 if(!out.menuImg)out.menuImg=FOLIO_DEFAULT.menuImg;
 if(!out.spacePoster)out.spacePoster=FOLIO_DEFAULT.spacePoster;
 if(out.spaceVideo===undefined)out.spaceVideo=FOLIO_DEFAULT.spaceVideo;
 return out;}}catch(e){}return JSON.parse(JSON.stringify(FOLIO_DEFAULT));}
function folioSave(d){try{const c=JSON.parse(JSON.stringify(d));const def=FOLIO_DEFAULT;
 /* nao guardar outra vez as imagens por omissao (sao grandes e rebentam o aparelho) */
 (c.books||[]).forEach(b=>{const o=def.books.find(x=>x.id===b.id);if(o&&b.img===o.img)delete b.img});
 (c.categories||[]).forEach(x=>{const o=def.categories.find(y=>y.id===x.id);if(o&&x.img===o.img)delete x.img});
 (c.events||[]).forEach((x,i)=>{if(def.events[i]&&x.img===def.events[i].img)delete x.img});
 if(c.hero&&c.hero.poster===def.hero.poster){delete c.hero.poster;c.hero.images=[]}
 if(c.menuImg===def.menuImg)delete c.menuImg;
 if(c.spacePoster===def.spacePoster)delete c.spacePoster;
 if(c.spaceVideo===def.spaceVideo)delete c.spaceVideo;
 localStorage.setItem(FOLIO_KEY,JSON.stringify(c));return true;}catch(e){return false;}}
function mt(v){return Number(v||0).toLocaleString('pt-MZ')+' MT';}
