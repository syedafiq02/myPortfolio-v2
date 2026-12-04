# AFIQ.DEV — Portfolio v2.0

Personal portfolio of **Syed Muhamad Afiq Bin Syed Masohor**, built in the *Obsidian Glass* design language.

**Stack:** React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · React Router. It deploys to Cloudflare Workers as static assets.

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
npm run deploy     # build + `wrangler deploy` (needs `npx wrangler login` once)
npm run cf:dev     # build + run locally on the Workers runtime
```

---

## Where to change things

All content and links live in two files. Components only read from them.

| What | File | Key |
|---|---|---|
| Name, title, email, about text, education, experience, skills | `src/config/site.ts` | `site`, `about`, `education`, `experience`, `skillGroups` |
| **GitHub URL** | `src/config/site.ts` | `site.contact.github` |
| **LinkedIn URL** | `src/config/site.ts` | `site.contact.linkedin` |
| **WhatsApp link** | `src/config/site.ts` | `site.contact.whatsapp` (`https://wa.me/<number>`) |
| Hero status chip ("Open to opportunities") | `src/config/site.ts` | `hero.status` |
| Profile photo | `src/config/site.ts` | `site.profileImage` |
| **KAREERfit live URL** | `src/config/projects.ts` | `KAREERFIT_LIVE_URL` |
| Terpaling Trader live URL | `src/config/projects.ts` | `TERPALING_TRADER_LIVE_URL` |
| Project text, contributions, **verified tech stacks** | `src/config/projects.ts` | `featuredProjects`, `otherProjects` |

Placeholders are safe. An empty or `REPLACE_WITH…` URL shows a disabled "coming soon" control, never a broken link.

### Project link rules (enforced in code)

- **KAREERfit:** video + "Visit Live Website ↗" → https://kareerfit.com/ (new tab).
- **KRIS KOPSYA:** video only. `liveUrl: null` means no external button can ever render.
- **Terpaling Trader:** video + "Visit Live Website ↗" → https://terpalingtrader.trade/ (new tab).

---

## Adding media

Drop files into `public/assets/…` with these exact names. They are picked up automatically, and each missing file shows a labelled placeholder until then.

```
public/assets/
├─ cv/Syed-Afiq-CV.pdf                 ← "Download CV" (shows a notice until present)
├─ profile/profile.webp                ← then set site.profileImage
└─ projects/
   ├─ kareerfit/          thumbnail.webp, screenshot-01..03.webp, demo.mp4
   ├─ kris-kopsya/        thumbnail.webp, screenshot-01..04.webp, demo.mp4   (4 shots; set `fit: 'contain'` for portrait images)
   ├─ terpaling-trader/   thumbnail.webp, screenshot-01..03.webp, demo.mp4
   ├─ syed-tech-solutions/     thumbnail.webp
   ├─ hoppy-health-adventure/  thumbnail.webp
   └─ my-heritagelife-city/    thumbnail.webp
```

Recommended sizes: thumbnails and screenshots at 16:9, about 1600×900, as WebP (`screenshot-01` is shown at 16:8 on detail pages). Other-project thumbnails at about 1200×600.

**Videos:** each featured project serves `demo.mp4` (H.264 High + AAC, 1080p, `+faststart`) set via `video.src` in `src/config/projects.ts`. Cloudflare static assets are capped at 25 MiB per file, so re-encode larger masters before adding them (the current files are 2-pass encodes of the masters in `Video Demo/`, about 22 MiB each). To use YouTube or Vimeo instead, set `embedUrl` to the embed URL (e.g. `https://www.youtube.com/embed/<id>`). Videos never autoplay. A missing or broken file shows a "video unavailable" fallback.

---

## Structure

```
src/
  config/        site.ts, projects.ts      ← all content & links
  components/    Navigation, ThemeToggle, Hero, About, Experience,
                 Projects (Featured + Other), ProjectVideo, Skills, Contact, Footer, ui/
  pages/         Home, ProjectDetails (/projects/:slug), NotFound
  hooks/         useTheme, useActiveSection, useToast, useCopyEmail, useCvDownload, usePageMeta
  styles/        index.css                 ← theme tokens (dark/light), glass, buttons
```

**Theming:** CSS variables live in `src/styles/index.css` (`[data-theme='dark'|'light']`). An inline script in `index.html` applies the saved or system theme before first paint, so there is no flash. The user's choice is saved in `localStorage` (`afiq-theme`). If none is saved, the site follows the system theme and defaults to dark.

**Motion:** Framer Motion, wrapped in `MotionConfig reducedMotion="user"`. CSS animations are disabled under `prefers-reduced-motion`.

**Deployment:** `wrangler.jsonc` serves `dist/` with `not_found_handling: "single-page-application"`, so deep links such as `/projects/kareerfit` work. Hashed bundles live in `/_app/` and are cached immutably. Media in `/assets/` gets a 1-hour cache so replaced files show up quickly (see `public/_headers`).
