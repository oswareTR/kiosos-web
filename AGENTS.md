# kiosos-web — agent context

Marketing site only (**kiosos.com**). Kiosos is an **AI research** company practicing **frontier deployed engineering**; product direction **ÇırakAI** (spatial workshop memory). Deeper product specs may live in **kiosos-vault** or private repos.

## Stack

- **Astro 7** on **Vite**, **TypeScript** strict
- Static build → **GitHub Pages** via `.github/workflows/deploy-pages.yml`
- Do not add Next.js, API routes, or engine dependencies here unless site scope changes

## i18n (EN + TR)

- **Default English:** `/about` — **Turkish:** `/tr/about`
- Copy: nav/site strings in `src/i18n/messages.ts`; page bodies in `src/i18n/pageCopy.ts`; nav: `src/i18n/nav.ts`
- New route: add `RouteId` + paths in `messages.ts`, EN page under `src/pages/`, TR mirror under `src/pages/tr/`
- **Engine-related site copy:** write English first, then Turkish in `messages.ts`

## Site routes (logical)

| Route | Path |
| --- | --- |
| home | `/`, `/tr/` |
| about | `/about`, `/tr/about` |
| mission | `/mission`, `/tr/mission` |
| benchmark | `/benchmark`, `/tr/benchmark` |
| cirakai | `/cirakai`, `/tr/cirakai` |
| contact | `/contact`, `/tr/contact` |

## SEO

- Pages use `BaseLayout` with `route` for `hreflang` alternates
- Site URL helpers: `src/lib/site.ts`
- Run `npm run build` to verify sitemap generation

## Docs

- [docs/001-stack-and-local-dev.md](docs/001-stack-and-local-dev.md)
- [Astro docs](https://docs.astro.build)

## Development

```bash
npm run dev
```

Use background dev if your environment supports it: `astro dev --background` (see Astro CLI).