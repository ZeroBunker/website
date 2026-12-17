import { contentOf, LANG_INFO, pageLangs, routeOf, type Lang, type Page } from "./content";
import { site } from "./config/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const absoluteUrl = (path: string) => `${site.siteUrl}${path}`;

/** <head> tags for one language's page: title, description, canonical, hreflang, Open Graph, Twitter. */
export function headTags(lang: Lang, page: Page = "home"): string {
  const c = contentOf(lang);
  const m =
    page === "terms"
      ? { ...c.meta, title: c.termsPage.title, description: c.termsPage.description }
      : page === "privacy"
        ? { ...c.meta, title: c.privacyPage.title, description: c.privacyPage.description }
        : c.meta;
  const langs = pageLangs(page);
  const url = absoluteUrl(routeOf(page, lang) ?? "/");
  const image = absoluteUrl("/og-image.png");
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...langs.map((l) => `<link rel="alternate" hreflang="${LANG_INFO[l].tag}" href="${absoluteUrl(routeOf(page, l) ?? "/")}" />`),
    `<link rel="alternate" hreflang="x-default" href="${absoluteUrl(routeOf(page, "ro") ?? "/")}" />`,
    `<meta name="theme-color" content="#0d1013" media="(prefers-color-scheme: dark)" />`,
    `<meta name="theme-color" content="#f4f5f7" media="(prefers-color-scheme: light)" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ZeroBunker" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${LANG_INFO[lang].og}" />`,
    ...langs.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LANG_INFO[l].og}" />`),
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="ZeroBunker — Zero Knowledge Cold Storage" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  return tags.join("\n    ");
}
