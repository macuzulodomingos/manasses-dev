"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CheckCircle2, Code2, ShieldCheck, Sparkles, Star } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { useInView } from "@/hooks/useInView";
import { useCountOnView } from "@/hooks/useCountOnView";
import { cn } from "@/lib/utils";
import { format, type Dictionary } from "@/lib/i18n";

// Ícones na mesma ordem que dict.about.guarantees.
const guaranteeIcons = [BadgeCheck, ShieldCheck, Star];

const EASE = "ease-[cubic-bezier(0.2,0.7,0.2,1)]";

/** Classes + atraso para um elemento que "sobe" e aparece quando a secção entra no ecrã. */
const reveal = (
  visible: boolean,
  delay = 0,
  hidden = "translate-y-6 opacity-0",
): { className: string; style: CSSProperties } => ({
  className: cn("transition-all duration-700", EASE, visible ? "translate-x-0 translate-y-0 scale-100 rotate-0 opacity-100" : hidden),
  style: { transitionDelay: visible ? `${delay}ms` : "0ms" },
});

const About = ({ dict }: { dict: Dictionary }) => {
  const t = dict.about;
  const name = { name: siteConfig.name };
  const { ref, inView } = useInView<HTMLElement>(0.15);
  const { count, ref: countRef } = useCountOnView(20);

  // Atalho: cada chamada devolve { className, style } para espalhar no elemento.
  const r = (delay: number, hidden?: string) => reveal(inView, delay, hidden);

  const card1 = r(0);
  const card2 = r(150);
  const card3 = r(300);
  const photo = r(250, "translate-x-12 scale-105 opacity-0");

  return (
    <section ref={ref} id="sobre" className="section-padding pt-0">
      <div className="container-custom grid gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {/* Cartão principal: apresentação */}
        <article
          style={card1.style}
          className={cn(
            card1.className,
            "relative isolate flex overflow-hidden rounded-[28px] bg-linear-to-br from-primary via-[hsl(234_80%_58%)] to-[hsl(214_95%_70%)] p-7 text-primary-foreground md:col-span-2 xl:col-span-1 md:p-10 min-h-[420px] md:min-h-[460px]",
          )}
        >
          {/* Brilho de fundo */}
          <div
            aria-hidden="true"
            className="absolute -left-24 -bottom-24 -z-10 h-80 w-80 rounded-full bg-secondary/40 blur-3xl animate-float"
          />

          {/* Foto */}
          <div
            style={photo.style}
            className={cn(
              photo.className,
              "duration-1000 absolute inset-y-0 right-0 -z-10 hidden w-[45%] sm:block mask-[linear-gradient(to_right,transparent,black_45%)]",
            )}
          >
            <Image
              src="/images/macuzulo.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 520px, 45vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-1 flex-col sm:max-w-[58%]">
            <span
              style={r(200).style}
              className={cn(
                r(200).className,
                "inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm",
              )}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {format(t.badge, name)}
            </span>

            <h2
              style={r(300).style}
              className={cn(
                r(300).className,
                "mt-5 text-4xl lg:text-[2.75rem] font-display font-bold tracking-tight leading-[1.05]",
              )}
            >
              Macuzulo Domingos
            </h2>
            <p
              style={r(400).style}
              className={cn(r(400).className, "mt-3 text-lg md:text-xl font-semibold text-white/90")}
            >
              {format(t.role, name)}
            </p>

            <div className="mt-6 space-y-4 text-[15px] md:text-base leading-relaxed text-white/75">
              <p style={r(500).style} className={r(500).className}>
                {format(t.introBefore, name)}
                <strong className="font-semibold text-white">{t.introStrong}</strong>
                {t.introAfter}
              </p>
              <p style={r(600).style} className={r(600).className}>
                {t.teamBefore}
                <strong className="font-semibold text-white">{t.teamStrong1}</strong>
                {t.teamMiddle}
                <strong className="font-semibold text-white">{t.teamStrong2}</strong>
                {t.teamAfter}
              </p>
            </div>

            <div style={r(700).style} className={cn(r(700).className, "mt-8")}>
              <a
                href={whatsappLink(t.talkToMeMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 rounded-xl bg-white py-2 pl-5 pr-2 font-semibold text-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                {t.talkToMe}
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </article>

        {/* Cartão: passos */}
        <article
          style={card2.style}
          className={cn(
            card2.className,
            "relative overflow-hidden rounded-[28px] border border-border bg-card p-7 md:p-9 min-h-80",
          )}
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight leading-tight">
            {t.stepsTitleLine1}
            <br />
            {t.stepsTitleLine2}
          </h3>
          <ul className="relative z-10 mt-7 space-y-3">
            {t.steps.map((step, i) => {
              const item = r(450 + i * 120, "-translate-x-4 opacity-0");
              return (
                <li
                  key={step}
                  style={item.style}
                  className={cn(item.className, "flex items-center gap-3 text-base md:text-lg")}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 fill-primary text-white" aria-hidden="true" />
                  {step}
                </li>
              );
            })}
          </ul>

          {/* Quadrados decorativos no canto: crescem a partir do canto, um a um */}
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-6">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={cn(
                  "absolute bottom-0 right-0 origin-bottom-right rounded-[28px] bg-primary transition-transform duration-1000",
                  EASE,
                  inView ? "scale-100" : "scale-0",
                )}
                style={{
                  width: `${220 - i * 36}px`,
                  height: `${220 - i * 36}px`,
                  opacity: 0.04 + i * 0.03,
                  transitionDelay: inView ? `${400 + i * 100}ms` : "0ms",
                }}
              />
            ))}
          </div>
        </article>

        {/* Cartão: números */}
        <article
          style={card3.style}
          className={cn(card3.className, "flex flex-col rounded-[28px] border border-border bg-card p-7 md:p-9 min-h-80")}
        >
          <div
            style={r(550).style}
            className={cn(
              r(550, "scale-50 rotate-12 opacity-0").className,
              "flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg shadow-[0_8px_20px_rgba(37,99,235,0.3)]",
            )}
          >
            <Code2 className="h-7 w-7 text-white" aria-hidden="true" />
          </div>

          <div ref={countRef} className="mt-auto pt-10">
            <p className="text-5xl font-display font-bold tracking-tight text-primary tabular-nums">
              {count}+
            </p>
            <p className="mt-2 text-lg font-medium text-muted-foreground">{t.projectsDone}</p>

            <hr className="my-5 border-border" />

            <ul className="space-y-3">
              {t.guarantees.map((label, i) => {
                const Icon = guaranteeIcons[i % guaranteeIcons.length];
                const item = r(650 + i * 120, "translate-x-4 opacity-0");
                return (
                  <li
                    key={label}
                    style={item.style}
                    className={cn(item.className, "flex items-center gap-2.5 text-[15px] md:text-base")}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
};

export default About;
