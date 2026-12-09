import Image from "next/image";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { format, type Dictionary } from "@/lib/i18n";

/** Cartão com moldura dupla: borda exterior clara + painel interior branco. */
function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-neutral-200/80 bg-white p-1.5",
        "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)]",
        className,
      )}
    >
      <div className="h-full rounded-[22px] border border-neutral-100 bg-linear-to-b from-white to-neutral-50/70 p-5 md:p-7">
        {children}
      </div>
    </div>
  );
}

export default function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  const waLink = whatsappLink(dict.common.whatsappDefaultMessage);

  return (
    <section id="hero" className="relative bg-background text-foreground pt-24 md:pt-31 pb-16 md:pb-24">
      <div className="container-custom grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)] lg:gap-6 lg:min-h-[min(calc(100svh-9rem),960px)]">
        {/* Cartão de texto (primeiro no mobile) */}
        <Card className="lg:order-2">
          <div className="flex h-full flex-col justify-center lg:px-4 xl:px-8">
            {/* Badge */}
            <a
              href="#contacto"
              className="inline-flex w-fit items-center gap-2.5 rounded-full border border-neutral-200 bg-white py-1.5 pl-3 pr-1.5 text-base text-neutral-700 shadow-sm transition-colors hover:border-neutral-300"
            >
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {t.badge}
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            {/* Título */}
            <h1 className="mt-6 md:mt-8 text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              {t.titleBefore}
              <span className="gradient-text">{t.titleHighlight}</span>
              {t.titleAfter}
            </h1>

            <p className="mt-6 max-w-2xl section-lead text-neutral-600">{t.lead}</p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 w-fit items-center gap-3 rounded-xl bg-neutral-900 pl-5 pr-2 font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.18)] transition-all hover:bg-neutral-800 hover:shadow-[0_8px_22px_rgba(0,0,0,0.22)]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {dict.common.talkOnWhatsApp}
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <a
                href="#portfolio"
                className="w-fit text-base font-medium text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline"
              >
                {dict.common.viewProjects}
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] md:text-base text-neutral-500">
              {t.proofPoints.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Cartão de imagem */}
        <Card className="lg:order-1">
          <div className="flex h-full flex-col">
            {/* TODO: substituir por foto real da equipa/fundador */}
            <div className="relative aspect-[1/1.03] max-h-105 w-full lg:aspect-auto lg:max-h-none lg:flex-1 lg:min-h-80 overflow-hidden rounded-[20px] bg-neutral-100">
              <Image
                src="/hero-img-1.webp"
                alt={format(t.imageAlt, { name: siteConfig.name })}
                fill
                priority
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-2xl font-display font-semibold tracking-tight">{siteConfig.name}</p>
                <p className="mt-1 text-neutral-500">{t.tagline}</p>
              </div>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.common.talkOnWhatsAppNewWindow}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition-colors hover:border-neutral-300 hover:text-neutral-900"
              >
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
