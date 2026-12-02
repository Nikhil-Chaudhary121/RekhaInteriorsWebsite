# REKHA Interiors

Editorial, quiet-luxury website for REKHA Interiors. Next.js 14 (App Router), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis and Framer Motion.

## Install and run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

Requires Node 18.17 or newer.

## Folder structure

```
app/            layout.tsx, page.tsx, template.tsx (page transition), globals.css,
                api/quote/route.ts (form endpoint), sitemap.ts, robots.ts
components/
  sections/     Navbar, MobileMenu, Hero, About, Services, Portfolio, Process,
                WhyUs, Testimonials, InstagramStrip, QuoteForm, Footer, MobileBar
  ui/           Logo, Button, RevealText, FadeUp, ParallaxImage, Magnetic,
                Counter, CustomCursor, Preloader, SmoothScroll
hooks/          useMediaQuery, useReducedMotion, useScrollDirection
lib/            gsap.ts (plugin registration), lenis.ts, ready.tsx, utils.ts
data/site.ts    ALL content: text, links, images, stats, services, projects
```

## Change content

Open `data/site.ts`. Everything on the page comes from this one file: brand details, phone / WhatsApp / email, hero text, stats, services, projects, process steps, testimonials, form options.

Before launch, update these in `data/site.ts`:
`url`, `email`, `phone`, `whatsapp` (country code + number, no `+`), `address`, `city`.

## Replace images

All images are Unsplash placeholders marked with `>>> SWAP` comments in `data/site.ts`.

1. Copy your photos into `public/images/`.
2. Use paths like `"/images/living-room.jpg"` in `data/site.ts`.
3. Optional: once all images are local, remove `images.remotePatterns` from `next.config.mjs`.

Tips: hero needs a bright wide photo (about 2400px wide). Project cards work best around 1600px wide. Instagram tiles are square.

Some placeholder photo IDs may have been removed from Unsplash. If an image shows broken, replace its URL in `data/site.ts` with any other Unsplash image or your own photo.

## Replace the logo

1. Put your file in `public/` (for example `public/logo.svg`).
2. In `components/ui/Logo.tsx`, set `CUSTOM_LOGO = "/logo.svg"`.

The navbar, menu, preloader and footer use this component, so one change updates all of them. Also add a 1200x630 `public/og.jpg` and uncomment the `images` line in `app/layout.tsx` for social sharing previews.

## Contact form

The form posts to `app/api/quote/route.ts`, which validates the data and logs it. Connect a destination before launch (email through Resend or Nodemailer, Google Sheets, a CRM or a Slack webhook). The code has a TODO where to add it.

## Theme

Colours and spacing are CSS variables in `app/globals.css` and mapped to Tailwind tokens in `tailwind.config.ts` (`cream`, `brown`, `ink`, `tan`, `teal`, `leaf`). Fonts are Inter Tight (display and body) and Instrument Serif (italic accents), loaded in `app/layout.tsx`.

## Animation notes

- Lenis drives smooth scroll through `gsap.ticker` and `ScrollTrigger.update`. See `components/ui/SmoothScroll.tsx`.
- Every GSAP effect uses `gsap.context()` and reverts on unmount, so React strict mode is safe.
- The pinned horizontal Projects gallery runs only on desktop (1024px and up). Phones and tablets get a native swipe row with scroll-snap.
- `prefers-reduced-motion` turns off Lenis, parallax, pinning and the preloader counter, leaving simple fades.
- The custom cursor loads only on hover-capable pointers. Add `data-cursor="Label"` to any element to show a label on it.

## Add inner pages

Create `app/projects/page.tsx` (or any route). The navbar, smooth scroll, cursor and fade transition apply automatically. Add the route to `app/sitemap.ts`.

## Deploy on Vercel

1. Push the project to GitHub.
2. Go to vercel.com, choose "Add New Project" and import the repo. Defaults work (framework: Next.js).
3. Click Deploy.
4. Add your domain under Project Settings, then Domains, and update `url` in `data/site.ts` so the sitemap, Open Graph and structured data use it.

Or from the terminal: `npx vercel`, then `npx vercel --prod`.
