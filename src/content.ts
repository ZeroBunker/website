/*
 * Pages, routes and the language registry. The copy itself lives in src/i18n/<lang>.ts.
 */
import { LANGS, LEGAL_LANGS, LANG_INFO, content, isLegalLang, type Lang, type LegalLang, type Content, type P } from "./i18n";

export { LANGS, LEGAL_LANGS, LANG_INFO, content, isLegalLang };
export type { Lang, LegalLang, Content, P };

export type Page = "home" | "terms" | "privacy";
export const PAGES: Page[] = ["home", "terms", "privacy"];

/** Home page path per language. Romanian is the default, at the root. */
export const PATHS: Record<Lang, string> = { ro: "/", en: "/en/", it: "/it/", fr: "/fr/", es: "/es/", de: "/de/" };

/** Legal pages exist in Romanian and English only. */
export const LEGAL_ROUTES: Record<"terms" | "privacy", Record<LegalLang, string>> = {
  terms: { ro: "/termeni/", en: "/en/terms/" },
  privacy: { ro: "/confidentialitate/", en: "/en/privacy/" },
};

/** Languages a page exists in. */
export const pageLangs = (page: Page): Lang[] => (page === "home" ? LANGS : LEGAL_LANGS);

/** Path of `page` in `lang`, or null if that page does not exist in that language. */
export function routeOf(page: Page, lang: Lang): string | null {
  if (page === "home") return PATHS[lang];
  return isLegalLang(lang) ? LEGAL_ROUTES[page][lang] : null;
}

/** Link target for a legal page from a page in `lang`: its own version, or the English one. */
export const legalHref = (page: "terms" | "privacy", lang: Lang): string => LEGAL_ROUTES[page][isLegalLang(lang) ? lang : "en"];
