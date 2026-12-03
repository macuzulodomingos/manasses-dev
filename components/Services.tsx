"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { format, type Dictionary } from "@/lib/i18n";

type ServicesText = Dictionary["services"];

type Service = ServicesText["items"][number] & {
  /** Caminho de uma imagem em /public. Sem imagem, mostra um placeholder. */
  image?: string;
};

// Imagens na mesma ordem que dict.services.items (os textos vêm do dicionário).
const serviceImages: (string | undefined)[] = [
  "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
];

/** Distância de scroll (em vh) que cada serviço ocupa enquanto a secção está fixa. */
const STEP_VH = 60;
const DESKTOP_QUERY = "(min-width: 64rem)"; // breakpoint lg do Tailwind

const pad = (n: number) => String(n).padStart(2, "0");

/** Seta em traço "desenhado à mão" que liga o título ao texto. Desenha-se quando entra no ecrã. */
function DrawnArrow() {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="hidden md:flex flex-1 self-stretch items-start justify-end px-6 lg:px-10">
      <svg
        ref={ref}
        viewBox="0 0 320 100"
        fill="none"
        className="h-20 w-full max-w-xs text-primary lg:h-24"
      >
        {/* Curva principal */}
        <path
          d="M8 92 C 30 52, 70 22, 130 12 C 190 2, 250 6, 304 18"
          pathLength={1}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray={1}
          strokeDashoffset={drawn ? 0 : 1}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.65, 0, 0.35, 1)" }}
        />
        {/* Ponta da seta */}
        <path
          d="M290 6 L305 18 L288 26"
          pathLength={1}
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={drawn ? 0 : 1}
          style={{ transition: "stroke-dashoffset 0.35s ease-out 1s" }}
        />
      </svg>
    </div>
  );
}

/** Conteúdo do cartão de um serviço (texto + botões + imagem). Usado no desktop e no mobile. */
function ServiceDetail({
  service,
  index,
  total,
  t,
  viewProjects,
  className,
  lazy = false,
}: {
  service: Service;
  index: number;
  total: number;
  t: ServicesText;
  viewProjects: string;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <div className={cn("grid h-full gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]", className)}>
      <div className="flex flex-col p-2 md:p-3">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          {pad(index + 1)} / {pad(total)}
        </p>
        <h3 className="mt-3 text-2xl md:text-3xl font-display font-bold tracking-tight">
          {service.title}
        </h3>
        <p className="mt-3 body-text">{service.description}</p>

        <ul className="mt-5 space-y-2">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2.5 text-[15px]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-xl bg-primary/5 px-4 py-3 text-[15px] leading-relaxed text-muted-foreground">
          <span className="font-semibold text-primary">{t.forWho}</span> {service.forWho}
        </p>

        <div className="mt-6 flex flex-wrap gap-3 md:mt-auto md:pt-6">
          <a
            href={whatsappLink(format(t.quoteMessage, { service: service.title }))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-[15px] font-semibold text-primary-foreground shadow-[0_6px_16px_rgba(37,99,235,0.25)] transition-colors hover:bg-primary/90"
          >
            {t.requestQuote}
          </a>
          <a
            href="#portfolio"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-white px-5 text-[15px] font-semibold text-foreground transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            {viewProjects}
          </a>
        </div>
      </div>

      {/* Imagem do projeto */}
      <div className="relative min-h-56 overflow-hidden rounded-xl border border-border bg-neutral-50">
        {service.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={service.image}
            alt={format(t.imageAlt, { service: service.title })}
            loading={lazy ? "lazy" : undefined}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(135deg,transparent_0_10px,rgb(0_0_0/0.035)_10px_20px)]">
            <span className="text-center font-mono text-xs text-muted-foreground">
              {t.placeholderLine1}
              <br />
              {t.placeholderLine2}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const Services = ({ dict }: { dict: Dictionary }) => {
  const t = dict.services;
  const services: Service[] = t.items.map((item, i) => ({ ...item, image: serviceImages[i] }));
  const total = services.length;

  const [active, setActive] = useState(0);
  // Mobile/tablet: serviço cujo cartão está aberto (null = todos fechados).
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Desktop: a secção fica "presa" no ecrã e o scroll avança de serviço em serviço.
  // Depois do último (06), o scroll volta ao normal e segue para a próxima secção.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsDesktop(mq.matches);
      const track = trackRef.current;
      if (!track || !mq.matches) return;
      const rect = track.getBoundingClientRect();
      const distance = track.offsetHeight - window.innerHeight;
      if (distance <= 0) return;
      const progress = Math.min(Math.max(-rect.top / distance, 0), 0.9999);
      setActive(Math.floor(progress * total));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
    };
  }, [total]);

  // Clicar num item:
  // - desktop: faz scroll até à posição desse serviço;
  // - mobile: abre o cartão por baixo do item (ou fecha, se já estiver aberto).
  const select = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track || !window.matchMedia(DESKTOP_QUERY).matches) {
      setOpenIndex((current) => (current === index ? null : index));

      // Se um cartão acima fechou, o botão sobe: garante que continua visível abaixo do navbar.
      window.setTimeout(() => {
        const btn = buttonRefs.current[index];
        if (!btn) return;
        const top = btn.getBoundingClientRect().top;
        if (top < 88) window.scrollBy({ top: top - 96, behavior: "smooth" });
      }, 320);
      return;
    }
    const distance = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const target = top + ((index + 0.5) / total) * distance;
    window.scrollTo({ top: target, behavior: "smooth" });
  }, [total]);

  const service = services[active];

  return (
    <section
      id="servicos"
      ref={trackRef}
      className="relative section-padding lg:py-0 lg:scroll-mt-0 lg:h-(--track-h)"
      style={
        { "--track-h": `calc(100vh + ${total * STEP_VH}vh)` } as React.CSSProperties
      }
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-20 lg:pb-6">
        <div className="container-custom">
          {/* Cabeçalho */}
          <div className="mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight leading-[1.1]">
              {t.titleLine1}
              <br />
              <span className="text-primary">{t.titleLine2}</span>
            </h2>
            <DrawnArrow />
            <p className="max-w-sm text-[15px] md:text-base leading-relaxed text-muted-foreground">
              {t.lead}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-6">
            {/* Lista de serviços */}
            <ol className="flex flex-col gap-2.5" aria-label={t.listLabel}>
              {services.map((s, i) => {
                const isActive = i === active; // desktop
                const isOpen = i === openIndex; // mobile
                const panelId = `servico-painel-${i}`;
                return (
                  <li key={s.title}>
                    <button
                      ref={(el) => {
                        buttonRefs.current[i] = el;
                      }}
                      type="button"
                      onClick={() => select(i)}
                      aria-current={isDesktop && isActive ? "true" : undefined}
                      aria-expanded={isDesktop ? undefined : isOpen}
                      aria-controls={isDesktop ? "servico-detalhe" : panelId}
                      className={cn(
                        "group flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-300",
                        // Desktop (igual ao original)
                        isActive
                          ? "lg:border-primary lg:bg-primary lg:text-primary-foreground lg:shadow-[0_8px_20px_rgba(37,99,235,0.25)]"
                          : "lg:border-border lg:bg-card lg:text-foreground lg:hover:border-neutral-300 lg:hover:bg-white",
                        // Mobile
                        isOpen
                          ? "max-lg:border-primary max-lg:bg-primary max-lg:text-primary-foreground max-lg:shadow-[0_8px_20px_rgba(37,99,235,0.25)]"
                          : "max-lg:border-border max-lg:bg-card max-lg:text-foreground max-lg:hover:border-neutral-300 max-lg:hover:bg-white",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums",
                          isActive ? "lg:text-primary-foreground/80" : "lg:text-muted-foreground",
                          isOpen ? "max-lg:text-primary-foreground/80" : "max-lg:text-muted-foreground",
                        )}
                      >
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1 text-[15px] font-semibold">{s.title}</span>
                      {/* Desktop: seta que aparece no ativo. Mobile: seta que roda ao abrir. */}
                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 transition-all duration-300",
                          isActive ? "lg:translate-x-0 lg:opacity-100" : "lg:-translate-x-2 lg:opacity-0",
                          isOpen ? "max-lg:rotate-90 max-lg:opacity-100" : "max-lg:opacity-50",
                        )}
                      />
                    </button>

                    {/* Mobile/tablet: cartão que abre por baixo do item */}
                    <div
                      id={panelId}
                      role="region"
                      aria-label={s.title}
                      inert={isDesktop || !isOpen}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
                        isOpen && !isDesktop ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="gradient-border mt-2.5 p-4 md:p-5">
                          <ServiceDetail
                            service={s}
                            index={i}
                            total={total}
                            t={t}
                            viewProjects={dict.common.viewProjects}
                            lazy
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Desktop: detalhe do serviço ativo, à direita da lista */}
            <div
              id="servico-detalhe"
              aria-live="polite"
              className="hidden lg:block gradient-border p-4 md:p-5"
            >
              <ServiceDetail
                key={active}
                service={service}
                index={active}
                total={total}
                t={t}
                viewProjects={dict.common.viewProjects}
                className="animate-service-in"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
