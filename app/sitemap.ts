import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { localeMeta, locales } from "@/lib/i18n";

// Uma entrada por língua, cada uma a apontar para as versões nas outras línguas (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeMeta[l].htmlLang, `${siteConfig.url}/${l}`]),
  );

  return locales.map((lang) => ({
    url: `${siteConfig.url}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
