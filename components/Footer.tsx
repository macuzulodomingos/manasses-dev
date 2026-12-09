import { Github, Linkedin, Mail } from "lucide-react";
import { mailtoLink, navLinks, siteConfig, whatsappLink } from "@/lib/site-config";
import type { Dictionary } from "@/lib/i18n";
import CurrentYear from "@/components/CurrentYear";

const socialLinks = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.linkedin, label: "LinkedIn" },
  { icon: Mail, href: mailtoLink, label: "Email" },
];

const Footer = ({ dict }: { dict: Dictionary }) => {
  const t = dict.footer;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/50 pb-20 md:pb-0">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#hero" className="inline-block mb-4">
              <span className="text-xl font-display font-bold gradient-text">{siteConfig.name}</span>
            </a>
            <p className="body-text max-w-xs">{t.tagline}</p>
          </div>

          {/* Navigation */}
          <nav aria-label={t.navAriaLabel}>
            <p className="text-base font-semibold mb-4">{t.navigation}</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-[15px] text-muted-foreground hover:text-primary transition-colors"
                  >
                    {dict.nav.links[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="text-base font-semibold mb-4">{t.contact}</p>
            <ul className="space-y-2 text-[15px] text-muted-foreground">
              <li>
                <a href={mailtoLink} className="hover:text-foreground transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(dict.common.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  {siteConfig.phoneDisplay} (WhatsApp)
                </a>
              </li>
            </ul>
            <div className="flex gap-2 mt-4 -ml-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © <CurrentYear buildYear={currentYear} /> {siteConfig.name}. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
