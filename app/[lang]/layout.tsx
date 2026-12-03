import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { getDictionary, hasLocale, localeMeta, locales } from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

// Gera /pt e /en no build; qualquer outra língua dá 404.
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const { meta } = getDictionary(lang);
  const title = `${siteConfig.name} — ${meta.title}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description: meta.description,
    // Indica aos motores de busca as versões em cada língua.
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, `/${l}`])),
        "x-default": "/",
      },
    },
    openGraph: {
      title,
      description: meta.description,
      type: "website",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
      siteName: siteConfig.name,
      url: `/${lang}`,
      // A imagem vem de ./opengraph-image.tsx (PNG 1200×630).
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <html lang={localeMeta[lang].htmlLang} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          {dict.common.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
