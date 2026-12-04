# threesinha.lk

Static Astro rebuild of the Three Sinha WordPress site (Astra + Elementor).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static files in dist/
```

## Structure

| Path | What it is |
|---|---|
| `src/layouts/BaseLayout.astro` | Page shell: SEO tags, header, footer, WhatsApp button |
| `src/components/layout/` | Header (desktop dropdowns + mobile menu), footer, contact form |
| `src/components/home/` | Homepage sections (hero slider, group, clients, products, awards, popup) |
| `src/data/navigation.ts` | Main menu, copied from the live WordPress menu |
| `src/data/home.ts` | Homepage content (slides, logos, product gallery, awards) |
| `src/data/site.ts` | Contact details and the media base URL |
| `src/styles/global.css` | Fonts, colours and breakpoints measured from the live site |

## Notes

- **Images** still load from `https://threesinha.lk/wp-content/uploads`. When we get the uploads folder,
  copy it to `public/uploads/` and change `MEDIA_BASE` in `src/data/site.ts` to `/uploads`.
- **Forms** are UI only. They will be connected to the team's form system later.
- **Search** in the header sends people to a Google site search for now (a static site has no WordPress search).
- **Breakpoints** match Elementor: mobile `<= 767px`, tablet `<= 1024px`.
- Never commit the WordPress export XML: it contains customer form submissions.
