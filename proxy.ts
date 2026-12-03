import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, hasLocale, locales, matchLocale } from "@/lib/i18n/config";

/**
 * Redireciona pedidos sem prefixo de língua (ex.: "/") para "/pt" ou "/en".
 * Ordem de prioridade: escolha guardada no cookie → língua do navegador → português.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasPrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasPrefix) return;

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    (cookie && hasLocale(cookie) ? cookie : null) ??
    matchLocale(request.headers.get("accept-language")) ??
    defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  // A resposta depende destes cabeçalhos: evita que caches partilhadas sirvam a língua errada.
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Ignora ficheiros internos do Next (_next, endpoints de desenvolvimento __nextjs_*),
  // a pasta de imagens e qualquer ficheiro com extensão.
  matcher: ["/((?!_next|__nextjs|api|images|.*\\..*).*)"],
};
