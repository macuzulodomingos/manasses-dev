import type { Dictionary } from "@/lib/i18n";

const pad = (n: number) => String(n).padStart(2, "0");

const Process = ({ dict }: { dict: Dictionary }) => {
  const t = dict.process;

  return (
    <section id="processo" className="section-padding pt-0">
      <div className="container-custom grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        {/* Cabeçalho (fica fixo ao lado da timeline no desktop) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight leading-[1.05]">
            {t.titleLine1}
            <br />
            <span className="text-primary">{t.titleLine2}</span>
          </h2>
          <p className="mt-6 max-w-sm section-lead">{t.lead}</p>
        </div>

        {/* Timeline */}
        <ol className="relative max-w-2xl">
          {/* Linha vertical que liga os números */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-4 bottom-2 w-px -translate-x-1/2 bg-primary/70"
          />

          {t.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-4 pb-10 last:pb-0 md:gap-5">
              <span
                aria-hidden="true"
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary bg-background font-mono text-[11px] text-primary"
              >
                {pad(i + 1)}
              </span>

              <div className="pt-0.5">
                <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight">
                  <span className="sr-only">{pad(i + 1)}. </span>
                  {step.title}
                </h3>
                <p className="mt-2 body-text">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
