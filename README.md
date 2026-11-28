# Nick Kotzian — Sales & Hospitality Portfolio

An Astro portfolio site for Nick Kotzian, an experienced salesman and
restaurant/hospitality professional. The content is illustrative: job
titles and employer descriptions are generic (for example, "an upscale
downtown steakhouse") rather than real businesses, since this is a sample
site rather than a verified employment history.

## 🚀 Project Structure

```text
/
├── public/
│   ├── favicon.svg
│   ├── fonts/            # Self-hosted Fraunces & Work Sans (OFL licenses included)
│   └── images/           # Free-to-use Unsplash photography (see below)
├── src
│   ├── components
│   │   ├── BackLink.astro
│   │   ├── HamburgerMenu.astro
│   │   ├── Icon.astro
│   │   └── PageFrame.astro
│   ├── layouts
│   │   └── Layout.astro
│   ├── lib
│   │   ├── experience.ts
│   │   └── skills.ts
│   └── pages
│       ├── index.astro
│       ├── about.astro
│       ├── experience.astro
│       ├── skills.astro
│       └── contact.astro
└── package.json
```

## Pages and navigation

Home (`/`), About (`/about/`), Experience (`/experience/`), Skills (`/skills/`),
and Contact (`/contact/`). Route names use lowercase kebab-case.
`src/components/HamburgerMenu.astro` is included on every page via the shared
layout and highlights the current page.

About, Experience, Skills, and Contact show a top-left "Back to Home" link
beside the page heading via `PageFrame.astro`.

## Content

- `src/lib/experience.ts` lists five roles alternating between sales and
  hospitality work, each tagged by category and rendered as a timeline on
  the Experience page.
- `src/lib/skills.ts` groups skills into Sales & Client Relations, Guest
  Service & Hospitality, Leadership & Operations, and Personal Strengths,
  rendered as expandable cards on the Skills page.
- The Contact page uses a placeholder `@example.com` address rather than a
  real inbox, and notes that a phone number and references are "available
  on request."

## Theme

The palette is built around polished brass/amber (`--color-primary`), aged
wine red (`--color-secondary`), and a dark walnut background
(`--color-background`), meant to evoke a dining room and sales floor shaped
by years on the job. All tokens live in `:root` in `src/global.css`; update
them there to change the theme consistently.

Headings use the self-hosted variable serif **Fraunces**, whose warm,
flared ink-trap letterforms read as rustic and editorial while its variable
optical-size axis keeps it sharp and current at display sizes — a pairing
widely used in modern farm-to-table and craft-cocktail branding. Body text
uses the self-hosted **Work Sans**, a clean geometric grotesque for a
contemporary, "millennial modern" feel. Both are
Latin-subset variable WOFF2 fonts downloaded from Google Fonts with their
SIL Open Font Licenses included as `OFL-Fraunces.txt` and
`OFL-Work-Sans.txt` in `public/fonts`. Visitors make no external font
requests.

A `.leather-panel` utility class (`src/global.css`) lines cards and panels
with a faint stitched-leather texture (`public/images/leather-texture.jpg`),
recalling booth upholstery and a worn bar top. A `.soft-background-image`
utility reuses a soft-edge mask for the decorative hero photography behind
page headings.

## Images

All photography in `public/images/` is sourced from Unsplash and licensed
for free commercial and non-commercial use under the
[Unsplash License](https://unsplash.com/license) (no permission or
attribution required, though it's appreciated). Files:

| File | Used on |
| --- | --- |
| `hero-fine-dining.jpg` | Home hero background |
| `restaurant-interior.jpg` | About page background |
| `handshake-deal.jpg` | Experience page background |
| `pouring-whiskey.jpg` | Skills page background |
| `bar-scene-warm.jpg` | Contact page background |
| `leather-texture.jpg` | `.leather-panel` texture used across cards |

## 🧞 Commands

All commands are run from the root of the project, from a terminal. This
project requires Node.js `>=22.23.4` (use `nvm install 22 && nvm use 22` if
needed):

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`              | Starts local dev server at `localhost:4321`      |
| `npm run build`            | Build your production site to `./dist/`          |
| `npm run preview`          | Preview your build locally, before deploying     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump
into our [Discord server](https://astro.build/chat).
