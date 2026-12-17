// Build-time renderer, used only by scripts/prerender.mjs (never shipped to the browser).
import { renderToString } from "react-dom/server";
import { App } from "./App";
import { LANGS, LANG_INFO, PAGES, loadAllContent, pageLangs, routeOf, type Lang, type Page } from "./content";
import { headTags, absoluteUrl } from "./head";
import { site } from "./config/site";
import { FALLBACK_MARKET, PLATFORM_URL, PROVIDERS_URL, normalizePlatform, normalizeProviders, type Market } from "./lib/market";

export { LANGS, LANG_INFO, PAGES, loadAllContent, pageLangs, routeOf, headTags, absoluteUrl, site, FALLBACK_MARKET, PLATFORM_URL, PROVIDERS_URL, normalizePlatform, normalizeProviders };

export function render(lang: Lang, page: Page, market: Market, year: number): string {
  return renderToString(<App lang={lang} page={page} initialMarket={market} year={year} />);
}
