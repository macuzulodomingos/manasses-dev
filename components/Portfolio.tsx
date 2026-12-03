import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { whatsappLink } from "@/lib/site-config";
import { format, type Dictionary } from "@/lib/i18n";

// TODO: substituir por projetos reais (imagem própria + link para o site ao vivo).

// Dados que não mudam com a língua, na mesma ordem que dict.portfolio.projects.
const projectAssets = [
  {
    stack: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    stack: ["React", "Node.js", "MongoDB", "Chart.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    stack: ["React", "Mysql", "TypeScript", "Tailwind"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
  },
  {
    stack: ["Next.js", "Tailwind", "Cal.com"],
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
  },
  {
    stack: ["Next.js", "Mysql", "Stripe", "Tailwind"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
  },
];

const Portfolio = ({ dict }: { dict: Dictionary }) => {
  const t = dict.portfolio;
  const projects = t.projects.map((text, i) => ({ ...text, ...projectAssets[i] }));

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 md:mb-6">
            {t.titleBefore}
            <span className="gradient-text">{t.titleHighlight}</span>
          </h2>
          <p className="section-lead">{t.lead}</p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group gradient-border overflow-hidden flex flex-col hover:glow-sm hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden rounded-t-[inherit]">
                <Image
                  src={project.image}
                  alt={format(t.imageAlt, { title: project.title })}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-primary text-sm font-medium border border-primary/30">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 md:p-7 flex flex-col flex-1">
                <h3 className="text-xl font-display font-semibold mb-2">{project.title}</h3>
                <p className="body-text mb-5">{project.description}</p>

                <dl className="space-y-2 text-[15px] leading-relaxed mb-6">
                  <div>
                    <dt className="inline text-primary font-medium">{t.challenge}</dt>
                    <dd className="inline text-muted-foreground">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="inline text-primary font-medium">{t.solution}</dt>
                    <dd className="inline text-muted-foreground">{project.solution}</dd>
                  </div>
                </dl>

                {/* Stack */}
                <ul
                  className="mt-auto pt-4 border-t border-border flex flex-wrap gap-2"
                  aria-label={t.technologies}
                >
                  {project.stack.map((tech) => (
                    <li key={tech} className="px-2 py-1 rounded-md bg-muted/70 text-sm font-medium">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-muted-foreground mb-4">{t.ctaQuestion}</p>
          <Button asChild variant="whatsapp" size="lg">
            <a href={whatsappLink(t.ctaMessage)} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              {t.ctaButton}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
