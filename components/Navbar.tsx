"use client";

import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { navLinks, siteConfig, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar = ({ dict, lang }: { dict: Dictionary; lang: Locale }) => {
  const t = dict.nav;
  const waLink = whatsappLink(dict.common.whatsappDefaultMessage);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  // Secção ativa
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Menu mobile: fechar com Esc e bloquear scroll do body
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-3 md:top-7 inset-x-0 z-50 px-3 md:px-4">
      <nav
        aria-label={t.ariaLabel}
        className="relative mx-auto max-w-5xl rounded-2xl border border-neutral-200/80 bg-white/90 backdrop-blur-md shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]"
      >
        <div className="flex h-14 md:h-16 items-center justify-between pl-4 pr-2 md:pl-5">
          <a href="#hero" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg font-display text-lg font-bold text-white"
            >
              {siteConfig.name.charAt(0)}
            </span>
            <span className="text-lg md:text-xl font-display font-semibold text-neutral-900">
              {siteConfig.name}
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "true" : undefined}
                    className={cn(
                      "text-[15px] transition-colors hover:text-neutral-900",
                      active === link.href ? "text-neutral-900 font-medium" : "text-neutral-500",
                    )}
                  >
                    {t.links[link.key]}
                  </a>
                </li>
              ))}
            </ul>
            <LanguageSwitcher lang={lang} label={t.language} />
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-xl border border-neutral-200 bg-white px-5 text-[15px] font-semibold text-neutral-900 shadow-[0_2px_6px_rgba(0,0,0,0.08)] transition-all hover:border-neutral-300 hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
            >
              {t.contactUs}
            </a>
          </div>

          {/* Mobile: língua + toggle */}
          <div className="flex items-center gap-1 md:hidden">
            <LanguageSwitcher lang={lang} label={t.language} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-900"
              aria-label={isOpen ? t.closeMenu : t.openMenu}
              aria-expanded={isOpen}
              aria-controls="menu-mobile"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile */}
        {isOpen && (
          <div
            id="menu-mobile"
            className="md:hidden border-t border-neutral-100 px-2 pb-3 pt-2 animate-fade-in"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-3 text-base transition-colors hover:bg-neutral-100",
                      active === link.href ? "text-neutral-900 font-medium" : "text-neutral-500",
                    )}
                  >
                    {t.links[link.key]}
                  </a>
                </li>
              ))}
              <li className="px-1 pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 font-semibold text-white"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {dict.common.talkOnWhatsApp}
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Fundo escurecido atrás do menu mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 -z-10 bg-black/40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
};

export default Navbar;
