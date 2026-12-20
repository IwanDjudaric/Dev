# Iwan Djudaric — Portfolio

Personal portfolio site, built with Next.js and TypeScript. Single page, bilingual (EN/NL), with a project index, about section and contact links. The design is editorial: Newsreader and Schibsted Grotesk type on a 4/8/12-column grid, using two inks (`#cccacb` paper, `#594f52` ink) and abstract geometric compositions drawn in inline SVG.

Live at [iwandjudaric.github.io/Dev](https://iwandjudaric.github.io/Dev/).

## Stack

- Next.js (App Router) + TypeScript, exported as a static site
- Plain CSS: global tokens and grid in `src/app/globals.css`, plus a CSS Module per component
- Fonts self-hosted through `next/font/google`
- Locale switching (EN/NL) with content in [`src/content/copy.ts`](src/content/copy.ts)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000/
```

Other scripts:

```bash
npm run build      # static export to out/
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

## Structure

```
src/
  app/
    layout.tsx      # <html>, fonts, metadata
    page.tsx        # the page, section by section
    globals.css     # colour tokens, grid, type roles, reveal motion
    icon.svg        # favicon
  components/       # Header, Hero, WorkIndex, About, Contact, compositions, Plate…
  content/
    copy.ts         # all site copy, per locale, plus locale-independent project facts
    links.ts        # email + social URLs, section order
```

Content (hero text, project descriptions, about, translations) lives in `src/content/copy.ts`. Edit that file, not the components, to change what the site says.

## Deployment

GitHub Actions builds the static export and publishes `out/` to GitHub Pages. The site is a project page, so `basePath` in `next.config.ts` is `/Dev`. Change it if the repo is renamed or deployed somewhere else.
