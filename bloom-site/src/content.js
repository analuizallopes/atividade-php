/* =====================================================================
   BLOOM LANGUAGE SCHOOL — ARQUIVO ÚNICO DE CONTEÚDO
   ---------------------------------------------------------------------
   Todos os textos, valores, nomes, fotos e links do site ficam aqui.
   Itens marcados com  // ✏️ TROCAR  são EXEMPLOS (placeholders) e
   precisam ser substituídos pelas informações reais da escola.

   FOTOS: coloque os arquivos em /public/img/ e informe o caminho,
   ex.: photo: 'img/professores/ana.jpg'. Quando `photo` estiver vazio
   (''), o site mostra automaticamente um placeholder ilustrado.
   ===================================================================== */

export const site = {
  name: 'Bloom Language School',
  shortName: 'Bloom',
  city: 'Goiatuba',
  state: 'GO',
  slogan: 'Inglês e espanhol que florescem com você.',
}

/* ---------- WhatsApp ---------------------------------------------------
   `link`  : link curto oficial (wa.me/message/...). Esse tipo de link NÃO
             aceita mensagem pronta; por isso, quando `phone` estiver vazio,
             o site copia a mensagem para a área de transferência e avisa
             o visitante para colar no WhatsApp.
   `phone` : (recomendado) número com DDI+DDD, só dígitos, ex. '5564999999999'.
             Preenchendo, todas as mensagens já chegam escritas no WhatsApp. */
export const whatsapp = {
  link: 'https://wa.me/message/XBC3FMQ26SF4L1',
  phone: '5564993381804', // número com país (55) e DDD: faz as mensagens chegarem já escritas
  defaultMessage: 'Olá, Bloom! Vim pelo site e quero agendar minha aula experimental gratuita. 🌸',
}

/* ---------- PÁGINAS DO SITE ----------
   O site é dividido em páginas leves. `nav` é o menu; `explore` são os cartões
   da página inicial que levam para as outras páginas. */
export const nav = [
  { label: 'Início', href: 'index.html' },
  { label: 'A Escola', href: 'escola.html' },
  { label: 'Cursos', href: 'cursos.html' },
  { label: 'Valores', href: 'planos.html' },
  { label: 'Teste de nível', href: 'teste.html' },
  { label: 'Contato', href: 'contato.html' },
]

export const pages = {
  escola: { title: 'A Escola', subtitle: 'Conheça nossa história, os diretores e os professores da Bloom.' },
  cursos: { title: 'Cursos', subtitle: 'Inglês e espanhol para todas as idades: cursos, níveis e formatos de aula.' },
  planos: { title: 'Valores e pagamento', subtitle: 'Formas de pagamento, descontos e respostas para as dúvidas mais comuns.' },
  teste: { title: 'Teste de nível', subtitle: 'Descubra seu nível de inglês em 2 minutos e aprenda uma expressão nova por dia.' },
  contato: { title: 'Contato', subtitle: 'Venha nos visitar em Goiatuba ou fale com a gente pelo WhatsApp.' },
}

export const explore = {
  eyebrow: 'Explore a Bloom',
  title: 'Tudo o que você precisa saber',
  items: [
    { href: 'escola.html', emoji: '🏫', title: 'A Escola', text: 'Nossa história, os diretores e o jeito Bloom de ensinar.' },
    { href: 'cursos.html', emoji: '📚', title: 'Cursos e níveis', text: 'Kids, teens, adultos, conversação, viagens e mais.' },
    { href: 'teste.html', emoji: '🎯', title: 'Teste de nível', text: 'Descubra seu nível de inglês em 2 minutos.' },
    { href: 'planos.html', emoji: '💳', title: 'Valores e pagamento', text: 'Formas de pagamento, descontos e dúvidas frequentes.' },
    { href: 'escola.html#professores', emoji: '👩‍🏫', title: 'Professores', text: 'Conheça quem vai te acompanhar nessa jornada.' },
    { href: 'contato.html', emoji: '📍', title: 'Contato', text: 'Endereço, horários e WhatsApp. Venha nos visitar!' },
  ],
}


/* ---------- 2. HERO ---------- */
export const hero = {
  badge: 'Matrículas 2027 abertas · Nova sede própria',
  titleBefore: 'Torne seu inglês',
  titleHighlight: 'fluente',
  titleAfter: 'na Bloom',
  subtitle: 'Aulas presenciais em Goiatuba e on-line para todo o Brasil.',
  primaryCta: 'Agendar aula experimental grátis',
  secondaryCta: 'Conhecer os cursos',
  floatingWords: ['Hello', 'Hola', 'Welcome', 'Bienvenido', 'Thank you', '¡Gracias!', 'Let’s go!', 'Amigo', 'Bloom', '¿Qué tal?'],
  trust: ['Crianças, teens e adultos', 'Inglês e espanhol', 'Presencial e on-line'],
}

/* ---------- 3. EXPERIÊNCIA 3D ---------- */
export const experience = {
  eyebrow: 'Tour virtual',
  steps: [
    { key: 'fachada', title: 'Bem-vindo à Bloom', text: 'Role a página e entre com a gente na escola.' },
    { key: 'porta', title: 'Aqui o inglês ganha vida', text: 'Um espaço pensado para você se sentir em casa desde o primeiro “hello”.' },
    { key: 'recepcao', title: 'Aulas para todas as idades', text: 'Kids, teens e adultos, cada um com uma metodologia própria.' },
    { key: 'sala', title: 'Sua aula experimental é por nossa conta', text: 'Venha conhecer a sala, os professores e o jeito Bloom de aprender.', cta: 'Agendar agora' },
  ],
}

/* ---------- 4. SOBRE ---------- */
export const about = {
  eyebrow: 'Sobre a Bloom',
  title: 'Uma escola que nasceu para fazer idiomas florescerem',
  intro:
    'A Bloom nasceu em Goiatuba com uma ideia simples: aprender um idioma pode e deve ser leve, divertido e transformador. Hoje recebemos alunos de todas as idades na nossa sede e em aulas on-line para todo o Brasil.', // ✏️ TROCAR
  timeline: [
    { year: '2020', title: 'O começo', text: 'A Bloom nasce com aulas on-line e presenciais, sempre em turmas reduzidas.' },
    { year: '2022', title: 'Sala própria', text: 'A Bloom ganha sua sala, um espaço só para as aulas e para os alunos.' },
    { year: '2025', title: 'Chega o espanhol', text: 'Ampliamos os cursos com espanhol para todas as idades.' },
    { year: 'Hoje', title: 'Escola própria', text: 'A Bloom deixa de alugar sala e constrói a sua própria escola. As matrículas de 2027 já são na nova sede!', highlight: true },
  ],
  // Destaque da nova sede (aparece na página inicial e na página A Escola)
  newCampus: {
    enabled: true,
    eyebrow: 'Novidade 2027',
    title: 'Nossa nova sede própria',
    text: 'Agora a Bloom tem a sua própria escola, pensada do zero para as aulas. Um espaço novo, bonito e feito para os nossos alunos. As matrículas de 2027 já serão na nova sede!',
    cta: 'Quero garantir minha vaga em 2027',
    message: 'Olá, Bloom! Vi no site a novidade da nova sede e quero garantir minha vaga para 2027. 🌸',
    photo: 'img/nova-sede/recepcao.webp',
    galleryTitle: 'Conheça o projeto da nova sede',
    // Imagens do projeto. `src` = foto grande; a miniatura usa o mesmo nome com "-p".
    gallery: [
      { src: 'img/nova-sede/fachada.webp', caption: 'Fachada' },
      { src: 'img/nova-sede/recepcao.webp', caption: 'Recepção' },
      { src: 'img/nova-sede/recepcao-2.webp', caption: 'Espaço de espera' },
      { src: 'img/nova-sede/corredor.webp', caption: 'Corredor' },
      { src: 'img/nova-sede/sala-londres.webp', caption: 'Sala temática de Londres' },
      { src: 'img/nova-sede/sala-colorida.webp', caption: 'Sala de aula' },
      { src: 'img/nova-sede/auditorio.webp', caption: 'Auditório' },
      { src: 'img/nova-sede/direcao.webp', caption: 'Sala da direção' },
    ],
  },

  mission:
    'Ajudar cada aluno a se comunicar com confiança em outro idioma, de um jeito dinâmico, humano e cheio de significado.', // ✏️ TROCAR
  differentials: [
    // ícones disponíveis: users, message, sparkles, heart, globe, award, book, target
    { icon: 'users', title: 'Turmas reduzidas', text: 'Mais atenção para cada aluno e muito mais tempo de fala.' }, // ✏️ TROCAR
    { icon: 'message', title: 'Foco em conversação', text: 'Desde a primeira aula você coloca o idioma em prática.' },
    { icon: 'sparkles', title: 'Aulas dinâmicas', text: 'Jogos, músicas, projetos e tecnologia em sala de aula.' },
    { icon: 'heart', title: 'Acolhimento', text: 'Um ambiente seguro para errar, aprender e evoluir.' },
  ],
  partnersTitle: 'Certificações e parcerias',
  partners: [
    // ✏️ TROCAR — use `logo: 'img/parceiros/x.png'` se tiver a imagem
    { name: 'Cambridge', logo: '' },
    { name: 'Escolas parceiras', logo: '' },
  ],
}

/* ---------- 5. DIRETORES ---------- */
export const directors = {
  eyebrow: 'Nossos diretores',
  names: ['Amanda', 'Lucas'],
  photo: '', // ✏️ TROCAR — foto do casal, ex.: 'img/diretores.jpg'
  title: 'Um casal, um sonho e muitas histórias para contar',
  paragraphs: [
    // ✏️ TROCAR — história real do casal
    'Nos conhecemos através dos idiomas. Foram as viagens, os livros e as conversas em outras línguas que nos mostraram como aprender inglês e espanhol abre portas e muda vidas.',
    'Criamos a Bloom para que nossos alunos vivessem essa mesma transformação, aqui em Goiatuba, com aulas que dão vontade de voltar na semana seguinte.',
    'Nosso propósito é ver cada aluno florescer: a criança que canta a primeira música em inglês, o adolescente que conquista o intercâmbio, o adulto que finalmente se sente seguro para falar.',
  ],
  quote: 'Aprender um idioma é ganhar um novo jeito de ver o mundo, e a gente quer ver você florescer.', // ✏️ TROCAR
}

/* ---------- 6. NÚMEROS ---------- */
export const stats = [
  // ✏️ TROCAR — valores reais
  { value: 500, suffix: '+', label: 'alunos atendidos' },
  { value: 7, suffix: '', label: 'anos de história' },
  { value: 40, suffix: '+', label: 'turmas formadas' },
  { value: 98, suffix: '%', label: 'de satisfação' },
]

/* ---------- 7. CURSOS ---------- */
// `whatsappMessage` é gerado automaticamente a partir do nome do curso.
const baseCourses = (lang) => [
  { id: 'kids', icon: '🧸', name: 'Kids', age: 'A partir de 3 anos', duration: '1 ano', format: 'Presencial e on-line', text: `${lang} brincando: músicas, histórias e jogos.` },
  { id: 'teens', icon: '🎧', name: 'Teens', age: '11 a 16 anos', duration: '6 meses', format: 'Presencial e on-line', text: 'Séries, games e projetos que falam a língua deles.' },
  { id: 'adultos', icon: '☕', name: 'Adultos', age: '17+ anos', duration: '1 ano', format: 'Presencial e on-line', text: 'Do zero à fluência, no seu ritmo e com foco no dia a dia.' },
  { id: 'conversacao', icon: '💬', name: 'Conversação', age: 'A partir de 15 anos', duration: '1 ano', format: 'Presencial e on-line', text: 'Destrave a fala com temas reais e muita prática.' },
  { id: 'viagens', icon: '✈️', name: 'Viagens', age: 'A partir de 15 anos', duration: '6 meses', format: 'Presencial e on-line', text: `Para quem tem viagem marcada: ${lang} prático para aeroporto, hotel, restaurante e passeios.` },
]
export const courses = {
  eyebrow: 'Idiomas e cursos',
  title: 'Escolha o seu caminho',
  subtitle: 'Cursos para cada fase da vida, com turmas presenciais em Goiatuba e on-line ao vivo.',
  cta: 'Quero saber mais',
  languages: [
    {
      id: 'ingles',
      label: 'Inglês',
      flag: '🇺🇸',
      items: [
        ...baseCourses('Inglês'),
        // ✏️ CONFIRMAR — remova se não houver
        { id: 'provas', icon: '🎓', name: 'Preparatório para provas', age: 'A partir de 15 anos', duration: '1 ano', format: 'Presencial e on-line', text: 'Cambridge e ENEM com simulados e estratégias.' },
        { id: 'negocios', icon: '💼', name: 'Inglês para negócios / In company', age: 'Profissionais', duration: 'Sob medida', format: 'Na empresa, presencial ou on-line', text: 'Reuniões, e-mails, apresentações e negociações.' },
      ],
    },
    {
      id: 'espanhol',
      label: 'Espanhol',
      flag: '🇪🇸',
      items: [
        ...baseCourses('Espanhol'),
        { id: 'provas', icon: '🎓', name: 'Preparatório DELE e ENEM', age: 'A partir de 15 anos', duration: '1 ano', format: 'Presencial e on-line', text: 'Simulados, gramática e estratégias de prova.' }, // ✏️ CONFIRMAR
      ],
    },
  ],
}

/* ---------- 8. NÍVEIS ---------- */
export const levels = {
  eyebrow: 'Níveis e certificado',
  title: 'Sua trilha até a fluência',
  steps: [
    { name: 'Iniciante', time: '6 meses', text: 'Primeiras palavras, apresentações e rotina.' },
    { name: 'Básico', time: '6 meses', text: 'Conversas simples, passado e futuro.' },
    { name: 'Intermediário', time: '6 meses', text: 'Opiniões, histórias e situações de viagem.' },
    { name: 'Avançado', time: '6 meses', text: 'Debates, textos complexos e vocabulário amplo.' },
    { name: 'Fluente', time: '6 meses', text: 'Comunicação natural em qualquer contexto.' },
  ],
  certificate: 'Certificado ao final de cada nível', // ✏️ CONFIRMAR
}

/* ---------- 9. FORMATOS ---------- */
export const formats = {
  eyebrow: 'Formatos de aula',
  title: 'Do seu jeito, no seu tempo',
  items: [
    // ✏️ TROCAR — números reais
    { icon: '🏫', name: 'Presencial em grupo', students: 'até 8 alunos', duration: '60 min', perWeek: '2x por semana', schedule: 'Seg. a sex., 8h às 12h e 13h às 19h', highlight: false },
    { icon: '💻', name: 'On-line ao vivo', students: 'até 6 alunos', duration: '60 min', perWeek: '2x por semana', schedule: 'Seg. a sex., 8h às 12h e 13h às 19h', highlight: true },
    { icon: '👑', name: 'Aula particular (VIP)', students: '1 aluno', duration: '60 min', perWeek: '1 a 3x por semana', schedule: 'Horário flexível, você escolhe', highlight: false },
  ],
}

/* ---------- 10. METODOLOGIA ---------- */
export const methodology = {
  eyebrow: 'Metodologia',
  title: 'Como é uma aula na Bloom',
  steps: [
    { icon: 'flame', name: 'Aquecimento', text: 'Um bate-papo leve para entrar no clima do idioma.' },
    { icon: 'message', name: 'Conversação', text: 'Prática oral guiada com temas do cotidiano.' },
    { icon: 'pencil', name: 'Atividade', text: 'Leitura, escrita e gramática aplicadas.' },
    { icon: 'music', name: 'Jogo ou música', text: 'Aprender brincando fixa o conteúdo.' },
    { icon: 'refresh', name: 'Revisão', text: 'Fechamos a aula consolidando o que foi aprendido.' },
  ],
  blocks: [
    { title: 'Material didático', text: 'Material moderno, com livro e plataforma digital. Consulte se está incluso no seu plano.' }, // ✏️ TROCAR (incluso/à parte)
    { title: 'Acompanhamento do aluno', text: 'Avaliações periódicas, relatórios de desempenho e reuniões com os pais.' },
    { title: 'Atividades', text: 'Jogos, músicas, projetos e eventos temáticos ao longo do ano.' },
  ],
}

/* ---------- 11. 5 MOTIVOS ---------- */
export const reasons = {
  eyebrow: 'Por que a Bloom?',
  title: '5 motivos para estudar na Bloom',
  items: [
    { title: 'Aprender de forma dinâmica', text: 'Aulas vivas, que fogem do “decoreba”.' },
    { title: 'Colocar o inglês em prática', text: 'Você fala desde a primeira aula.' },
    { title: 'Construir confiança', text: 'Errar faz parte, e aqui ninguém tem medo de tentar.' },
    { title: 'Aprender em cada etapa', text: 'Metodologia própria para cada idade e nível.' },
    { title: 'Fazer parte da Bloom', text: 'Uma comunidade com eventos, amigos e muita troca.' },
  ],
}

/* ---------- 12. PROFESSORES ---------- */
export const teachers = {
  eyebrow: 'Nossas professoras',
  title: 'Gente apaixonada por ensinar',
  hint: 'Passe o mouse (ou toque) para conhecer cada professora',
  items: [
    // Opcional: education (formação), abroad (experiência no exterior) e fun (curiosidade) aparecem no verso do cartão.
    { name: 'Mariana Martins', language: 'Inglês', photo: 'img/professores/professora-1.webp', education: '', abroad: '', fun: '' },
    { name: 'Amanda Martins', language: 'Inglês e Espanhol', photo: 'img/professores/professora-2.webp', education: '', abroad: '', fun: '' },
    { name: 'Laysa Fernandes', language: 'Inglês', photo: 'img/professores/professora-3.webp', education: '', abroad: '', fun: '' },
    { name: 'Layane Rodrigues', language: 'Inglês', photo: 'img/professores/professora-4.webp', education: '', abroad: '', fun: '' },
  ],
}

/* ---------- 13. ATENDIMENTO INCLUSIVO ---------- */
export const inclusive = {
  enabled: true, // ✏️ CONFIRMAR — mude para false para esconder a seção
  eyebrow: 'Atendimento inclusivo',
  title: 'Aqui, cada aluno aprende do seu jeito',
  text: 'Recebemos com carinho alunos com TDAH, autismo (TEA), dislexia e outras neurodivergências. Adaptamos ritmo, materiais e atividades, e mantemos contato próximo com a família e, quando necessário, com os profissionais que acompanham o aluno.',
  points: ['Planos de aula adaptados', 'Turmas reduzidas ou aulas individuais', 'Recursos visuais e multissensoriais', 'Comunicação constante com a família'],
}

/* ---------- 14. AULA EXPERIMENTAL ---------- */
export const trial = {
  eyebrow: 'Aula experimental gratuita',
  title: 'Experimente a Bloom sem pagar nada',
  steps: [
    { title: 'Chame no WhatsApp', text: 'Conte pra gente quem vai estudar e qual idioma.' },
    { title: 'Faça o teste de nível', text: 'Rapidinho, para montarmos a aula certa pra você.', link: { href: 'teste.html', label: 'Fazer o teste agora' } },
    { title: 'Venha para sua aula grátis', text: 'Presencial ou on-line, você escolhe.' },
  ],
  cta: 'Quero minha aula grátis',
}

/* Destaque do desconto para amigos (aparece na aula grátis e na página Valores) */
export const friendDiscount = {
  enabled: true,
  title: 'Traga um amigo e ganhem 10% cada um',
  text: 'Se 2 amigos fecham a matrícula juntos, cada um ganha 10% de desconto no pacote fechado.',
  cta: 'Quero o desconto com meu amigo',
  message: 'Olá, Bloom! Quero fechar a matrícula com um amigo e ganhar 10% de desconto cada um. 🌸',
}

/* ---------- 15. TESTE DE NÍVEL ---------- */
export const quiz = {
  eyebrow: 'Teste de nível',
  title: 'Descubra seu nível de inglês em 2 minutos',
  questions: [
    { q: 'Complete: “Hi! My name ___ Julia.”', options: ['are', 'is', 'am', 'be'], answer: 1 },
    { q: 'Qual é o plural de “child”?', options: ['childs', 'childes', 'children', 'childrens'], answer: 2 },
    { q: 'Complete: “Yesterday I ___ to the beach.”', options: ['go', 'goes', 'gone', 'went'], answer: 3 },
    { q: '“I’m looking forward ___ you.”', options: ['to see', 'to seeing', 'seeing', 'see'], answer: 1 },
    { q: '“If I ___ rich, I would travel the world.”', options: ['am', 'was being', 'were', 'will be'], answer: 2 },
    { q: 'O que significa “every other day”?', options: ['Todo dia', 'Dia sim, dia não', 'Outro dia', 'Qualquer dia'], answer: 1 },
    { q: '“She has been working here ___ 2019.”', options: ['for', 'since', 'from', 'during'], answer: 1 },
    { q: '“Had I known, I ___ have come.”', options: ['would', 'will', 'should to', 'had'], answer: 0 },
  ],
  results: [
    { min: 0, level: 'Iniciante', text: 'Você está começando a jornada, e esse é o melhor momento para criar uma base sólida!' },
    { min: 4, level: 'Intermediário', text: 'Você já se vira bem! Agora é hora de ganhar fluidez e confiança.' },
    { min: 7, level: 'Avançado', text: 'Impressionante! Vamos lapidar sua fluência rumo ao próximo nível.' },
  ],
  cta: 'Receber meu resultado no WhatsApp',
}

/* ---------- 16. PLANOS ---------- */
export const plans = {
  eyebrow: 'Valores e pagamento',
  title: 'Invista no seu futuro',
  info: [
    { title: 'Taxa de matrícula', text: 'Consulte condições (isenção em promoções).' }, // ✏️ TROCAR
    { title: 'Descontos', text: 'Irmãos, indicação de amigos e pagamento à vista.' },
    { title: 'Formas de pagamento', text: 'Pix, cartão de crédito e débito.' },
  ],
  promo: {
    enabled: true, // ✏️ CONFIRMAR
    text: 'Matrícula grátis para quem fechar até o fim da promoção!',
    endsAt: '2027-01-31T23:59:59-03:00', // ✏️ TROCAR
  },
}

/* ---------- 17. PROJETOS E EVENTOS ---------- */
export const events = {
  eyebrow: 'Projetos e eventos',
  title: 'Aprender também é celebrar',
  categories: ['Todos', 'Halloween', 'Thanksgiving', 'Formaturas', 'Outros'],
  items: [
    // ✏️ TROCAR — `photo: 'img/eventos/arquivo.jpg'`
    { title: 'Halloween Party', category: 'Halloween', emoji: '🎃', photo: '' },
    { title: 'Concurso de fantasias', category: 'Halloween', emoji: '👻', photo: '' },
    { title: 'Thanksgiving Dinner', category: 'Thanksgiving', emoji: '🦃', photo: '' },
    { title: 'Gratitude Wall', category: 'Thanksgiving', emoji: '🍂', photo: '' },
    { title: 'Formatura Kids', category: 'Formaturas', emoji: '🎓', photo: '' },
    { title: 'Formatura Teens & Adults', category: 'Formaturas', emoji: '🏅', photo: '' },
    { title: 'Día de los Muertos', category: 'Outros', emoji: '💀', photo: '' },
    { title: 'Christmas Show', category: 'Outros', emoji: '🎄', photo: '' },
    { title: 'Spelling Bee', category: 'Outros', emoji: '🐝', photo: '' },
  ],
}

/* ---------- 18. RESULTADOS ---------- */
export const results = {
  eyebrow: 'Resultados dos alunos',
  title: 'Conquistas que enchem a gente de orgulho',
  items: [
    // ✏️ TROCAR — exemplos reais
    { icon: '🏆', title: 'Aprovação no Cambridge B2', who: 'Aluno(a) Teens' },
    { icon: '✈️', title: 'Intercâmbio no Canadá', who: 'Aluno(a) Adultos' },
    { icon: '💼', title: 'Promoção no trabalho', who: 'Aluno(a) Business' },
    { icon: '📚', title: 'Nota máxima de inglês no ENEM', who: 'Aluno(a) Preparatório' },
  ],
}

/* ---------- 19. DEPOIMENTOS ---------- */
export const testimonials = {
  eyebrow: 'Depoimentos',
  title: 'Quem estuda, recomenda',
  items: [
    // Mensagens reais recebidas pelo WhatsApp (dos stories de depoimentos do Instagram)
    { name: 'Família do Arthur', role: 'Responsável', emoji: '👨‍👩‍👧', photo: '', text: 'O Arthur gosta muito da aula de inglês. É a aula preferida dele, as aulas são dinâmicas. Ele está se desenvolvendo bem, aprendendo bastante. Obrigada pela dedicação!' },
    { name: 'Família da Ana Vitória', role: 'Responsável', emoji: '👨‍👩‍👧', photo: '', text: 'Gostaria de agradecer pelo seu trabalho com a Ana Vitória. Tenho percebido que ela tem desenvolvido muito bem no inglês e já consegue se virar em várias situações. Isso mostra o quanto seu ensino tem sido importante. Muito obrigada pelo cuidado e dedicação! 🥰' },
    { name: 'Aluna Bloom', role: 'Aluna de inglês', emoji: '🎓', photo: '', text: 'Eu como aluna estou adorando, principalmente por ter muita conversação, era a parte que eu mais priorizava para realizar o curso. As aulas sempre têm alguma dinâmica diferente, atividades on-line interativas que fazem muita diferença pra mim, leitura... Estou satisfeita e aprendendo muito.' },
    { name: 'Família da Vitória e do Davi', role: 'Responsável', emoji: '👨‍👩‍👧', photo: '', text: 'A Vitória é mais de falar, sempre após a aula fala o que está aprendendo. O Davi é mais fechado, mas outro dia estávamos junto com um amigo dele e ele estava falando a respeito. Tem gostado bastante! Até esse colega dele quer fazer o curso.' },
    { name: 'Aluno(a) Bloom', role: 'Aluno(a) de inglês', emoji: '🎓', photo: '', text: 'Se pudesse, queria ter aula todos os dias! Aprender inglês é a realização de um sonho. E você é uma excelente professora. 🥰' },
    { name: 'Família da Luísa', role: 'Responsável', emoji: '👨‍👩‍👧', photo: '', text: 'A Luísa gosta muito das aulas!' },
  ],
  videos: [
    // ✏️ opcional — IDs de vídeos do YouTube, ex.: { youtubeId: 'abc123', title: 'Depoimento da Ana' }
  ],
}

/* ---------- 20. AULAS ON-LINE ---------- */
export const online = {
  eyebrow: 'Aulas on-line',
  title: 'Mora em outra cidade? A Bloom vai até você',
  text: 'Aulas ao vivo, com professor de verdade e turmas pequenas, a mesma qualidade da sala presencial, de qualquer lugar do Brasil.',
  platform: 'Google Meet', // ✏️ TROCAR
  how: ['Aulas 100% ao vivo, nada gravado', 'Material digital interativo', 'Mesmo acompanhamento e certificado', 'Horários do início da manhã à noite'],
  needs: ['Computador, tablet ou celular', 'Internet estável', 'Fone de ouvido com microfone', 'Um cantinho tranquilo'],
}

/* ---------- 21. DICAS / BLOG ---------- */
export const tips = {
  eyebrow: 'Dicas de inglês',
  title: 'Aprenda um pouquinho todo dia',
  expressions: [
    { en: 'Every other day', pt: 'Dia sim, dia não' },
    { en: 'Break a leg!', pt: 'Boa sorte! (antes de uma apresentação)' },
    { en: 'It’s a piece of cake', pt: 'É moleza' },
    { en: 'Hit the books', pt: 'Estudar pra valer' },
    { en: 'Once in a blue moon', pt: 'Muito raramente' },
    { en: 'Out of the blue', pt: 'Do nada, de repente' },
    { en: 'Call it a day', pt: 'Encerrar por hoje' },
  ],
  instagram: 'https://www.instagram.com/_englishbloom_/',
  posts: [
    // ✏️ TROCAR — `link` para o post e `photo` opcional
    { title: 'Make vs. Do: nunca mais erre', tag: 'Gramática', color: 'from-[#1B2A5C] to-[#6D4AFF]', link: '' },
    { title: '5 séries para treinar o listening', tag: 'Listening', color: 'from-[#E0394A] to-[#FF8A5B]', link: '' },
    { title: 'Falsos cognatos que enganam', tag: 'Vocabulário', color: 'from-[#6D4AFF] to-[#E0394A]', link: '' },
    { title: 'Como pedir comida em espanhol', tag: 'Español', color: 'from-[#F2A33A] to-[#E0394A]', link: '' },
    { title: 'Phrasal verbs do dia a dia', tag: 'Vocabulário', color: 'from-[#1B2A5C] to-[#2E7DD7]', link: '' },
    { title: 'Pronúncia do “TH” sem mistério', tag: 'Pronúncia', color: 'from-[#2E7DD7] to-[#6D4AFF]', link: '' },
  ],
}

/* ---------- 22. FAQ ---------- */
export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Ficou alguma dúvida?',
  items: [
    // ✏️ CONFIRMAR respostas
    { q: 'Qual a idade mínima para começar?', a: 'Recebemos crianças a partir de 3 anos na turma Kids. Não há idade máxima: nunca é tarde para aprender!' },
    { q: 'Quanto tempo dura o curso?', a: 'Cada nível (Iniciante, Básico, Intermediário, Avançado e Fluente) dura 6 meses. A duração de cada curso aparece no cartão dele, na página Cursos.' },
    { q: 'Recebo certificado?', a: 'Sim! Você recebe um certificado ao concluir cada nível.' },
    { q: 'Como funcionam as aulas on-line?', a: 'São aulas ao vivo, em turmas pequenas ou individuais, com o mesmo material, acompanhamento e certificado das aulas presenciais.' },
    { q: 'Quais as formas de pagamento?', a: 'Pix, cartão de crédito e débito. E se você fechar a matrícula junto com um amigo, cada um ganha 10% de desconto no pacote fechado.' },
    { q: 'Como agendo a aula experimental?', a: 'É só clicar em qualquer botão “Aula grátis” do site e falar com a gente pelo WhatsApp. Fazemos um teste de nível rapidinho e marcamos sua aula.' },
  ],
}

/* ---------- 23. CONTATO ---------- */
export const contact = {
  eyebrow: 'Localização e contato',
  title: 'Venha nos visitar',
  address: 'Rua Tietê, 322 – Centro, Goiatuba – GO',
  mapQuery: 'Rua Tietê, 322 - Centro, Goiatuba - GO', // endereço usado no mapa
  hours: ['Seg. a sex.: 8h às 12h e 13h às 19h'],
  phone: '(64) 99338-1804',
  whatsappDisplay: '(64) 99338-1804',
  email: 'bloomenglishschool@outlook.com',
  formTitle: 'Quer que a gente te chame?',
  courseOptions: ['Inglês Kids', 'Inglês Teens', 'Inglês Adultos', 'Conversação', 'Viagens', 'Preparatório', 'Inglês para negócios', 'Espanhol', 'Ainda não sei'],
}

/* ---------- 24. RODAPÉ ---------- */
export const footer = {
  text: 'Escola de inglês e espanhol em Goiatuba-GO, com aulas presenciais e on-line para todo o Brasil.',
  socials: [
    { network: 'instagram', label: 'Instagram @_englishbloom_', url: 'https://www.instagram.com/_englishbloom_/' },
    { network: 'tiktok', label: 'TikTok', url: '' }, // ✏️ TROCAR (vazio = escondido)
    { network: 'youtube', label: 'YouTube', url: '' }, // ✏️ TROCAR
    { network: 'facebook', label: 'Facebook', url: '' }, // ✏️ TROCAR
  ],
  studentArea: '', // ✏️ link da "Área do aluno" (vazio = escondido)
}
