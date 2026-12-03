export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Cookie que guarda a língua escolhida manualmente pelo visitante. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Valores usados em <html lang> e no Open Graph. */
export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; label: string }> = {
  pt: { htmlLang: "pt-AO", ogLocale: "pt_AO", label: "Português" },
  en: { htmlLang: "en", ogLocale: "en_US", label: "English" },
};

/**
 * Escolhe a melhor língua a partir do cabeçalho Accept-Language
 * (ex.: "en-GB,en;q=0.9,pt;q=0.8"). Devolve null se nenhuma for suportada.
 */
export function matchLocale(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;

  const ranked = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      const quality = q ? Number.parseFloat(q.trim().slice(2)) : 1;
      return { tag: tag.toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality, index };
    })
    .filter((l) => l.tag && l.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return null;
}
