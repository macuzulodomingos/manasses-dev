// Textos em português. Esta é a referência: o dicionário em inglês tem de ter exatamente as mesmas chaves.
// TODO: rever textos e números com as informações reais.
const pt = {
  meta: {
    title: "Websites e Sistemas que fazem o seu negócio crescer",
    description:
      "Criamos websites, landing pages, lojas online e sistemas web à medida que atraem clientes, aumentam vendas e constroem autoridade para o seu negócio.",
  },
  common: {
    skipToContent: "Saltar para o conteúdo",
    whatsappDefaultMessage: "Olá! Vim pelo site e gostaria de falar sobre um projeto.",
    talkOnWhatsApp: "Falar no WhatsApp",
    talkOnWhatsAppNewWindow: "Falar no WhatsApp (abre numa nova janela)",
    viewProjects: "Ver projetos",
  },
  nav: {
    ariaLabel: "Principal",
    links: {
      hero: "Início",
      process: "Processo",
      services: "Serviços",
      portfolio: "Portfólio",
      about: "Sobre",
    },
    contactUs: "Falar connosco",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    badge: "Agenda aberta para novos projetos",
    titleBefore: "Criamos ",
    titleHighlight: "websites e sistemas",
    titleAfter: " que fazem o seu negócio crescer.",
    lead: "Transformamos ideias em soluções digitais profissionais que atraem mais clientes, geram mais vendas e constroem autoridade para a sua marca.",
    proofPoints: ["Resposta em até 24h", "Orçamento sem compromisso", "Suporte após a entrega"],
    imageAlt: "Equipa {name}",
    tagline: "Websites & Sistemas",
  },
  process: {
    titleLine1: "Processo",
    titleLine2: "profissional",
    lead: "Metodologia clara e organizada. Você sabe exatamente o que esperar em cada etapa.",
    steps: [
      {
        title: "Descoberta",
        description:
          "Conversa inicial para entender seu negócio, objetivos e expectativas. Nada de soluções genéricas.",
      },
      {
        title: "Planejamento",
        description:
          "Definimos a estratégia, estrutura e cronograma do projeto. Você aprova antes de começar.",
      },
      {
        title: "Desenvolvimento",
        description: "Construção do projeto com atualizações regulares. Você acompanha cada etapa.",
      },
      {
        title: "Entrega",
        description:
          "Testes finais, ajustes e lançamento. Seu projeto vai ao ar pronto para resultados.",
      },
      {
        title: "Suporte",
        description:
          "Não te abandonamos após a entrega. Suporte contínuo para garantir que tudo funcione sempre.",
      },
    ],
  },
  services: {
    titleLine1: "Soluções que geram",
    titleLine2: "resultados",
    lead: "Cada projeto é desenvolvido com foco no seu objetivo: mais clientes, mais vendas, mais autoridade.",
    listLabel: "Serviços",
    forWho: "Para quem?",
    requestQuote: "Pedir orçamento",
    quoteMessage: "Olá! Vim pelo site e gostaria de pedir um orçamento para: {service}.",
    imageAlt: "Exemplo de projeto: {service}",
    placeholderLine1: "exemplo de projeto",
    placeholderLine2: "(screenshot)",
    items: [
      {
        title: "Websites Profissionais",
        description: "Sites modernos e responsivos que transmitem credibilidade e atraem clientes.",
        benefits: [
          "Design exclusivo e profissional",
          "Otimizado para SEO",
          "Carregamento ultra-rápido",
        ],
        forWho: "Empresas e profissionais que querem presença digital séria",
      },
      {
        title: "Sistemas Web Personalizados",
        description: "Aplicações sob medida que automatizam processos e aumentam produtividade.",
        benefits: [
          "Feito especificamente para seu negócio",
          "Integração com outros sistemas",
          "Escalável e seguro",
        ],
        forWho: "Negócios que precisam de soluções específicas",
      },
      {
        title: "Landing Pages de Alta Conversão",
        description: "Páginas estratégicas focadas em transformar visitantes em clientes.",
        benefits: [
          "Copywriting persuasivo",
          "Design focado em conversão",
          "Integração com analytics",
        ],
        forWho: "Lançamentos, campanhas e captação de leads",
      },
      {
        title: "E-commerce",
        description: "Lojas virtuais completas para vender seus produtos online.",
        benefits: [
          "Gestão de produtos simplificada",
          "Pagamentos seguros integrados",
          "Painel administrativo intuitivo",
        ],
        forWho: "Quem quer vender produtos ou serviços online",
      },
      {
        title: "Manutenção e Suporte",
        description: "Cuidado contínuo para seu site funcionar sempre perfeitamente.",
        benefits: ["Atualizações de segurança", "Backups regulares", "Suporte técnico dedicado"],
        forWho: "Quem já tem site e precisa de tranquilidade",
      },
      {
        title: "Design Gráfico",
        description:
          "Materiais visuais para redes sociais, flyers e banners que fortalecem a sua marca.",
        benefits: [
          "Posts otimizados para redes sociais",
          "Identidade visual consistente",
          "Ficheiros prontos para impressão ou web",
        ],
        forWho: "Empresas que querem uma presença visual profissional",
      },
    ],
  },
  portfolio: {
    titleBefore: "Projetos que ",
    titleHighlight: "entregam valor",
    lead: "Cada projeto representa um problema resolvido e um cliente satisfeito.",
    imageAlt: "Projeto {title}",
    challenge: "Desafio: ",
    solution: "Solução: ",
    technologies: "Tecnologias",
    ctaQuestion: "Tem um projeto parecido em mente?",
    ctaButton: "Falar sobre o meu projeto",
    ctaMessage: "Olá! Vi o vosso portfólio e gostaria de falar sobre um projeto.",
    projects: [
      {
        title: "E-commerce Fashion",
        category: "E-commerce",
        description:
          "Loja virtual completa para marca de moda com gestão de estoque e pagamentos integrados.",
        problem: "A cliente precisava de uma loja online profissional para expandir suas vendas.",
        solution:
          "Desenvolvemos uma plataforma completa com catálogo de produtos, carrinho, checkout e painel admin.",
      },
      {
        title: "Dashboard Analytics",
        category: "Sistema Web",
        description: "Painel de controle para gestão de métricas e KPIs empresariais em tempo real.",
        problem: "Empresa perdia tempo compilando dados de múltiplas fontes manualmente.",
        solution:
          "Criámos um dashboard centralizado com gráficos interativos e relatórios automáticos.",
      },
      {
        title: "Landing Page SaaS",
        category: "Landing Page",
        description:
          "Página de alta conversão para startup de software com taxa de conversão de 12%.",
        problem: "Startup precisava validar produto e captar leads qualificados rapidamente.",
        solution:
          "Desenhámos uma landing page persuasiva com foco total em conversão e captação.",
      },
      {
        title: "App Gestão de Tarefas",
        category: "Sistema Web",
        description: "Aplicação de produtividade para equipes com colaboração em tempo real.",
        problem: "Equipe remota sem ferramenta adequada para gerir projetos e comunicação.",
        solution: "Desenvolvemos app com boards, chat integrado e notificações em tempo real.",
      },
      {
        title: "Site Institucional Advocacia",
        category: "Website",
        description: "Site profissional para escritório de advocacia com agendamento online.",
        problem: "Escritório sem presença digital perdia clientes para concorrentes.",
        solution:
          "Criámos site elegante com informações claras e sistema de agendamento integrado.",
      },
      {
        title: "Plataforma de Cursos",
        category: "E-commerce",
        description: "Plataforma educacional com área de membros e sistema de pagamentos.",
        problem: "Criador de conteúdo precisava monetizar seus cursos de forma profissional.",
        solution:
          "Desenvolvemos plataforma completa com player de vídeo, progresso e certificados.",
      },
    ],
  },
  about: {
    badge: "A mente por trás da {name}",
    role: "Diretor Criativo da {name}",
    introBefore: "Olá, prazer! Sou o Macuzulo, diretor criativo da {name}. ",
    introStrong: "Sou eu quem vai cuidar do seu projeto",
    introAfter: ", da primeira conversa até ao lançamento.",
    teamBefore: "Junto com a minha equipa, ajudo empresas e profissionais a ",
    teamStrong1: "tirar ideias do papel",
    teamMiddle: " e a construir uma presença digital que transmite confiança e ",
    teamStrong2: "gera clientes de verdade",
    teamAfter: ".",
    talkToMe: "Fale comigo",
    talkToMeMessage: "Olá Macuzulo! Vim pelo site e gostaria de falar sobre um projeto.",
    stepsTitleLine1: "3 passos para",
    stepsTitleLine2: "o seu sucesso",
    steps: ["Planear o projeto", "Desenvolver", "Lançar"],
    projectsDone: "Projetos concluídos",
    guarantees: ["Entrega dentro do prazo", "Design de alta qualidade", "Clientes satisfeitos"],
  },
  cta: {
    badge: "Pronto para começar?",
    titleBefore: "Vamos transformar a sua ideia num ",
    titleHighlight: "projeto digital de sucesso",
    lead: "Sem compromisso, sem pressão. Apenas uma conversa para entendermos o seu negócio e mostrarmos como podemos ajudá-lo a crescer.",
    sendEmail: "Enviar email",
    responseTime: "Resposta garantida em até 24 horas",
  },
  footer: {
    tagline:
      "Nosso compromisso é criar soluções digitais profissionais para negócios que querem crescer.",
    navAriaLabel: "Rodapé",
    navigation: "Navegação",
    contact: "Contacto",
    rights: "Todos os direitos reservados.",
  },
};

export type Dictionary = typeof pt;
export default pt;
