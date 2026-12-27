window.DOURA_DEFAULT={
brand:"DOURA",tagline:"Uma mesa. Uma noite.",logo:"",
heroImg:__I[16],heroVideo:"",heroKicker:"Restaurante · Bar",heroTitle:"Uma mesa.\nUma noite.",heroBtn:"Reservar mesa",heroFrase:"Cozinha de autor, mar e brasa.",
whatsapp:"840000000",whatsappLabel:"84 000 0000",taxa:150,
hours:"Ter–Dom · 12h–23h",zone:"Zona da Polana",address:"Avenida principal, nº 00",
introKicker:"A casa",introTitle:"Cozinha de autor,\nluz baixa.",introText:"Pratos de assinatura, mar e brasa, servidos sem pressa numa sala de tons escuros e dourados.",introImg:__I[17],introVideo:("data:video/mp4;base64,"+window.__V),somAmbiente:("data:audio/mpeg;base64,"+window.__S),finalVideo:"",finalImg:__I[12],finalImgs:[__I[8],__I[9],__I[10],__I[11]],finalKicker:"A noite",finalTitle:"Uma mesa.\nUma noite.",
assinaturaKicker:"Assinatura do chef",assinaturaTitle:"Três pratos,\nnenhum acaso.",
cartaKicker:"A carta",cartaTitle:"Para pedir\nsem pressa.",
salaKicker:"A sala",salaTitle:"Escuro, dourado\ne silêncio bom.",salaText:"Mesas postas à luz das velas, bar de garrafas altas e serviço discreto. Para jantares a dois, família e noites privadas.",salaImg:__I[24],
barKicker:"Bar & bolhas",barTitle:"A noite começa\nna taça.",barText:"Espumante bem frio e cocktails de assinatura, antes ou depois do jantar.",barImg:__I[0],
chefImg:__I[5],eventoImg:__I[19],reservaTitle:"Reserve a sua mesa",
gallery:[__I[23],__I[25],__I[5],__I[3],__I[14],__I[15]],
dishes:[
{id:1,cat:"Entradas",name:"Vieiras Douradas",desc:"Purê de ervilha, flores comestíveis, manteiga noisette.",price:780,img:__I[6],assinatura:true},
{id:2,cat:"Entradas",name:"Polvo da Brasa",desc:"Tentáculo grelhado, legumes da estação, azeite fumado.",price:820,img:__I[21]},
{id:3,cat:"Entradas",name:"Camarão Tigre",desc:"Manteiga de alho negro, lima e ervas frescas.",price:950,img:__I[1]},
{id:4,cat:"Do mar",name:"Peixe do Dia",desc:"Pele crocante, creme cítrico, legumes glaceados.",price:1350,img:__I[20]},
{id:5,cat:"Do mar",name:"Salmão da Casa",desc:"Selado, ervas, molho de champanhe.",price:1550,img:__I[26]},
{id:6,cat:"Da brasa",name:"Carne Maturada",desc:"Corte premium fatiado, jus de pimenta, cogumelos.",price:1950,img:__I[2],assinatura:true},
{id:7,cat:"Da brasa",name:"Frango Crocante DOURA",desc:"Dois molhos da casa, limão queimado, ervas.",price:890,img:__I[13]},
{id:8,cat:"Da brasa",name:"Massa Fresca da Noite",desc:"Massa feita na casa, tomate confitado, manjericão.",price:720,img:__I[18]},
{id:9,cat:"Assinatura",name:"O Prato do Chef",desc:"A criação da estação, servida em pedra negra.",price:2200,img:__I[22],assinatura:true},
{id:10,cat:"Bar",name:"Espumante Gelado",desc:"Taça bem fria, bolhas finas.",price:550,img:__I[7]},
{id:11,cat:"Bar",name:"Cocktail da Casa",desc:"Âmbar, cítrico, gelo claro.",price:480,img:__I[4]},
{id:12,cat:"Bar",name:"Vinho da Adega",desc:"Seleção do sommelier, por taça.",price:620,img:__I[28]},
{id:13,cat:"Sobremesa",name:"Chocolate & Framboesa",desc:"Esfera de chocolate negro, gelado da casa.",price:420,img:__I[27]}
]};
window.loadDoura=function(){try{var s=JSON.parse(localStorage.getItem("doura_data_v5"));if(s&&s.dishes)return Object.assign({},window.DOURA_DEFAULT,s)}catch(e){}return JSON.parse(JSON.stringify(window.DOURA_DEFAULT))};
window.saveDoura=function(d){localStorage.setItem("doura_data_v5",JSON.stringify(d))};
window.mt=function(v){return Number(v||0).toLocaleString("pt-MZ")+" MT"};
