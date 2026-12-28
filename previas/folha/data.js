/* FOLHA — dados do site. O admin.html guarda alterações no navegador (localStorage). */
window.SITE_DEFAULT = {
  key: "folha",
  adminPass: "admin123",
  brand: {
    name: "FOLHA", logoText: "FOLHA", logoImg: "",
    tagline: "Papelaria personalizada & gráfica",
    whatsapp: "84 000 0000", email: "ola@folha-papelaria.co.mz",
    address: "Av. Eduardo Mondlane, Sommerschield", hours: "Seg–Sáb · 08:30–17:30"
  },
  hero: {
    img: "__A0__", video: "", poster: "",
    kicker: "Pronto para a sua marca",
    title: "Papel bonito,\ncom o seu nome.",
    sub: "Cadernos, convites e caixas personalizados — desenhados e impressos cá.",
    cta: "Ver produtos", ctaLink: "#produtos"
  },
  sections: {
    intro: { kicker: "A FOLHA", title: "Adeus, papel sem graça.",
      text: "Personalizamos cada peça com o seu nome, logótipo ou mensagem: para a sua empresa, para o seu casamento ou só porque sim. Escolha o modelo, escreva o texto, nós tratamos do resto.",
      img: "__A1__" },
    areas: { kicker: "Comprar", title: "Produtos personalizados", text: "Toque num produto para personalizar e pedir orçamento." },
    somos: { kicker: "Personalização", title: "O seu nome, em cada folha.",
      text: "Escreva o nome ou a frase e veja como fica na capa. Depois escolha cores, papel e acabamento — a prova final vai para a sua aprovação antes de imprimir.",
      img: "__A2__" },
    equipa: { kicker: "Como funciona", title: "Três passos e está", text: "" },
    artigos: { kicker: "Atelier", title: "Impresso com calma", text: "Papel de qualidade, corte preciso e acabamento à mão, peça a peça." },
    pacotes: { kicker: "Para empresas", title: "Kits para equipas e eventos", text: "Encomendas acima de 49 peças têm preço especial e prova aprovada consigo." },
    galeria: { kicker: "Inspiração", title: "Feito recentemente", text: "" },
    consulta: { kicker: "Encomenda & orçamento", title: "Peça o seu orçamento", text: "Diga-nos o que precisa e respondemos com preço e prazo, sem compromisso.", img: "__A3__" }
  },
  stats: [
    { n: "12+", label: "categorias de produtos" }, { n: "3–5", label: "dias de produção" },
    { n: "49+", label: "peças com preço especial" }, { n: "100%", label: "prova aprovada antes" }
  ],
  categories: [
    { id: "cadernos", name: "Cadernos & Agendas" }, { id: "casamento", name: "Casamento" },
    { id: "empresa", name: "Empresa" }, { id: "festas", name: "Festas & Presentes" }
  ],
  items: [
    { id: "f1", cat: "cadernos", name: "Caderno Personalizado", price: 850, unit: "desde", img: "__A4__",
      desc: "Capa dura com o seu nome ou logótipo, papel pautado ou liso.",
      detail: "Caderno A5 de capa dura, 160 páginas de papel de 90g que não deixa a tinta passar. Personalize a capa com nome, monograma ou logótipo e escolha a cor da fita marcadora." },
    { id: "f2", cat: "cadernos", name: "Agenda Anual", price: 1250, unit: "desde", img: "__A5__",
      desc: "Um dia por página, com o seu nome gravado na capa.",
      detail: "Agenda com vista diária, calendário anual, páginas de notas e bolsinho interior. Nome ou iniciais na capa em dourado, prateado ou relevo seco." },
    { id: "f3", cat: "casamento", name: "Convites de Casamento", price: 180, unit: "por convite", img: "__A6__",
      desc: "Convite, envelope e cartão de detalhes a combinar.",
      detail: "Conjuntos completos de papelaria de casamento: convite principal, cartão de detalhes, RSVP e envelope forrado. Papéis texturados, lacre de cera e fitas de seda opcionais." },
    { id: "f4", cat: "empresa", name: "Cartões de Visita", price: 1500, unit: "100 cartões", img: "__A7__",
      desc: "Papel grosso, cantos redondos e acabamento mate ou brilho.",
      detail: "Cartões em papel de 350g com impressão frente e verso. Opções de laminação soft-touch, verniz localizado e relevo para um toque verdadeiramente premium." },
    { id: "f5", cat: "empresa", name: "Caixas & Embalagem", price: 450, unit: "por caixa", img: "__A8__",
      desc: "Caixas rígidas com a sua marca, para produtos e presentes.",
      detail: "Caixas personalizadas em vários tamanhos, com o seu logótipo impresso ou em relevo. Ideais para cosméticos, joalharia, kits de boas-vindas e presentes corporativos." },
    { id: "f6", cat: "festas", name: "Cartões de Felicitação", price: 220, unit: "desde", img: "__A9__",
      desc: "Aniversários, agradecimentos e datas especiais, com envelope.",
      detail: "Cartões ilustrados com a sua mensagem impressa ou espaço para escrever à mão. Conjuntos de 6, 12 ou 24 com envelopes coloridos a combinar." },
    { id: "f7", cat: "empresa", name: "Calendários de Parede", price: 950, unit: "desde", img: "__A10__",
      desc: "12 meses com as suas fotografias ou a imagem da sua marca.",
      detail: "Calendários A3 com espiral metálica, fotografias suas em cada mês e espaço para a marca da empresa. O presente corporativo que fica na parede o ano inteiro." },
    { id: "f8", cat: "empresa", name: "Rótulos & Autocolantes", price: 900, unit: "100 unidades", img: "__A11__",
      desc: "Para frascos, caixas e sacos — resistentes e bem cortados.",
      detail: "Rótulos em papel ou vinil resistente à água, em qualquer forma: redondos, ovais ou corte especial. Perfeitos para produtos artesanais e pequenas marcas." },
    { id: "f9", cat: "festas", name: "Sacos de Tecido", price: 650, unit: "desde", img: "__A12__",
      desc: "Tote bags em algodão com o seu desenho impresso.",
      detail: "Sacos de algodão resistente com impressão de alta qualidade. Para eventos, lojas, casamentos e presentes que as pessoas usam mesmo." },
    { id: "f10", cat: "cadernos", name: "Planner Semanal", price: 1100, unit: "desde", img: "__A13__",
      desc: "Semana à vista, metas e listas — com o seu nome na capa.",
      detail: "Planner com vista semanal, páginas de metas mensais, listas e notas. Capa personalizada e elástico de fecho na cor que escolher." },
    { id: "f11", cat: "casamento", name: "Suite Completa de Casamento", price: 14500, unit: "desde 50 conjuntos", img: "__A14__",
      desc: "Do save-the-date aos menus e marcadores de mesa.",
      detail: "Toda a papelaria do grande dia com a mesma identidade: save-the-date, convites, programa, menus, marcadores e cartões de agradecimento. Design exclusivo para o casal." },
    { id: "f12", cat: "empresa", name: "Kit de Boas-Vindas", price: 2850, unit: "por kit", img: "__A15__",
      desc: "Caderno, caneta e cartão com a marca da sua empresa.",
      detail: "Kits para novos colaboradores e clientes: caderno personalizado, caneta, cartão de boas-vindas e caixa com a sua marca. Montados e prontos a entregar." },
    { id: "f13", cat: "cadernos", name: "Diário em Couro", price: 1950, unit: "desde", img: "__A16__",
      desc: "Capa macia, papel creme e iniciais gravadas a quente.",
      detail: "Diário de capa flexível com acabamento premium, papel creme de 100g e gravação das suas iniciais. Para escrever sem pressa, todos os dias." },
    { id: "f14", cat: "festas", name: "Impressão Letterpress", price: 3200, unit: "desde 50 peças", img: "__A17__",
      desc: "Relevo verdadeiro, impresso peça a peça na prensa antiga.",
      detail: "A técnica clássica de impressão em relevo, feita à mão no nosso atelier. Convites e cartões com textura que se sente ao toque — para ocasiões que merecem." }
  ],
  people: [
    { id: "s1", name: "1 · Escolha", role: "Produto e modelo", img: "__A18__", desc: "Escolha o produto e o modelo que mais gosta. Não encontra? Desenhamos de raiz." },
    { id: "s2", name: "2 · Personalize", role: "Nome, cores e texto", img: "__A19__", desc: "Escreva o nome, a frase ou envie o logótipo. Recebe a prova para aprovar." },
    { id: "s3", name: "3 · Receba", role: "Produção em 3–5 dias", img: "__A2__", desc: "Imprimimos, acabamos à mão e entregamos. Encomendas grandes têm prazo combinado." }
  ],
  articles: [
    { id: "t1", name: "Papel que se sente", role: "O atelier", img: "__A3__",
      desc: "Trabalhamos com papéis texturados e prensas clássicas para peças com presença.",
      detail: "Cada encomenda passa pelas mãos da nossa equipa: corte, impressão, dobra e acabamento. É esse cuidado que faz a diferença entre um papel qualquer e uma peça que as pessoas guardam." },
    { id: "t2", name: "Prova antes de imprimir", role: "Sem surpresas", img: "__A20__",
      desc: "Vê exatamente como fica — e só imprimimos depois do seu sim.",
      detail: "Enviamos a prova digital de cada peça personalizada. Pode pedir ajustes de texto, cor e posição até ficar perfeito. Só depois entra em produção." }
  ],
  packs: [
    { id: "k1", name: "Kit Equipa", price: 24500, unit: "10 kits", img: "",
      desc: "Para receber colaboradores e clientes com a sua marca.",
      features: ["10 cadernos personalizados", "10 canetas com logótipo", "Cartões de boas-vindas incluídos"] },
    { id: "k2", name: "Kit Evento", price: 38900, unit: "50 conjuntos", img: "",
      desc: "Papelaria completa para o seu evento ou lançamento.",
      features: ["50 convites com envelope", "50 cartões de agradecimento", "Rótulos e sinalética a combinar"] },
    { id: "k3", name: "Kit Marca Completa", price: 65000, unit: "desde", img: "",
      desc: "Identidade impressa de ponta a ponta para o seu negócio.",
      features: ["Cartões de visita premium", "Caixas e sacos com a sua marca", "Rótulos, calendários e cadernos"] }
  ],
  gallery: ["__A18__", "__A21__", "__A22__", "__A20__", "__A23__", "__A24__"],
  links: [
    { label: "Produtos", href: "#produtos" }, { label: "Personalização", href: "#personalizar" },
    { label: "Como funciona", href: "#passos" }, { label: "Empresas", href: "#pacotes" },
    { label: "Orçamento", href: "#consulta" }
  ],
  texts: {
    itemsLabel: "Produtos", peopleLabel: "Como funciona", articlesLabel: "Atelier",
    orderLabel: "Encomenda & orçamento", orderBtn: "Pedir orçamento",
    chatHello: "Olá! Bem-vindo à FOLHA. O que quer personalizar?",
    footerNote: "Papelaria personalizada e gráfica, feita com calma."
  }
};
