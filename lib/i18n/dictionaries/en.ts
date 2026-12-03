import type { Dictionary } from "./pt";

// English copy. Typed against the Portuguese dictionary so no key can be missing.
const en: Dictionary = {
  meta: {
    title: "Websites and Systems that grow your business",
    description:
      "We build custom websites, landing pages, online stores and web systems that attract customers, increase sales and build authority for your business.",
  },
  common: {
    skipToContent: "Skip to content",
    whatsappDefaultMessage: "Hi! I found you through your website and would like to talk about a project.",
    talkOnWhatsApp: "Chat on WhatsApp",
    talkOnWhatsAppNewWindow: "Chat on WhatsApp (opens in a new window)",
    viewProjects: "View projects",
  },
  nav: {
    ariaLabel: "Main",
    links: {
      hero: "Home",
      process: "Process",
      services: "Services",
      portfolio: "Portfolio",
      about: "About",
    },
    contactUs: "Contact us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    badge: "Now booking new projects",
    titleBefore: "We build ",
    titleHighlight: "websites and systems",
    titleAfter: " that grow your business.",
    lead: "We turn ideas into professional digital solutions that attract more customers, drive more sales and build authority for your brand.",
    proofPoints: ["Reply within 24h", "Free, no-obligation quote", "Support after launch"],
    imageAlt: "The {name} team",
    tagline: "Websites & Systems",
  },
  process: {
    titleLine1: "A professional",
    titleLine2: "process",
    lead: "A clear, organised method. You know exactly what to expect at every stage.",
    steps: [
      {
        title: "Discovery",
        description:
          "An initial conversation to understand your business, goals and expectations. No generic solutions.",
      },
      {
        title: "Planning",
        description:
          "We define the project's strategy, structure and timeline. You approve it before we start.",
      },
      {
        title: "Development",
        description: "We build the project with regular updates. You follow every step.",
      },
      {
        title: "Delivery",
        description:
          "Final testing, adjustments and launch. Your project goes live ready to deliver results.",
      },
      {
        title: "Support",
        description:
          "We don't leave you after delivery. Ongoing support to make sure everything keeps working.",
      },
    ],
  },
  services: {
    titleLine1: "Solutions that deliver",
    titleLine2: "results",
    lead: "Every project is built around your goal: more customers, more sales, more authority.",
    listLabel: "Services",
    forWho: "Who is it for?",
    requestQuote: "Request a quote",
    quoteMessage: "Hi! I found you through your website and would like a quote for: {service}.",
    imageAlt: "Example project: {service}",
    placeholderLine1: "example project",
    placeholderLine2: "(screenshot)",
    items: [
      {
        title: "Professional Websites",
        description: "Modern, responsive websites that convey credibility and attract customers.",
        benefits: ["Unique, professional design", "SEO optimised", "Lightning-fast loading"],
        forWho: "Companies and professionals who want a serious online presence",
      },
      {
        title: "Custom Web Systems",
        description: "Tailor-made applications that automate processes and boost productivity.",
        benefits: [
          "Built specifically for your business",
          "Integration with other systems",
          "Scalable and secure",
        ],
        forWho: "Businesses that need specific solutions",
      },
      {
        title: "High-Converting Landing Pages",
        description: "Strategic pages focused on turning visitors into customers.",
        benefits: ["Persuasive copywriting", "Conversion-focused design", "Analytics integration"],
        forWho: "Launches, campaigns and lead generation",
      },
      {
        title: "E-commerce",
        description: "Complete online stores to sell your products online.",
        benefits: [
          "Simple product management",
          "Secure integrated payments",
          "Intuitive admin dashboard",
        ],
        forWho: "Anyone who wants to sell products or services online",
      },
      {
        title: "Maintenance & Support",
        description: "Ongoing care so your website always runs perfectly.",
        benefits: ["Security updates", "Regular backups", "Dedicated technical support"],
        forWho: "Those who already have a website and want peace of mind",
      },
      {
        title: "Graphic Design",
        description: "Visual materials for social media, flyers and banners that strengthen your brand.",
        benefits: [
          "Posts optimised for social media",
          "Consistent visual identity",
          "Files ready for print or web",
        ],
        forWho: "Companies that want a professional visual presence",
      },
    ],
  },
  portfolio: {
    titleBefore: "Projects that ",
    titleHighlight: "deliver value",
    lead: "Every project represents a problem solved and a satisfied client.",
    imageAlt: "{title} project",
    challenge: "Challenge: ",
    solution: "Solution: ",
    technologies: "Technologies",
    ctaQuestion: "Have a similar project in mind?",
    ctaButton: "Talk about my project",
    ctaMessage: "Hi! I saw your portfolio and would like to talk about a project.",
    projects: [
      {
        title: "Fashion E-commerce",
        category: "E-commerce",
        description:
          "A complete online store for a fashion brand with inventory management and integrated payments.",
        problem: "The client needed a professional online store to grow her sales.",
        solution:
          "We built a complete platform with a product catalogue, cart, checkout and admin dashboard.",
      },
      {
        title: "Analytics Dashboard",
        category: "Web System",
        description: "A control panel for tracking business metrics and KPIs in real time.",
        problem: "The company wasted time manually compiling data from multiple sources.",
        solution: "We created a centralised dashboard with interactive charts and automated reports.",
      },
      {
        title: "SaaS Landing Page",
        category: "Landing Page",
        description: "A high-converting page for a software startup with a 12% conversion rate.",
        problem: "The startup needed to validate its product and capture qualified leads quickly.",
        solution: "We designed a persuasive landing page fully focused on conversion and lead capture.",
      },
      {
        title: "Task Management App",
        category: "Web System",
        description: "A productivity app for teams with real-time collaboration.",
        problem: "A remote team had no suitable tool to manage projects and communication.",
        solution: "We developed an app with boards, built-in chat and real-time notifications.",
      },
      {
        title: "Law Firm Website",
        category: "Website",
        description: "A professional website for a law firm with online booking.",
        problem: "Without an online presence, the firm was losing clients to competitors.",
        solution: "We created an elegant website with clear information and an integrated booking system.",
      },
      {
        title: "Online Course Platform",
        category: "E-commerce",
        description: "An educational platform with a members' area and payment system.",
        problem: "A content creator needed to monetise their courses professionally.",
        solution:
          "We developed a complete platform with a video player, progress tracking and certificates.",
      },
    ],
  },
  about: {
    badge: "The mind behind {name}",
    role: "Creative Director at {name}",
    introBefore: "Hi, nice to meet you! I'm Macuzulo, creative director at {name}. ",
    introStrong: "I'm the one who will take care of your project",
    introAfter: ", from the first conversation all the way to launch.",
    teamBefore: "Together with my team, I help companies and professionals ",
    teamStrong1: "turn ideas into reality",
    teamMiddle: " and build an online presence that inspires trust and ",
    teamStrong2: "brings in real customers",
    teamAfter: ".",
    talkToMe: "Talk to me",
    talkToMeMessage: "Hi Macuzulo! I found you through your website and would like to talk about a project.",
    stepsTitleLine1: "3 steps to",
    stepsTitleLine2: "your success",
    steps: ["Plan the project", "Build", "Launch"],
    projectsDone: "Projects completed",
    guarantees: ["On-time delivery", "High-quality design", "Satisfied clients"],
  },
  cta: {
    badge: "Ready to get started?",
    titleBefore: "Let's turn your idea into a ",
    titleHighlight: "successful digital project",
    lead: "No commitment, no pressure. Just a conversation so we can understand your business and show you how we can help it grow.",
    sendEmail: "Send an email",
    responseTime: "Guaranteed reply within 24 hours",
  },
  footer: {
    tagline: "Our commitment is to build professional digital solutions for businesses that want to grow.",
    navAriaLabel: "Footer",
    navigation: "Navigation",
    contact: "Contact",
    rights: "All rights reserved.",
  },
};

export default en;
