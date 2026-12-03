"use client";

import { Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Guarda a língua escolhida (lida pelo proxy em visitas futuras a "/"). */
function saveLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/** Alterna entre PT e EN, guarda a escolha num cookie e mantém a secção atual (#hash). */
export default function LanguageSwitcher({
  lang,
  label,
  className,
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  const router = useRouter();

  const switchTo = (event: React.MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    event.preventDefault();
    saveLocale(locale);
    if (locale !== lang) router.push(`/${locale}${window.location.hash}`);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1 text-sm",
        className,
      )}
    >
      <Globe className="mx-1 h-4 w-4 text-neutral-400" aria-hidden="true" />
      {locales.map((locale) => {
        const current = locale === lang;
        return (
          <a
            key={locale}
            href={`/${locale}`}
            hrefLang={localeMeta[locale].htmlLang}
            lang={localeMeta[locale].htmlLang}
            onClick={(e) => switchTo(e, locale)}
            aria-current={current ? "true" : undefined}
            aria-label={localeMeta[locale].label}
            className={cn(
              "rounded-lg px-2 py-1 font-semibold uppercase transition-colors",
              current ? "bg-neutral-900 text-white" : "text-neutral-500 hover:text-neutral-900",
            )}
          >
            {locale}
          </a>
        );
      })}
    </div>
  );
}
