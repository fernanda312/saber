/* ÁTRIO v6 — dados editáveis no admin (localStorage até ligar Supabase) */
const ATRIO_PADRAO = {
  marca: "ÁTRIO", adminPass: "admin123", marcaSub: "clube de trabalho", logo: "",
  heroKicker: "coworking premium — moçambique",
  heroTitulo1: "ÁTRIO", heroTitulo2: "A casa do novo trabalho.",
  heroTexto: "",
  heroBotao: "Pedir visita",
  faixa: "SALÃO ✳ GALERIA ✳ ATELIER ✳ ESTÚDIO ✳ PODCAST ✳ AUDITÓRIO ✳ CAFÉ & BAR ✳ PROGRAMA CULTURAL ✳ ",
  manifestoKicker: "01 — A casa",
  manifesto: "Não é um escritório. É a casa onde o trabalho encontra a vida social: mesas de biblioteca, café de especialidade, talks ao fim da tarde e gente que puxa por si.",
  espacosKicker: "02 — Espaços", espacosTitulo: "PLANTAS DA CASA",
  planosKicker: "03 — Membros", planosTitulo: "QUATRO FORMAS DE PERTENCER",
  planosNota: "Inscrição única de membro: {inscricao} MT. Primeira visita gratuita, com marcação.",
  programaKicker: "04 — Programa", programaTitulo: "O ÚLTIMO DA CASA",
  galeriaKicker: "05 — Arquivo", galeriaTitulo: "FOLHA DE CONTACTOS",
  visitaKicker: "06 — Visita", visitaTitulo: "VENHA CONHECER A CASA",
  visitaBotao: "Enviar pedido pelo WhatsApp",
  chatTitulo: "Perguntar à casa",
  fotos: [window.__I[0],window.__I[1],window.__I[2],window.__I[3],window.__I[4],window.__I[5],window.__I[6],window.__I[7],window.__I[8],window.__I[9],window.__I[10],window.__I[11],window.__I[12],window.__I[13]],
  videoAtelier: "", posterAtelier: "",
  legendas: ["FIG. 01 — O salão","FIG. 02 — A biblioteca","FIG. 03 — Membro em residência"],
  espacos: [
    {nome:"O Salão", texto:"Mesas livres, sofás fundos e café sempre quente. Chegue, sente-se, comece.", preco:9500, unidade:"/ mês", foto:4, detalhes:["10 dias por mês","salas de reunião à hora","programa cultural incluído"]},
    {nome:"A Galeria", texto:"Mesas de biblioteca e luz o dia inteiro, para quem trabalha todos os dias.", preco:16500, unidade:"/ mês", foto:5, detalhes:["acesso todos os dias","2 h de sala / mês","até 3 convidados / dia"]},
    {nome:"O Atelier", texto:"A sua mesa, o seu armário, o seu canto. Ninguém mexe nas suas coisas.", preco:28000, unidade:"/ mês", foto:10, detalhes:["mesa fixa só sua","armário com chave","6 h de sala / mês"]},
    {nome:"Estúdio Privado", texto:"Porta que fecha, equipa dentro, nome na porta. A casa dentro da casa.", preco:65000, unidade:"/ mês", foto:6, detalhes:["equipas de 2 a 10","logo na porta","salas e programa incluídos"]},
    {nome:"Sala de Reunião", texto:"Vidro, ecrã grande e café incluído. Para fechar o negócio com calma.", preco:2500, unidade:"/ hora", foto:7, detalhes:["até 12 pessoas","ecrã e quadro","café incluído"]}
  ],
  planos: [
    {nome:"SALÃO", acesso:"10 dias / mês", preco:9500, texto:"Para quem vem buscar inspiração e gente boa, sem compromisso diário.", foto:9, detalhes:["mesas livres do salão","café e internet rápida","programa cultural e eventos","convidados bem-vindos"], destaque:false},
    {nome:"GALERIA", acesso:"todos os dias", preco:16500, texto:"A casa aberta todos os dias: mesas de biblioteca, sofás e salas à hora.", foto:12, detalhes:["acesso livre todos os dias","2 h de sala de reunião / mês","café e internet rápida","programa cultural incluído"], destaque:true},
    {nome:"ATELIER", acesso:"mesa fixa", preco:28000, texto:"Mesa só sua dentro do salão, com armário e a energia da casa à volta.", foto:13, detalhes:["mesa fixa e armário com chave","acesso todos os dias","6 h de sala de reunião / mês","morada comercial da casa"], destaque:false},
    {nome:"ESTÚDIO", acesso:"escritório privado", preco:65000, texto:"Escritório privado para a sua equipa, com tudo da casa incluído.", foto:3, detalhes:["equipas de 2 a 10 pessoas","logo na porta do estúdio","salas e programa incluídos","concierge da casa"], destaque:false}
  ],
  programa: [
    {dia:"QUA", hora:"18:30", nome:"Talk de membros", texto:"Uma história, uma lição, um copo no fim.", preco:0, unidade:"membros", foto:2, detalhes:["auditório da casa","entrada livre para membros"]},
    {dia:"QUI", hora:"17:00", nome:"Estúdio de podcast", texto:"Grave como profissional, com vídeo incluído.", preco:3500, unidade:"/ hora", foto:1, detalhes:["microfones de estúdio","vídeo e som tratados"]},
    {dia:"SEX", hora:"19:00", nome:"Café & bar da casa", texto:"O fim de tarde onde os negócios nascem.", preco:0, unidade:"membros", foto:8, detalhes:["café de especialidade","carta curta de bar"]},
    {dia:"SÁB", hora:"10:00", nome:"Auditório & lançamentos", texto:"Apresente ao mundo, com som e ecrã gigante.", preco:45000, unidade:"/ evento", foto:11, detalhes:["até 120 pessoas","som, luz e ecrã gigante"]}
  ],
  testemunhos: [
    {texto:"Entrei para trabalhar. Fiquei pela gente.", nome:"membro do salão"},
    {texto:"A minha equipa cresceu sem mudar de casa.", nome:"fundadora, estúdio privado"},
    {texto:"O podcast saiu daqui directo para o mundo.", nome:"criadora de conteúdo"}
  ],
  taxaInscricao: 5000, taxaVisita: 0,
  whatsapp: "258840000000", telefone: "84 000 0000", email: "ola@atrio.co.mz",
  morada: "Zona da Polana · Moçambique",
  horarios: "segunda a sexta · 08:00–22:00 — sábado · 09:00–18:00",
  rodape: "visitas com marcação · membros todos os dias"
};
function atrioDados(){
  let g = {};
  try { g = JSON.parse(localStorage.getItem("atrio-site-v4") || "{}"); } catch(e){}
  const D = Object.assign({}, ATRIO_PADRAO, g);
  if (!g.fotos || g.fotos.some(f => f && /^https?:/.test(f))) D.fotos = ATRIO_PADRAO.fotos;
  else D.fotos = g.fotos.map((f,i) => f || ATRIO_PADRAO.fotos[i]);
  return D;
}
