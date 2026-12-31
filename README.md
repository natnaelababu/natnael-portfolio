# Natnael Ababu Chernet — Portfolio

A production-ready personal portfolio for **Natnael Ababu Chernet** — Full Stack Web Developer, AI Trainer & Evaluator, Amharic/English Transcription Contributor, and IT Support — based in Debre Berhan, Ethiopia.

It is a fast, single-page React application with no backend, no database, and no third-party tracking. Every fact on the page comes from the information supplied for this portfolio.

![Portfolio social preview](public/og-image.png)

---

## Highlights

- **Sticky navbar** with scroll progress, active-section highlighting, and an accessible mobile menu (focus trap, `Escape` to close, scroll lock).
- **Hero** with Natnael's photo, a rotating four-role headline, an honest introduction, **View Projects**, and **Download CV**.
- **About**, **Skills** (Frontend / Backend & Database / IT Support & Systems / AI & Language), **Projects**, **Services**, **CV** (five role-specific downloads), **Contact**, and a footer.
- **Real profile photo** in the hero profile card and the social preview image, exported in small WebP/JPEG variants so the page stays fast.
- **Lightweight visuals**: all project artwork is drawn with CSS and inline SVG instead of heavy screenshots.
- **Self-hosted fonts** (Manrope and Newsreader via Fontsource) — no requests to Google Fonts or other third parties.
- **SEO ready**: descriptive title and meta description, canonical URL, Open Graph and Twitter Card tags, `Person` JSON-LD, web manifest, icons, `robots.txt`, and a `noscript` fallback with contact details.
- **Accessible**: semantic landmarks, skip link, visible focus styles, labelled controls, and reduced-motion support.
- **Deployment configs included** for Vercel, Netlify, and Cloudflare Workers (static assets), with sensible cache and security headers.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 (`react`, `react-dom`) |
| Build tool | Vite 8 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) with design tokens in `src/index.css` |
| Animation | Framer Motion (`MotionConfig reducedMotion="user"`) |
| Icons | `lucide-react` plus two hand-written brand SVGs (`GitHub`, `LinkedIn`) |
| Fonts | `@fontsource-variable/manrope`, `@fontsource-variable/newsreader` (self-hosted) |
| Linting | ESLint 10 with `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |

No router, state library, CSS-in-JS runtime, or external API is used.

---

## Requirements

- **Node.js `>= 20.19.0`** (Vite 8 requirement). Node 22 LTS is recommended; `.nvmrc` pins `22`.
- **npm** (the project ships with `package-lock.json`).

Check your version with `node --version`.

---

## Run locally

```bash
# from the natnael-portfolio folder
npm install        # install dependencies (first time only)
npm run dev        # start the dev server at http://localhost:5173
npm run lint       # check for lint errors
npm run build      # production build into dist/
npm run preview    # serve the production build locally (http://localhost:4173)
```

> On Windows PowerShell you can run the same commands; if `npm` is blocked by the execution policy, use `npm.cmd` instead (for example `npm.cmd run build`).

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with hot reload |
| `npm run build` | Optimized production bundle in `dist/` |
| `npm run preview` | Local static server for the built `dist/` folder |
| `npm run lint` | Runs ESLint across the project |

The `dist/` folder is fully static and can be uploaded to any static host.

---

## Before you publish: replace these placeholders

Everything that still needs a real value is listed here. Nothing else on the site is a placeholder.

### 1. The five CV PDFs — `public/cv/`

The files currently in `public/cv/` are **clearly marked placeholders** (each one says "PLACEHOLDER - NOT A FINAL CV" on the page). Replace each file with the final PDF, keeping the same filename:

| File | Used for | Where it is linked |
| --- | --- | --- |
| `public/cv/AI-Trainer-CV.pdf` | AI Trainer CV | CV section |
| `public/cv/Full-Stack-Developer-CV.pdf` | Full Stack Developer CV | Hero **Download CV** button + CV section |
| `public/cv/IT-Support-CV.pdf` | IT Support CV | CV section |
| `public/cv/Amharic-Transcription-CV.pdf` | Amharic Transcription CV | CV section |
| `public/cv/ICT-Teacher-CV.pdf` | ICT Teacher CV | CV section |

- Export the final CVs as **PDF** and overwrite the placeholder files.
- If you want different filenames or a different order, update the `cvs` array in `src/data/portfolio.js` and the **Download CV** link in `src/components/Hero.jsx` (it points to `Full-Stack-Developer-CV.pdf`).
- The source CV documents supplied separately in `Natnael_Ababu_Portfolio_CVs.zip` were **not** copied in automatically; the placeholder PDFs remain until you replace them with final exports.

### 2. Project repository and demo links — `src/data/portfolio.js`

In the `projects` array, every link currently set to `'#'` is a placeholder. Replace them with the real URLs:

| Project | `github` | `demo` |
| --- | --- | --- |
| Evangadi Tech Forum | `#` → repository URL | `#` → live demo URL |
| E-commerce Web Application | `#` → repository URL | `#` → live demo URL |
| Movie Discovery App | `#` → repository URL | `#` → live demo URL |
| IT Support Home Lab | `#` → repository URL | `null` (no demo button is shown) |

- When a link is a real URL (not `#`), the site automatically opens it in a new tab with `rel="noopener noreferrer"`.
- The IT Support Home Lab intentionally has no live demo. Set `demo` to a URL only if you publish one; leave it `null` to keep the button hidden.
- The Movie Discovery App deliberately lists only `API Integration` and `Search & Browsing` as its tags. Add the exact framework name only if you want it shown.

### 3. Production URL — already configured (`index.html`)

The production address `https://natnael-portfolio.natnael81171.workers.dev/` is already set in `index.html` for the canonical URL, the Open Graph and Twitter Card tags, and the `Person` JSON-LD `url` / `image` fields:

| Tag | Value |
| --- | --- |
| `<link rel="canonical">` | `https://natnael-portfolio.natnael81171.workers.dev/` |
| `<meta property="og:url">` | `https://natnael-portfolio.natnael81171.workers.dev/` |
| `<meta property="og:image">` and `og:image:secure_url` | `https://natnael-portfolio.natnael81171.workers.dev/og-image.png` |
| `<meta name="twitter:image">` | `https://natnael-portfolio.natnael81171.workers.dev/og-image.png` |

The preview image is `public/og-image.png` (1200 × 630 PNG): a navy banner with Natnael's name, photo, and roles in the brand colours. Only change these URLs if you move to a custom domain — replace the domain (keep `/og-image.png` on the image tags) and update the commented sitemap example in `public/robots.txt`. Absolute asset paths assume the site is served from the domain root (standard for Vercel, Netlify, Cloudflare Workers/Pages, or a root GitHub Pages site).

### 4. Optional branding files — `public/`

These were generated for the portfolio and are ready to use, but you can replace them with your own final artwork if you prefer:

| File | Recommended size | Notes |
| --- | --- | --- |
| `public/og-image.png` | 1200 × 630 | Social share card; **already includes Natnael's real photo** and the navy/teal design |
| `public/apple-touch-icon.png` | 180 × 180 | "N" monogram on navy/teal |
| `public/icon-192.png` | 192 × 192 | PWA/manifest icon |
| `public/icon-512.png` | 512 × 512 | PWA/manifest icon |
| `public/favicon.svg` | vector | "N" monogram favicon |

If you replace `og-image.png`, keep it at 1200 × 630 and also update `og:image:alt` / `twitter:image:alt` in `index.html` if the wording changes.

### 5. Profile photo (already in place)

The hero photo and `og-image.png` now use Natnael's real portrait (supplied as a 600 × 600 image). It was cropped to a square around the face and exported as small, compressed files:

| File | Size | Bytes |
| --- | --- | --- |
| `public/images/natnael-avatar-128.webp` | 128 × 128 | ~2.0 kB |
| `public/images/natnael-avatar-256.webp` | 256 × 256 | ~5.9 kB |
| `public/images/natnael-avatar-128.jpg` | 128 × 128 | ~3.3 kB |
| `public/images/natnael-avatar-256.jpg` | 256 × 256 | ~9.1 kB |

The hero uses a `<picture>` element: WebP is served to modern browsers, JPEG is the fallback, and `srcset`/`sizes` pick the 128 px or 256 px variant for the slot. The avatar is inside the decorative `aria-hidden` profile card, so it has `alt=""` and does not duplicate the name already announced in the headline.

To change the photo later, replace those four files (keeping the same names and square aspect ratio) and, if you want the social card to match, regenerate `public/og-image.png`. The `<picture>` markup lives in `src/components/visuals/HeroVisual.jsx`.

### Other contact details

Email, phone, LinkedIn, and GitHub are already set to the supplied values in `src/data/portfolio.js` (`profile`). No contact form or backend exists by design: the Contact section uses `mailto:`, `tel:`, and external profile links.

---

## Free deployment

The site is a static bundle, so it can be hosted for free on any static host. Configs for Vercel, Netlify, and Cloudflare Workers are already included. All of them deploy from a Git repository (GitHub, GitLab, or Bitbucket) on their free tiers, which is plenty for a personal portfolio.

### Option A — Vercel (recommended)

A `vercel.json` is included with the Vite framework preset, build command `npm run build`, output directory `dist`, clean URLs, long-lived caching for `/assets/*`, and basic security headers.

**From the dashboard**

1. Push this `natnael-portfolio` folder to a GitHub/GitLab/Bitbucket repository.
2. Go to <https://vercel.com/new>, sign in, and **Import** the repository.
3. Vercel detects Vite automatically (the settings in `vercel.json` are picked up as well). Leave the root directory as the repository root if `package.json` is at the top level.
4. Click **Deploy**. Every later push to the main branch redeploys automatically, and pull requests get preview URLs.

**From the command line**

```bash
npm install -g vercel
vercel          # first deploy / preview
vercel --prod   # production deploy
```

On Windows PowerShell, use `npx vercel` if global npm scripts are blocked by the execution policy.

### Option B — Netlify

`netlify.toml` sets the build command (`npm run build`), publish directory (`dist`), `NODE_VERSION = "22"`, the same cache/security headers, and the single-page-app fallback (`/* → /index.html`, status 200).

**From the dashboard**

1. Push the project to a Git repository.
2. Go to <https://app.netlify.com/start>, choose **Import an existing project**, and pick the repository.
3. Netlify reads `netlify.toml`; confirm build command `npm run build` and publish directory `dist`, then deploy.

**Drag-and-drop (no Git needed)**

1. Run `npm run build` locally.
2. Open <https://app.netlify.com/drop> and drag the **`dist`** folder onto the page.
3. Netlify gives you a free `*.netlify.app` URL immediately. (For automatic redeploys on every change, connect the repository instead.)

### Option C — Cloudflare Workers (static assets, Git-connected)

Cloudflare's current "Workers & Pages → Create" dashboard flow creates a **Worker with static assets** and runs `npx wrangler deploy` after the build. This repository is configured for that flow with `wrangler.jsonc`:

| Setting | Value |
| --- | --- |
| Framework preset | Vite (or None with the settings below) |
| Build command | `npm run build` |
| Build output directory | `dist` (read from `wrangler.jsonc` → `assets.directory`) |
| Deploy command | `npx wrangler deploy` (the dashboard default) |
| Node version | Environment variable `NODE_VERSION` = `22` (`.nvmrc` also pins 22) |

`wrangler.jsonc` sets `assets.directory` to `./dist` and `not_found_handling` to `single-page-application`, so non-file paths serve `index.html` with HTTP 200. `public/_headers` is copied into `dist/_headers` and adds long-lived caching for `/assets/*` plus the same security headers used by the other hosts.

> **Do not add a `_redirects` rule `/* /index.html 200` for Cloudflare Workers.** Workers static assets reject it during deploy with `Invalid _redirects configuration … Infinite loop detected in this rule [code: 100324]`, because HTML handling would normalise `/index.html` back to `/` and re-trigger the rule. The `not_found_handling` setting in `wrangler.jsonc` already provides the SPA fallback.

**From the dashboard**

1. Push the project to a GitHub repository.
2. Sign in at <https://dash.cloudflare.com> and go to **Workers & Pages → Create → Workers → Connect to Git** (import the repository).
3. Pick the repository, enter a project name (for example `natnael-portfolio`; this becomes `https://<project-name>.<your-subdomain>.workers.dev`), and confirm the build/deploy settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Add environment variable `NODE_VERSION` = `22` (production and preview).
4. Click **Deploy**. Every later push to the production branch redeploys automatically; the first push after fixing `_redirects` should also trigger a new build.

**From the command line (local, optional)**

```bash
npm run build
npx wrangler deploy
```

**Classic Cloudflare Pages (alternative):** if you create a Pages project instead (Workers & Pages → Create → Pages → Connect to Git), use build command `npm run build`, output directory `dist`, and `NODE_VERSION` = `22`. No `_redirects` file is needed because all section navigation uses hash anchors (`/#about`, `/#projects`, …) on the single `index.html`.

### Other free static hosts

- **GitHub Pages** — works for a user/organization site served from the domain root (for example `https://<user>.github.io/`). A project site served from a subpath (for example `https://<user>.github.io/<repo>/`) would need Vite's `base` option and adjusted absolute asset paths, so Vercel, Netlify, or Cloudflare Pages are simpler choices.

### After deploying

1. Open the site on a phone and on a desktop and check the mobile menu, anchor navigation, and all five CV downloads.
2. The site is already configured for `https://natnael-portfolio.natnael81171.workers.dev/` with `public/og-image.png` (1200 × 630) as the LinkedIn / Open Graph / Twitter preview image. After changing content or the domain, refresh the preview with LinkedIn's Post Inspector (or another link preview debugger).
3. Optional: attach a custom domain from your registrar in the host's dashboard (if you do, update the canonical, `og:url`, image and Twitter image URLs in `index.html` and redeploy).
4. Optional: submit the production URL to search engines. A sitemap file is not generated by default; the `robots.txt` entry is only an example.

---

## Project structure

```text
natnael-portfolio/
├─ index.html                  # HTML shell, SEO/OG/Twitter meta, JSON-LD, noscript fallback
├─ package.json                # scripts, dependencies, Node engine
├─ package-lock.json
├─ vite.config.js              # React + Tailwind Vite plugins
├─ eslint.config.js
├─ vercel.json                 # Vercel build, caching, security headers
├─ netlify.toml                # Netlify build, Node 22, headers, SPA redirect
├─ wrangler.jsonc              # Cloudflare Workers static assets (dist, SPA fallback)
├─ .nvmrc                      # pins Node 22
├─ .gitignore
├─ public/
│  ├─ cv/                      # five CV PDFs (currently marked placeholders)
│  ├─ images/                  # optimized avatar variants (WebP + JPEG)
│  ├─ favicon.svg              # monogram favicon
│  ├─ apple-touch-icon.png     # 180 × 180 touch icon
│  ├─ icon-192.png             # manifest icon
│  ├─ icon-512.png             # manifest icon
│  ├─ og-image.png             # 1200 × 630 social preview (includes real photo)
│  ├─ site.webmanifest         # PWA manifest
│  ├─ robots.txt               # crawler rules
│  └─ _headers                 # cache + security headers (Cloudflare Workers / Pages)
└─ src/
   ├─ main.jsx                 # React entry point; imports fonts and index.css
   ├─ App.jsx                  # page composition, skip link, MotionConfig
   ├─ index.css                # Tailwind import, @theme tokens, base styles, helpers
   ├─ data/
   │  └─ portfolio.js          # ALL editable content: profile, nav, roles, about,
   │                           # timeline, skills, projects, services, CVs, contact
   ├─ hooks/
   │  ├─ useActiveSection.js
   │  └─ useScrollThreshold.js
   └─ components/
      ├─ Navbar.jsx            # sticky header, desktop nav, mobile menu
      ├─ Hero.jsx              # headline, rotating roles, CTAs
      ├─ About.jsx
      ├─ Skills.jsx
      ├─ Projects.jsx
      ├─ Services.jsx
      ├─ CVSection.jsx
      ├─ Contact.jsx
      ├─ Footer.jsx
      ├─ BackToTop.jsx
      ├─ ScrollProgress.jsx
      ├─ SectionHeading.jsx
      ├─ Reveal.jsx            # Framer Motion scroll reveal wrapper
      ├─ icons/
      │  └─ BrandIcons.jsx     # GitHub and LinkedIn SVG marks
      └─ visuals/
         ├─ HeroVisual.jsx     # hero profile card with the real photo
         └─ ProjectVisual.jsx  # CSS/SVG artwork for the four projects
```

Build output goes to `dist/` (git-ignored).

---

## Editing the content

Nearly all text lives in **`src/data/portfolio.js`**:

- `profile` — name, location, email, phone, LinkedIn, GitHub.
- `navLinks` — the six section links.
- `roles` and `heroIntro` — rotating headline and introduction.
- `toolkit` — tech chips shown in the hero.
- `aboutParagraphs` and `timeline`.
- `skillGroups` — four groups with icons and skill lists.
- `projects` — title, description, tech tags, links, and which visual to draw (`forum`, `ecommerce`, `movie`, or `homelab`).
- `services` — the four service cards.
- `cvs` — titles, blurbs, and PDF filenames.
- `contactMethods` — email, phone, LinkedIn, GitHub.

Styling:

- **Colours, fonts, shadows, animations**: edit the `@theme` block at the top of `src/index.css`. The brand palette is navy `#16365c` and teal `#1f7a8c`, with lighter/darker supporting shades.
- **Layout and section copy**: each section is its own component under `src/components/`.
- **Page title, meta description, social tags, JSON-LD**: `index.html`.

---

## Accessibility, performance & SEO notes

- **Semantics**: one `<h1>`, one `<h2>` per section, `<nav>` landmarks with labels, `<main id="main-content">`, and a keyboard-visible **Skip to main content** link.
- **Mobile menu**: the toggle exposes `aria-expanded` and `aria-controls`, the menu is labelled, focus moves into it and is kept inside while open, `Escape` closes it and returns focus to the toggle, and background scrolling is locked.
- **Focus and motion**: `:focus-visible` outlines use the teal accent; `MotionConfig reducedMotion="user"` plus a CSS `prefers-reduced-motion` rule disable animations and smooth scrolling for users who ask for reduced motion.
- **Images**: the only raster image in the page is the hero avatar, offered as 128 px/256 px WebP (about 2–6 kB) with JPEG fallbacks (about 3–9 kB). The OG image is served only to social crawlers. All other visuals are CSS/SVG.
- **Fonts**: Manrope and Newsreader are bundled locally with `font-display: swap` and unicode-range subsets, so there are no third-party font requests.
- **No tracking**: no analytics, cookies, embedded videos, or external scripts.
- **Without JavaScript**: the `<noscript>` block still shows the name, role summary, email, and phone number.
- **Caching**: hashed Vite assets under `/assets/*` are served with `Cache-Control: public, max-age=31536000, immutable` on Vercel and Netlify, and via `public/_headers` on Cloudflare Workers/Pages. `vite.config.js` sets the build output directory explicitly to `dist` so every host agrees.

---

## Content accuracy

The site intentionally includes only the facts supplied for this portfolio. It does **not** invent clients, years of experience, project counts, testimonials, certifications, or performance metrics. The Movie Discovery App lists only the two supplied tags (`API Integration`, `Search & Browsing`), and the IT Support Home Lab has no demo link.

---

## Credits

- Content and personal details: Natnael Ababu Chernet.
- Fonts: [Manrope](https://fonts.google.com/specimen/Manrope) and [Newsreader](https://fonts.google.com/specimen/Newsreader) via Fontsource (SIL Open Font License 1.1).
- Icons: [Lucide](https://lucide.dev/) (ISC License); GitHub and LinkedIn marks are custom SVG paths in `src/components/icons/BrandIcons.jsx`.
- Built with React, Vite, Tailwind CSS, and Framer Motion.
