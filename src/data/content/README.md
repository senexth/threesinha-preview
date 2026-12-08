# Site content (JSON)

Everything that was editable content in WordPress is in this folder.
Edit a file here and rebuild; no code changes are needed.

| File | What it holds | Was in WordPress |
| --- | --- | --- |
| `events.json` | Event posts (`/events/` list and each post page) | Posts |
| `blogs.json` | News cards on `/blogs/` | Blogs page |
| `promotions.json` | Promotion images on `/promotions-2/` (sorted by `order`) | Promotions page |
| `jobs.json` | Job listings on `/careers/` and `/job/<slug>/` | WP Job Manager listings |
| `navigation.json` | Main menu (header, desktop and mobile) | Appearance → Menus |
| `home.json` | Hero slides, group logos, client logos, product gallery and filters, awards list, home popup | Slider Revolution, Visual Portfolio, Popup Maker, Elementor |
| `about.json` | About intro, vision and mission, testimonials, YouTube channel | Elementor, YouTube Feed plugin |
| `awards.json` | Award groups on `/awards/` and About | Elementor |
| `branches.json` | Branch details, maps and map markers | Elementor, WP Go Maps |
| `site.json` | Contact details, hotlines, social links | Theme / footer |

Product pages and the other one-off pages are in `src/data/pages/*.json`
(one file per page, the captured page design).

Images use paths like `/uploads/2026/12/1-scaled.avif`, which point to `public/uploads/`.

`events`, `blogs`, `promotions` and `jobs` use the same field names as the Strapi
collections. If `STRAPI_URL` is set in `.env`, those four are read from Strapi
instead (see `src/lib/content.ts`).
