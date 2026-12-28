/* JUSTA — dados do site. O admin.html guarda alterações no navegador (localStorage). */
window.SITE_DEFAULT = {
  key: "justa",
  adminPass: "admin123",
  brand: {
    name: "JUSTA", logoText: "JUSTA", logoImg: "",
    tagline: "Advocacia & Consultoria",
    whatsapp: "84 000 0000", email: "geral@justa-advogados.co.mz",
    address: "Av. Julius Nyerere, Polana", hours: "Seg–Sex · 08:00–17:30"
  },
  hero: {
    img: "__A0__", video: "", poster: "",
    kicker: "Advocacia & Consultoria",
    title: "Clareza jurídica.\nDecisões seguras.",
    sub: "", cta: "Pedir consulta", ctaLink: "#consulta"
  },
  sections: {
    intro: { kicker: "A firma", title: "Grandes o bastante para os casos complexos. Próximos o bastante para conhecer cada cliente.",
      text: "A JUSTA acompanha empresas, famílias e investidores em Moçambique com rigor técnico, linguagem clara e resposta rápida. Sem rodeios: dizemos o que a lei permite, o que custa e qual é o melhor caminho.",
      img: "__A1__" },
    areas: { kicker: "O que fazemos", title: "Áreas de prática", text: "Quatro áreas em destaque — e uma equipa completa atrás de cada uma." },
    somos: { kicker: "Quem somos", title: "Uma equipa que responde pelo nome.",
      text: "Advogados inscritos na Ordem, com experiência em tribunais, negociações e estruturação de negócios. Cada processo tem um responsável identificado e prazos acompanhados de perto.",
      img: "__A2__" },
    equipa: { kicker: "Equipa", title: "Sócios e advogados", text: "Toque num perfil para conhecer a área de atuação." },
    artigos: { kicker: "Perspetivas", title: "Artigos e notas", text: "Leitura curta sobre temas que afetam o seu negócio e a sua família." },
    pacotes: { kicker: "Consulta", title: "Comece por uma conversa", text: "Preços fechados para a primeira análise. Sem surpresas." },
    galeria: { kicker: "O escritório", title: "Onde trabalhamos", text: "" },
    consulta: { kicker: "Pedido de consulta", title: "Conte-nos o seu caso", text: "Respondemos em dias úteis, normalmente no próprio dia. Sigilo garantido.", img: "__A3__" }
  },
  stats: [
    { n: "18", label: "anos de prática" }, { n: "640+", label: "casos acompanhados" },
    { n: "8", label: "áreas de prática" }, { n: "24h", label: "tempo de resposta" }
  ],
  categories: [
    { id: "empresas", name: "Empresas" }, { id: "patrimonio", name: "Património" },
    { id: "conflitos", name: "Conflitos" }, { id: "pessoas", name: "Pessoas" }
  ],
  items: [
    { id: "a1", cat: "empresas", name: "Direito Empresarial", price: 15000, unit: "desde", img: "__A4__",
      desc: "Constituição de sociedades, governação e operações do dia a dia.",
      detail: "Acompanhamos a vida completa da sua empresa: constituição e registo, pactos sociais, assembleias, entrada de sócios e investidores, e a papelada que mantém tudo regular perante o Estado." },
    { id: "a2", cat: "empresas", name: "Contratos & Negociação", price: 9500, unit: "desde", img: "__A5__",
      desc: "Contratos claros, negociados a seu favor e prontos a assinar.",
      detail: "Redigimos e revemos contratos comerciais, de fornecimento, distribuição e prestação de serviços. Cada cláusula explicada em linguagem simples antes da assinatura." },
    { id: "a3", cat: "patrimonio", name: "Fiscal & Tributário", price: 12000, unit: "desde", img: "__A6__",
      desc: "Planeamento fiscal e defesa perante a administração tributária.",
      detail: "Organizamos a sua posição fiscal, tratamos de inspeções e reclamações e desenhamos estruturas eficientes dentro da lei, para empresas e particulares." },
    { id: "a4", cat: "conflitos", name: "Contencioso & Arbitragem", price: 25000, unit: "desde", img: "__A7__",
      desc: "Defesa firme em tribunal e em arbitragem, sem perder tempo.",
      detail: "Representamos clientes em litígios comerciais, civis e administrativos. Avaliamos primeiro a via negocial; quando é preciso litigar, entramos preparados." },
    { id: "a5", cat: "patrimonio", name: "Imobiliário & DUAT", price: 11000, unit: "desde", img: "__A8__",
      desc: "Compra, venda e regularização de imóveis e direitos de uso da terra.",
      detail: "Verificação de títulos, DUAT, contratos-promessa, escrituras e registos. Compramos e vendemos consigo, passo a passo, sem surpresas no fim." },
    { id: "a6", cat: "pessoas", name: "Direito do Trabalho", price: 8500, unit: "desde", img: "__A9__",
      desc: "Contratos, despedimentos e conflitos laborais tratados com equilíbrio.",
      detail: "Para empresas: contratos, regulamentos internos e processos disciplinares. Para trabalhadores: defesa de direitos, indemnizações e acordos justos." },
    { id: "a7", cat: "pessoas", name: "Família & Sucessões", price: 9000, unit: "desde", img: "__A10__",
      desc: "Casamento, divórcio, guarda e heranças com discrição absoluta.",
      detail: "Tratamos dos assuntos mais delicados com respeito e sigilo: regime de bens, divórcios, regulação do poder parental, inventários e testamentos." },
    { id: "a8", cat: "empresas", name: "Propriedade Intelectual", price: 7500, unit: "desde", img: "__A11__",
      desc: "Registo de marcas e defesa do nome do seu negócio.",
      detail: "Pesquisa, registo e renovação de marcas, proteção de logótipos e nomes comerciais, e atuação contra cópias e uso indevido da sua identidade." }
  ],
  people: [
    { id: "p1", name: "Tomás Mário Nhaca", role: "Sócio · Empresarial", img: "__A12__", desc: "18 anos a estruturar empresas e investimentos. Lidera a área empresarial e de contratos." },
    { id: "p2", name: "Lúcia Fernando Cossa", role: "Sócia · Contencioso", img: "__A13__", desc: "Defesa em tribunal e arbitragem comercial. Conhecida pela preparação meticulosa de cada audiência." },
    { id: "p3", name: "Edson Carlos Mucavele", role: "Sócio · Fiscal", img: "__A14__", desc: "Fiscalidade de empresas e particulares, inspeções e planeamento tributário." },
    { id: "p4", name: "Nádia José Tembe", role: "Associada Sénior · Imobiliário", img: "__A15__", desc: "DUAT, escrituras e regularização de imóveis em todo o país." },
    { id: "p5", name: "Rui Alberto Sitoe", role: "Associado Sénior · Trabalho", img: "__A16__", desc: "Relações laborais, processos disciplinares e negociação coletiva." },
    { id: "p6", name: "Mário Domingos Langa", role: "Associado · Contratos", img: "__A17__", desc: "Contratos comerciais e negociação com fornecedores e parceiros." },
    { id: "p7", name: "Esperança Ana Mário", role: "Associada · Família", img: "__A18__", desc: "Família e sucessões, com acompanhamento próximo e discreto." },
    { id: "p8", name: "Célia Marta Nhantumbo", role: "Associada · Marcas", img: "__A19__", desc: "Registo e defesa de marcas e identidade de negócios." }
  ],
  articles: [
    { id: "r1", name: "Abrir empresa: os 5 passos que evitam multas", role: "Empresarial · 4 min", img: "__A20__",
      desc: "Registo, licenciamento, NUIT, segurança social e conta bancária — pela ordem certa, sem voltar atrás.",
      detail: "A maioria das multas de empresas novas nasce de passos fora de ordem: começar a faturar antes do licenciamento, ou contratar antes da inscrição na segurança social. Neste artigo explicamos a sequência completa, os prazos reais de cada entidade e os documentos que deve preparar antes de sair de casa." },
    { id: "r2", name: "DUAT: o que verificar antes de comprar terreno", role: "Imobiliário · 5 min", img: "__A21__",
      desc: "Título, benfeitorias, limites e vizinhos: a lista de verificação que usamos em cada compra.",
      detail: "Comprar terreno sem verificar o DUAT é o erro mais caro que vemos. Antes de pagar qualquer sinal, confirme a titularidade, a área e os limites, a existência de benfeitorias de terceiros e o histórico de conflitos na zona. Explicamos como fazer cada verificação e onde." },
    { id: "r3", name: "Contratos de trabalho: cláusulas que protegem os dois lados", role: "Trabalho · 4 min", img: "__A22__",
      desc: "Período experimental, confidencialidade e não concorrência, sem abusos nem riscos.",
      detail: "Um bom contrato de trabalho protege a empresa e o trabalhador. Mostramos as cláusulas essenciais, os limites legais de cada uma e os erros de redação que mais geram conflitos e indemnizações inesperadas." },
    { id: "r4", name: "Registar a marca antes de abrir a loja", role: "Marcas · 3 min", img: "__A23__",
      desc: "O nome que constrói hoje pode ser registado por outra pessoa amanhã.",
      detail: "Sem registo, a sua marca está desprotegida: outra empresa pode registá-la e obrigá-lo a mudar de nome. Explicamos como funciona a pesquisa prévia, o pedido de registo e os prazos até ter o certificado na mão." }
  ],
  packs: [
    { id: "k1", name: "Consulta Essencial", price: 2500, unit: "sessão de 45 min", img: "",
      desc: "Para perceber onde está e quais são os próximos passos.",
      features: ["Reunião presencial ou por chamada", "Análise inicial do caso", "Resumo escrito com próximos passos"] },
    { id: "k2", name: "Consulta Empresarial", price: 7500, unit: "sessão de 90 min", img: "",
      desc: "Para sócios e gestores com decisões em cima da mesa.",
      features: ["Análise de documentos da empresa", "Mapa de riscos e oportunidades", "Plano de ação de 30 dias"] },
    { id: "k3", name: "Acompanhamento Mensal", price: 28000, unit: "por mês", img: "",
      desc: "O seu departamento jurídico, sem contratar um.",
      features: ["Consultas ilimitadas por mensagem", "Revisão de contratos do mês", "Prioridade em prazos e urgências"] }
  ],
  gallery: ["__A24__", "__A25__", "__A26__", "__A27__", "__A28__", "__A29__"],
  links: [
    { label: "Áreas de prática", href: "#areas" }, { label: "Quem somos", href: "#somos" },
    { label: "Equipa", href: "#equipa" }, { label: "Artigos", href: "#artigos" },
    { label: "Consulta", href: "#consulta" }
  ],
  texts: {
    itemsLabel: "Áreas de prática", peopleLabel: "Equipa", articlesLabel: "Artigos",
    orderLabel: "Pedido de consulta", orderBtn: "Enviar pedido",
    chatHello: "Olá, bem-vindo à JUSTA. Como podemos ajudar?",
    footerNote: "Advocacia e consultoria jurídica em Moçambique."
  }
};
