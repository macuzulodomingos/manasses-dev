/**
 * URL pública do site (canonical, Open Graph, sitemap, robots).
 * Ordem: NEXT_PUBLIC_SITE_URL (definir à mão, se quiser) → domínio de produção da Vercel
 * (usa automaticamente o domínio próprio quando for adicionado ao projeto) → localhost.
 */
function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

// Fonte única de verdade para marca e contactos.
// TODO: substituir email, github e linkedin pelos valores reais.
export const siteConfig = {
  name: "Inforsses",
  url: getSiteUrl(),
  whatsapp: "244926249527", // formato wa.me: só dígitos, sem "+"
  phoneDisplay: "+244 926 249 527",
  email: "manassesdomingos@gmail.com",
  github: "https://github.com/macuzulodomingos",
  linkedin: "https://www.linkedin.com/in/macuzulo-domingos-a3b895389/",
};

/** A mensagem vem do dicionário da língua atual (ex.: dict.common.whatsappDefaultMessage). */
export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mailtoLink = `mailto:${siteConfig.email}`;

// Os nomes visíveis vêm de dict.nav.links[key].
export const navLinks = [
  { key: "hero", href: "#hero" },
  { key: "process", href: "#processo" },
  { key: "services", href: "#servicos" },
  { key: "portfolio", href: "#portfolio" },
  { key: "about", href: "#sobre" },
] as const;
