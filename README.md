# Martti Ahtola — Modern Static Website

Modern static website built with **Astro**, **Vanilla CSS**, and **Markdown Content Collections** — focused on academic publishing, personal writing, build-in-public technical logs, and multimedia channels from Finland.

## Quick Customization Checklist

1. **Domain, Email and Social Links**: Edit `src/data/site.ts` (and `site` in `astro.config.mjs`). Every page, footer, `/links`, and `/rss.xml` updates automatically.
2. **Pilot #1 (Medical Journal Article)**: Edit `src/content/writing/medical-journal-article-pilot.md` — add your article title, journal name, `doiUrl`, `linkedinUrl`, and LinkedIn pilot text.
3. **Pilot #2 (Photo De-duplication and Migration)**: Edit `src/content/projects/photo-deduplication-migration.md` — append dated status logs as milestones finish.
4. **Re-enabling Consulting Later**: An archived B2B advisory page template is saved in `docs/advisory.astro.future`. Whenever consulting becomes active again, move it into `src/pages/advisory.astro` and add it to the navigation in `src/layouts/BaseLayout.astro`.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build production static site into `./dist/` |
| `npm run preview` | Preview built static site locally |

## Adding New Content

- **New Article or Publication Note**: Add a `.md` file to `src/content/writing/`
- **New Project or Build Log**: Add a `.md` file to `src/content/projects/`

## Free Static Deployment

Push this repository to GitHub (`marttiah`), then connect it to **Cloudflare Pages** (recommended — free custom domain, SSL, and email routing) or **Vercel**:
- **Build command**: `npm run build`
- **Output directory**: `dist`
