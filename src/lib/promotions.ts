/**
 * Fills the Promotions page (/promotions-2/, same URL as the live site) from
 * src/data/content/promotions.json (or Strapi), inside the captured page design.
 */
import { fetchAll, imageUrl, type Promotion } from "./content";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Square boxes like the live page (the captured fixed heights only fit 3 screen widths) */
export const PROMOTIONS_CSS =
  ".ip .n10{aspect-ratio:1/1}.ip .n10>a{display:block;height:100%}.ip .n11{height:100%!important}" +
  ".ip .ts-promotions-empty{grid-column:1/-1;text-align:center}";

export async function promotionsHtml(pageHtml: string): Promise<string> {
  const promos = (await fetchAll<Promotion>("promotions")).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const items = promos
    .filter((p) => p.image)
    .map((p) => {
      const img = `<img src="${esc(imageUrl(p.image))}" alt="${esc(p.image?.alternativeText || p.title)}" class="n11" decoding="async" loading="lazy">`;
      return `<div class="n10">${p.link ? `<a href="${esc(p.link)}">${img}</a>` : img}</div>`;
    })
    .join("");
  const list = items || `<p class="ts-promotions-empty">No promotions at the moment.</p>`;
  // the grid is <div class="n9">; it is followed by the closing tags of n7, n6 and the article
  return pageHtml.replace(/(<div class="n9">)[\s\S]*?(<\/div><\/div><\/div><\/article>)/, `$1${list}$2`);
}
