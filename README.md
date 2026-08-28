# Sai Fruits

Marketing website for **Sai Fruits** — fresh fruit merchants at shops 15–16, Manek Chowk
Fruit Market, Danapith, Ahmedabad, trading since 2014.

Static Next.js site: every route is pre-rendered at build time, so it can be hosted on
any static host or on Vercel with no server-side work.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Development server with hot reload         |
| `npm run build`     | Production build (type-checks as it goes)  |
| `npm run start`     | Serve the production build                 |
| `npm run lint`      | ESLint                                     |
| `npm run typecheck` | `tsc --noEmit`                             |

## Where the content lives

**All copy, contact details and catalogue data sit in `src/constants/`.** Nothing about
the business is hard-coded in a component, so the site can be updated without touching
any JSX.

| File                 | Holds                                                            |
| -------------------- | ---------------------------------------------------------------- |
| `site.ts`            | Name, owner, address, WhatsApp number, email, hours, canonical URL |
| `navigation.ts`      | The nav items, mirrored in the footer and the sitemap             |
| `fruits.ts`          | The catalogue — every fruit, its season, note and varieties       |
| `fruits-page.ts`     | Headings and copy for the Our Fruits page                         |
| `home.ts`            | Hero, ticker, stats, values, order steps, exotic band, closing CTA |
| `about.ts`           | Story, milestones, principles, the two people                     |
| `gallery.ts`         | Gallery captions and the grid spans                               |
| `contact.ts`         | Contact rows and the WhatsApp panel copy                          |
| `images.ts`          | Every photograph with its intrinsic width and height              |

### Common edits

- **Change the WhatsApp number** — `SITE.whatsappNumber` (digits only, with country
  code) and `SITE.whatsappDisplay` in `src/constants/site.ts`. Every button on the site
  reads from there via `src/lib/whatsapp.ts`.
- **Add or remove a fruit** — add an entry to `EVERYDAY_FRUITS` or `EXOTIC_FRUITS` in
  `src/constants/fruits.ts` and point `image` at an entry in `IMAGES`.
- **Change which fruits show on the home page** — `FEATURED_FRUIT_SLUGS` in the same file.
- **Change the colours or type scale** — `src/styles/tokens.css`. The whole site is
  driven by those custom properties.

### Adding a photograph

1. Drop a WebP into `public/images/`.
2. Add an entry to `IMAGES` in `src/constants/images.ts` with its real pixel width and
   height (`next/image` needs them to reserve the box and avoid layout shift).
3. Reference it from the relevant constants file.

## Structure

```
public/
  images/          29 WebP photographs
  logos/           brand mark (transparent) + two alternate lock-ups
src/
  app/             routes, icons, robots.ts, sitemap.ts, opengraph-image
  components/
    layout/        Header, Footer, Brand
    sections/      one component per page section
    ui/            Button, FruitCard, PageHero, SectionHeading, Reveal
    seo/           schema.org markup
  constants/       all site content (see above)
  hooks/           useReveal — scroll-into-view animation
  lib/             cn, fonts, whatsapp link builder
  styles/          tokens.css (design tokens) + globals.css
  types/           shared interfaces
```

## Design notes

The palette is taken from the brand roundel — forest and leaf greens, citrus orange for
accents, a near-white paper surface. The signature shape is the **arch**: a domed top on
a flat base, used for the hero photograph, the fruit cards and the gallery strip. Leaf
shapes (a square with two opposing 100% corners) do the work of bullets and markers.

Type is **Fraunces** for display and **Manrope** for body, both loaded through
`next/font` so there is no layout shift and no external font request at runtime.

Layout is fluid rather than stepped: sizes use `clamp()` against the viewport and grids
use `auto-fit`/`minmax`, so the site reflows continuously instead of jumping at
breakpoints.

## Credits

Fruit and market photographs are from Wikimedia Commons contributors, used under
CC BY-SA. The brand mark was supplied by the client.
