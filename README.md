# White — Sidi Bou Said

> _"A quiet place above the sea of Sidi Bou Said."_

A high-end, production-ready website for **White — Coffee House & Restaurant**, a luxury aesthetic café in Sidi Bou Said, Tunisia. Built as a cinematic, scroll-driven visual exhibition — coastal minimalism, white-space dominance, Mediterranean blue, and the café's own photography as the core storytelling element.

---

## ✦ Tech stack

| Concern        | Choice                                              |
| -------------- | --------------------------------------------------- |
| Framework      | **Next.js 14** (App Router, React Server Components) |
| Language       | **TypeScript**                                       |
| Styling        | **Tailwind CSS** with a custom brand design token set |
| Motion         | **Framer Motion** (scroll parallax, reveals, layout) |
| Images         | **next/image** (AVIF/WebP, lazy loading, responsive) |
| Fonts          | `next/font` — Cormorant Garamond, Inter, Dancing Script |
| SEO            | Metadata API, Open Graph, JSON-LD, sitemap, robots  |

---

## ✦ Quick start

Requires **Node.js 18.17+**.

```bash
cd site
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build
npm run start   # serve the production build
```

---

## ✦ Project structure

```
site/
├─ app/
│  ├─ layout.tsx        # fonts, SEO metadata, JSON-LD structured data
│  ├─ page.tsx          # composes all sections
│  ├─ globals.css       # design system primitives + Tailwind layers
│  ├─ robots.ts         # robots.txt
│  └─ sitemap.ts        # sitemap.xml
├─ components/
│  ├─ Navbar.tsx        # transparent → glass on scroll, mobile overlay
│  ├─ Hero.tsx          # fullscreen parallax architecture shot + CTAs
│  ├─ Story.tsx         # editorial brand narrative, layered images
│  ├─ Menu.tsx          # animated category switcher, real menu data
│  ├─ Gallery.tsx       # asymmetric grid + full-screen lightbox
│  ├─ Location.tsx      # "how to arrive" journey + embedded map
│  ├─ Contact.tsx       # WhatsApp + Instagram, blurred image accent
│  ├─ Footer.tsx
│  ├─ FloatingWhatsApp.tsx
│  └─ Reveal.tsx        # shared scroll-reveal primitive
├─ lib/
│  ├─ site.ts           # ⚙️ brand, contact, hours, social — EDIT THIS
│  ├─ menu.ts           # full menu (transcribed from the house menu)
│  └─ gallery.ts        # curated, sequenced gallery list
└─ public/images/       # curated & renamed café photography
```

---

## ✦ Design system

- **Colour** — `paper #FFFFFF` (dominant), `ink #1E4D6B` (Mediterranean blue),
  `sea #2E5AAC` (logo blue), `sand #E8DDCF`, `shell #F6F2EB`. Soft shadows only,
  no harsh borders.
- **Type** — elegant serif (Cormorant Garamond) for headings, modern sans (Inter)
  for body, a script face (Dancing Script) echoing the café's cursive logo.
- **Motion** — every section is a "scene transition": slow fade-up reveals, hero
  parallax + slow zoom, animated menu pill, lightbox spring. All motion respects
  `prefers-reduced-motion`.
- **Spacing** — generous, intentional vertical rhythm (`py-28`–`py-36`).

---

## ✦ Imagery — the core of the experience

Twelve real photos were reviewed and **curated** for lighting, composition and
emotion. The strongest architectural shot anchors the hero; the most
Instagram-grade food/drink shots drive the gallery and menu accents.

All images live in `public/images/` with clean names and are served through
`next/image`, which automatically produces responsive AVIF/WebP variants, lazy
loads below-the-fold assets, and prevents layout shift. The hero image is marked
`priority`; everything else is lazy.

To swap an image: drop the file in `public/images/` and update the path in
`lib/gallery.ts` (gallery) or the relevant component.

---

## ✦ Before going live — edit `lib/site.ts`

Replace the placeholders with real details:

- `social.whatsapp` — number in international format, no `+` or spaces (e.g. `21620123456`)
- `social.instagram` / `instagramHandle`
- `social.email`
- `location.address` / `location.mapsQuery` (used for the embedded map + "Open in Maps")
- `hours`

Also update `siteUrl` in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts`
to the production domain.

---

## ✦ Deployment

### Vercel (recommended — zero config)

1. Push this `site/` folder to a Git repository.
2. Import the repo at <https://vercel.com/new>.
3. Framework preset auto-detects **Next.js**. Deploy. Done — image optimization,
   edge caching and HTTPS are handled automatically.

```bash
# or from the CLI
npm i -g vercel
vercel
```

### Any Node host

```bash
npm run build
npm run start   # listens on PORT (default 3000)
```

### Static export (optional)

Because the site is fully client/SSG-friendly, you can export static HTML by
adding `output: "export"` to `next.config.mjs`. Note: with static export you must
also set `images.unoptimized = true`, which disables on-the-fly optimization —
prefer Vercel or a Node host to keep optimized images.

---

## ✦ Accessibility & performance notes

- Semantic landmarks (`header`, `main`, `nav`, `footer`, `section` ids).
- Keyboard-navigable lightbox (`← → Esc`) and focus-safe interactive elements.
- `prefers-reduced-motion` disables parallax and reveals.
- Lazy-loaded imagery, responsive `sizes`, modern formats → strong LCP/CLS.

---

© White — Coffee House & Restaurant, Sidi Bou Said, Tunisia.
