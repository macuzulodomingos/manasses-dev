import { MessageCircle, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { mailtoLink, whatsappLink } from "@/lib/site-config";
import type { Dictionary } from "@/lib/i18n";

const CTA = ({ dict }: { dict: Dictionary }) => {
  const t = dict.cta;

  return (
    <section id="contacto" className="section-padding relative pt-0 overflow-hidden">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 gradient-bg opacity-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background"
      />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            <span className="text-sm text-primary font-medium">{t.badge}</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-balance">
            {t.titleBefore}
            <span className="gradient-text">{t.titleHighlight}</span>
          </h2>

          <p className="section-lead mb-10 max-w-2xl mx-auto">{t.lead}</p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Button asChild variant="whatsapp" size="lg" className="h-14 px-8 group">
              <a
                href={whatsappLink(dict.common.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                {dict.common.talkOnWhatsApp}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button asChild variant="subtle" size="lg" className="h-14 px-8">
              <a href={mailtoLink}>
                <Mail />
                {t.sendEmail}
              </a>
            </Button>
          </div>

          <p className="mt-8 text-[15px] text-muted-foreground">{t.responseTime}</p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
