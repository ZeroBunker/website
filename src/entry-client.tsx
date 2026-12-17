import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/site.css";
import { App } from "./App";
import { LANGS, LANG_INFO, loadContent, type Lang, type Page } from "./content";
import { FALLBACK_MARKET, type Market } from "./lib/market";

interface Boot {
  lang: Lang;
  page: Page;
  market: Market;
  year: number;
}

/** The prerendered page carries the exact props it was rendered with, so hydration matches. */
function readBoot(): Boot {
  const el = document.getElementById("zb-boot");
  if (el?.textContent) {
    try {
      return JSON.parse(el.textContent) as Boot;
    } catch {
      /* fall through to dev defaults */
    }
  }
  // Dev server (no prerender): language from the path, no provider list until the API answers.
  const path = location.pathname;
  const lang: Lang = LANGS.find((l) => l !== "ro" && (path === `/${l}` || path.startsWith(`/${l}/`))) ?? "ro";
  const page: Page = /\/(termeni|terms)\/?$/.test(path)
    ? "terms"
    : /\/(confidentialitate|privacy)\/?$/.test(path)
      ? "privacy"
      : "home";
  void loadContent(lang).then((c) => {
    document.title = page === "terms" ? c.termsPage.title : page === "privacy" ? c.privacyPage.title : c.meta.title;
  });
  return { lang, page, market: FALLBACK_MARKET, year: new Date().getFullYear() };
}

const root = document.getElementById("root")!;
const boot = readBoot();
// Language and writing direction of the page (already in the prerendered HTML; set again for the dev server).
document.documentElement.lang = LANG_INFO[boot.lang].tag;
document.documentElement.dir = LANG_INFO[boot.lang].dir;

// Only this page's language is downloaded; render once its copy is in.
void loadContent(boot.lang).then(() => {
  const app = <App lang={boot.lang} page={boot.page ?? "home"} initialMarket={boot.market} year={boot.year} />;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
