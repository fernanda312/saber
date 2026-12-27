/* TRAÇO — dados partilhados site + admin (prévia local) */
const TRACO_KEY='traco_v5';
const TRACO_DEFAULT={
 brand:'TRAÇO', tagline:'Tatuagem premium', logo:'',
 heroKicker:'', heroWord:'Arte na pele.',
 heroSub:'', heroCta:'Marcar sessão',
 heroVideo:'data:video/mp4;base64,'+window.__V.heroVideo, heroPoster:__I[27],
 heroImages:[__I[27]],
 marquee:'TINTA PRETA · FINE LINE · REALISMO · ORNAMENTAL · FLORAL · GEOMÉTRICO · ',
 stripVideo1:'data:video/mp4;base64,'+window.__V.stripVideo1, stripVideo1Poster:__I[17],
 stripVideo2:'data:video/mp4;base64,'+window.__V.stripVideo2, stripVideo2Poster:__I[18],
 stripImages:[__I[12],__I[13],__I[14],__I[15],__I[16]],
 stylesTitle:'Estilos', stylesSub:'Toca num cartão para ver de perto.',
 artistsTitle:'Artistas', artistsSub:'Quatro mãos. Quatro assinaturas.',
 galleryTitle:'Pele', gallerySub:'Trabalhos recentes em tinta preta.',
 spaceTitle:'O espaço', spaceText:'Privado. Limpo. Calmo.',
 spaceImage:__I[5], detailImage:__I[4], menuImage:__I[28], bookingImage:__I[29],
 video2:'data:video/mp4;base64,'+window.__V.video2, video2Poster:__I[31],
 video3:'data:video/mp4;base64,'+window.__V.video3, video3Poster:__I[30],
 pressQuote:'“A linha mais fina, a mão mais segura. Tatuagem como arte — não como moda.”',
 pressSource:'— Revista de cultura, edição de arte corporal',
 hours:'Ter–Dom · 10h–20h', closed:'Segunda · fechado',
 address:'Bairro Central · morada por confirmar',
 whatsapp:'258840000000', phoneDisplay:'84 000 0000', email:'ola@traco.exemplo', instagram:'@traco.studio',
 depositPercent:30, bookingFee:500,
 pricesNote:'Preço final depois da conversa e do desenho. O sinal abate no valor da sessão.',
 bookingTitle:'Marcar', bookingSub:'Conta a ideia. Respondemos no WhatsApp.',
 chatTitle:'Falar connosco', chatSub:'Pergunta rápida? Escreve aqui.',
 footerText:'Arte na pele, para sempre.',
 styles:[
  {name:'Fine line',desc:'Linha fina, delicada, precisa. Desenho à medida.',price:2500,img:__I[7]},
  {name:'Cor viva',desc:'Cor saturada que respira na pele. Flor, retrato, símbolo.',price:4500,img:__I[6]},
  {name:'Realismo',desc:'Profundidade, luz e retrato em preto e cinzento. Peça de assinatura.',price:6500,img:__I[11]},
  {name:'Ornamental',desc:'Ornamento desenhado para o movimento do corpo.',price:4500,img:__I[10]},
  {name:'Floral',desc:'Rosas e peónias em tinta preta, com volume e sombra.',price:4000,img:__I[8]},
  {name:'Geométrico',desc:'Padrão, simetria e precisão na pele.',price:4000,img:__I[9]}
 ],
 artists:[
  {name:'Kiala',role:'Fine line · ornamental',bio:'Linha fina e ornamento, desenhados à mão para o teu corpo.',img:__I[0]},
  {name:'Délcio',role:'Geométrico · peças grandes',bio:'Geometria e composição forte em tinta preta, sem perder detalhe.',img:__I[1]},
  {name:'Luana',role:'Realismo preto e cinzento',bio:'Retratos e floral com luz, sombra e presença.',img:__I[2]},
  {name:'Mário',role:'Cover-up · floral',bio:'Transforma peças antigas em histórias novas.',img:__I[3]}
 ],
 gallery:[__I[19],__I[20],__I[21],__I[22],__I[23],__I[24],__I[25],__I[26]],
 bookings:[], clients:[], chat:[]
};
function tracoLoad(){
 try{const raw=localStorage.getItem(TRACO_KEY); if(raw){const d=JSON.parse(raw); return Object.assign(JSON.parse(JSON.stringify(TRACO_DEFAULT)),d);}}catch(e){}
 return JSON.parse(JSON.stringify(TRACO_DEFAULT));
}
function tracoSave(d){try{localStorage.setItem(TRACO_KEY,JSON.stringify(d));return true;}catch(e){alert('Espaço cheio no aparelho. Usa fotos mais leves.');return false;}}
function mt(v){return String(Math.round(Number(v||0))).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' MT';}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
