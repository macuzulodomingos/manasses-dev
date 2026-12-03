import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";

// Imagem de pré-visualização (WhatsApp, LinkedIn, Facebook…) gerada no build, uma por língua.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.name;

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { meta, hero } = getDictionary(hasLocale(lang) ? lang : "pt");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "white",
          backgroundImage: "linear-gradient(135deg, #1d4fd7, #6b26d9)",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>
          {meta.title}
        </div>
        <div style={{ display: "flex", fontSize: 30, opacity: 0.85 }}>{hero.tagline}</div>
      </div>
    ),
    size,
  );
}
