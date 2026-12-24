# personal-site

Venkat's personal website, built from the "Notebook" design: a calm reading
column with writing first, a pinned phone for iOS apps, a pinned laptop for AI
work, and an "Off the keyboard" carousel.

Built with [Astro](https://astro.build) and MDX. Published on GitHub Pages at
https://venkatchm.github.io/personal-site/ on every push to `main`.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:4321/personal-site/
npm run build      # static site in dist/
npm run preview    # serve the built site
```

Needs Node 22 or newer.

## Where things live

- `src/data/site.ts`: all home page text, apps, AI projects, Off the keyboard items, links and photos.
- `src/content/writing/*.mdx`: blog posts. New post = new `.mdx` file with the same front matter.
- `public/images/`: photos and screenshots. Point to them from `site.ts` as `images/name.jpg`.
- `src/styles/global.css`: the design (colours, type, scroll animations).
- `.github/workflows/deploy.yml`: builds and publishes to GitHub Pages.

## Placeholders still to fill

Anything in `[square brackets]` is a placeholder, and grey boxes are photo slots.

- Headshot (`site.headshot`)
- Apps 2 and 3: name, category, description, users/role/years, App Store link, screenshots
- Funnel icon
- Screens for ifp-nano and CreditAssistant, and links for all three AI projects
- Off the keyboard photos: racing, Umling La, a bird, a temple/cave/old script
- LinkedIn, X and email (`links` in `site.ts`)
- Quote and who said it
- "Reading list" link in Start here
- Newsletter (the form isn't connected to anything yet)
- Writing: all four posts are drafts with no dates or body text

## Scroll animations

The pinned-device effects use CSS scroll-driven animations. They run in Chrome
and Edge; other browsers show the same content without the motion. People who
ask their system for reduced motion get a simple fade instead.

## Moving to your own domain later

In `astro.config.mjs`, set `site` to the domain and remove `base`, then add the
domain under Settings → Pages.
