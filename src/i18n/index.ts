/*
 * Languages of the website. Adding a language = one more file in this folder (same shape as
 * ro.ts, typed `Content`) + one entry in Lang / LANGS / LANG_INFO / `loaders` below. Legal pages exist
 * only in LEGAL_LANGS (drafts awaiting legal review); other languages link to the English ones.
 */
import { ro, type Content } from "./ro";

export type Lang =
  | "ro"
  | "en"
  | "it"
  | "fr"
  | "es"
  | "de"
  | "pt"
  | "nl"
  | "pl"
  | "cs"
  | "sk"
  | "hu"
  | "bg"
  | "el"
  | "sv"
  | "da"
  | "nb"
  | "fi"
  | "uk"
  | "ru"
  | "tr"
  | "ar"
  | "he"
  | "hi"
  | "id"
  | "vi"
  | "th"
  | "ja"
  | "ko"
  | "zh";
export const LANGS: Lang[] = [
  "ro",
  "en",
  "it",
  "fr",
  "es",
  "de",
  "pt",
  "nl",
  "pl",
  "cs",
  "sk",
  "hu",
  "bg",
  "el",
  "sv",
  "da",
  "nb",
  "fi",
  "uk",
  "ru",
  "tr",
  "ar",
  "he",
  "hi",
  "id",
  "vi",
  "th",
  "ja",
  "ko",
  "zh",
];

export type LegalLang = "ro" | "en";
export const LEGAL_LANGS: LegalLang[] = ["ro", "en"];
export const isLegalLang = (l: Lang): l is LegalLang => l === "ro" || l === "en";

/**
 * Endonym (shown in the switcher), Intl locale, Open Graph locale, BCP 47 tag for the html `lang`
 * attribute and hreflang, and writing direction.
 */
export const LANG_INFO: Record<Lang, { name: string; locale: string; og: string; tag: string; dir: "ltr" | "rtl" }> = {
  ro: { name: "Română", locale: "ro-RO", og: "ro_RO", tag: "ro", dir: "ltr" },
  en: { name: "English", locale: "en-GB", og: "en_GB", tag: "en", dir: "ltr" },
  it: { name: "Italiano", locale: "it-IT", og: "it_IT", tag: "it", dir: "ltr" },
  fr: { name: "Français", locale: "fr-FR", og: "fr_FR", tag: "fr", dir: "ltr" },
  es: { name: "Español", locale: "es-ES", og: "es_ES", tag: "es", dir: "ltr" },
  de: { name: "Deutsch", locale: "de-DE", og: "de_DE", tag: "de", dir: "ltr" },
  pt: { name: "Português", locale: "pt-PT", og: "pt_PT", tag: "pt", dir: "ltr" },
  nl: { name: "Nederlands", locale: "nl-NL", og: "nl_NL", tag: "nl", dir: "ltr" },
  pl: { name: "Polski", locale: "pl-PL", og: "pl_PL", tag: "pl", dir: "ltr" },
  cs: { name: "Čeština", locale: "cs-CZ", og: "cs_CZ", tag: "cs", dir: "ltr" },
  sk: { name: "Slovenčina", locale: "sk-SK", og: "sk_SK", tag: "sk", dir: "ltr" },
  hu: { name: "Magyar", locale: "hu-HU", og: "hu_HU", tag: "hu", dir: "ltr" },
  bg: { name: "Български", locale: "bg-BG", og: "bg_BG", tag: "bg", dir: "ltr" },
  el: { name: "Ελληνικά", locale: "el-GR", og: "el_GR", tag: "el", dir: "ltr" },
  sv: { name: "Svenska", locale: "sv-SE", og: "sv_SE", tag: "sv", dir: "ltr" },
  da: { name: "Dansk", locale: "da-DK", og: "da_DK", tag: "da", dir: "ltr" },
  nb: { name: "Norsk bokmål", locale: "nb-NO", og: "nb_NO", tag: "nb", dir: "ltr" },
  fi: { name: "Suomi", locale: "fi-FI", og: "fi_FI", tag: "fi", dir: "ltr" },
  uk: { name: "Українська", locale: "uk-UA", og: "uk_UA", tag: "uk", dir: "ltr" },
  ru: { name: "Русский", locale: "ru-RU", og: "ru_RU", tag: "ru", dir: "ltr" },
  tr: { name: "Türkçe", locale: "tr-TR", og: "tr_TR", tag: "tr", dir: "ltr" },
  ar: { name: "العربية", locale: "ar", og: "ar_AR", tag: "ar", dir: "rtl" },
  he: { name: "עברית", locale: "he-IL", og: "he_IL", tag: "he", dir: "rtl" },
  hi: { name: "हिन्दी", locale: "hi-IN", og: "hi_IN", tag: "hi", dir: "ltr" },
  id: { name: "Bahasa Indonesia", locale: "id-ID", og: "id_ID", tag: "id", dir: "ltr" },
  vi: { name: "Tiếng Việt", locale: "vi-VN", og: "vi_VN", tag: "vi", dir: "ltr" },
  th: { name: "ไทย", locale: "th-TH", og: "th_TH", tag: "th", dir: "ltr" },
  ja: { name: "日本語", locale: "ja-JP", og: "ja_JP", tag: "ja", dir: "ltr" },
  ko: { name: "한국어", locale: "ko-KR", og: "ko_KR", tag: "ko", dir: "ltr" },
  zh: { name: "简体中文", locale: "zh-CN", og: "zh_CN", tag: "zh-Hans", dir: "ltr" },
};

/**
 * Copy per language. Romanian (the shape) is bundled; every other language is its own chunk,
 * loaded before the page renders (entry-client.tsx in the browser, loadAllContent() at build time),
 * so a visitor downloads only the language of the page. The Record type makes every language
 * declare a loader, and each language file is typed `Content`, so no key can be missing.
 */
const loaders: Record<Exclude<Lang, "ro">, () => Promise<Content>> = {
  en: () => import("./en").then((m) => m.en),
  it: () => import("./it").then((m) => m.it),
  fr: () => import("./fr").then((m) => m.fr),
  es: () => import("./es").then((m) => m.es),
  de: () => import("./de").then((m) => m.de),
  pt: () => import("./pt").then((m) => m.pt),
  nl: () => import("./nl").then((m) => m.nl),
  pl: () => import("./pl").then((m) => m.pl),
  cs: () => import("./cs").then((m) => m.cs),
  sk: () => import("./sk").then((m) => m.sk),
  hu: () => import("./hu").then((m) => m.hu),
  bg: () => import("./bg").then((m) => m.bg),
  el: () => import("./el").then((m) => m.el),
  sv: () => import("./sv").then((m) => m.sv),
  da: () => import("./da").then((m) => m.da),
  nb: () => import("./nb").then((m) => m.nb),
  fi: () => import("./fi").then((m) => m.fi),
  uk: () => import("./uk").then((m) => m.uk),
  ru: () => import("./ru").then((m) => m.ru),
  tr: () => import("./tr").then((m) => m.tr),
  ar: () => import("./ar").then((m) => m.ar),
  he: () => import("./he").then((m) => m.he),
  hi: () => import("./hi").then((m) => m.hi),
  id: () => import("./id").then((m) => m.id),
  vi: () => import("./vi").then((m) => m.vi),
  th: () => import("./th").then((m) => m.th),
  ja: () => import("./ja").then((m) => m.ja),
  ko: () => import("./ko").then((m) => m.ko),
  zh: () => import("./zh").then((m) => m.zh),
};

const loaded: Partial<Record<Lang, Content>> = { ro };

export async function loadContent(lang: Lang): Promise<Content> {
  const done = loaded[lang];
  if (done) return done;
  const c = await loaders[lang as Exclude<Lang, "ro">]();
  loaded[lang] = c;
  return c;
}

export const loadAllContent = () => Promise.all(LANGS.map(loadContent));

/** Copy of a language already loaded with loadContent(). */
export function contentOf(lang: Lang): Content {
  const c = loaded[lang];
  if (!c) throw new Error(`Copy for "${lang}" is not loaded`);
  return c;
}
export type { Content };
export type { P } from "./shared";
