<div align="center">

<img src="app/icon.png" alt="Inforsses logo" width="96" />

# Inforsses

**Websites and systems that grow your business.**
Landing page for Inforsses, a web studio that builds websites, landing pages, online stores and web systems.

[![CI](https://github.com/macuzulodomingos/manasses-dev/actions/workflows/ci.yml/badge.svg)](https://github.com/macuzulodomingos/manasses-dev/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

<!-- 🔗 Live site: add the link here after deploying -->

[English](#english) · [Português](#português)

</div>

---

## English

### Features

- **Two languages**: Portuguese (`/pt`) and English (`/en`), with automatic language detection and a language switcher
- **Sections**: hero, work process, services, portfolio, about and call to action
- **WhatsApp contact**: a floating button and CTAs open a chat with a pre-filled message
- **SEO ready**: per-language metadata, generated Open Graph images, `sitemap.xml` and `robots.txt`
- **Accessible**: skip link, semantic landmarks and ARIA labels
- **Animated stats and reveal-on-scroll** with lightweight custom hooks (no animation library)
- **CI**: every push and pull request runs lint, type-check and build on GitHub Actions

### Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, `class-variance-authority`, `tailwind-merge` |
| Icons | [Lucide](https://lucide.dev) |
| Hosting | Vercel |

### Project structure

```
app/
  [lang]/            # pages for each language (pt, en)
    layout.tsx       # metadata, fonts, html lang
    page.tsx         # the landing page
    opengraph-image.tsx
  icon.png           # favicon
  robots.ts, sitemap.ts
components/          # page sections (Hero, Services, Portfolio…) and ui/
hooks/               # useInView, useCountOnView
lib/
  i18n/              # language config and dictionaries (pt.ts, en.ts)
  site-config.ts     # brand name, contacts and navigation, in one place
proxy.ts             # redirects / to the visitor's language
```

### Running locally

You need Node.js 22 or newer.

```bash
git clone https://github.com/macuzulodomingos/manasses-dev.git
cd manasses-dev
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

### Editing content

- **Text**: `lib/i18n/dictionaries/pt.ts` and `en.ts`. The English file is typed against the Portuguese one, so a missing translation is a build error.
- **Contacts and brand**: `lib/site-config.ts`
- **Site URL**: set `NEXT_PUBLIC_SITE_URL`, or let Vercel provide it automatically.

---

## Português

Landing page da **Inforsses**: criamos websites, landing pages, lojas online e sistemas web que atraem clientes e aumentam as vendas.

- Site em **português e inglês**, com troca de idioma
- Contacto direto por **WhatsApp**
- Preparado para **SEO** (metadados, imagens Open Graph, sitemap)
- Feito com **Next.js 16, TypeScript e Tailwind CSS 4**

Para correr localmente: `npm install` e depois `npm run dev`.

Os textos do site estão em `lib/i18n/dictionaries/` e os contactos em `lib/site-config.ts`.

---

<div align="center">

Made by **Macuzulo Domingos** ·
[LinkedIn](https://www.linkedin.com/in/macuzulo-domingos-a3b895389/) ·
[GitHub](https://github.com/macuzulodomingos)

</div>
