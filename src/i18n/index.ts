/*
 * Languages of the website. Adding a language = one more file in this folder (same shape as
 * ro.ts, typed `Content`) + one entry in LANGS / LANG_INFO / `content` below. Legal pages exist
 * only in LEGAL_LANGS (drafts awaiting legal review); other languages link to the English ones.
 */
import { ro, type Content } from "./ro";
import { en } from "./en";
import { it } from "./it";
import { fr } from "./fr";
import { es } from "./es";
import { de } from "./de";

export type Lang = "ro" | "en" | "it" | "fr" | "es" | "de";
export const LANGS: Lang[] = ["ro", "en", "it", "fr", "es", "de"];

export type LegalLang = "ro" | "en";
export const LEGAL_LANGS: LegalLang[] = ["ro", "en"];
export const isLegalLang = (l: Lang): l is LegalLang => l === "ro" || l === "en";

/** Endonym (shown in the switcher), Intl locale, Open Graph locale. */
export const LANG_INFO: Record<Lang, { name: string; locale: string; og: string }> = {
  ro: { name: "Română", locale: "ro-RO", og: "ro_RO" },
  en: { name: "English", locale: "en-GB", og: "en_GB" },
  it: { name: "Italiano", locale: "it-IT", og: "it_IT" },
  fr: { name: "Français", locale: "fr-FR", og: "fr_FR" },
  es: { name: "Español", locale: "es-ES", og: "es_ES" },
  de: { name: "Deutsch", locale: "de-DE", og: "de_DE" },
};

export const content: Record<Lang, Content> = { ro, en, it, fr, es, de };
export type { Content };
export type { P } from "./shared";
