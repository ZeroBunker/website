import type { Lang } from "../content";

const NBSP = "\u00a0";

const locale = (lang: Lang) => (lang === "en" ? "en-GB" : "ro-RO");

/** Cents → "25 €" / "0,50 €" (ro), "€25" / "€0.50" (en). Whole euros drop the decimals. */
export function eur(cents: number, lang: Lang, opts: { forceDecimals?: boolean } = {}): string {
  const v = cents / 100;
  const whole = Number.isInteger(v) && !opts.forceDecimals;
  const n = new Intl.NumberFormat(locale(lang), {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(v);
  return lang === "en" ? `€${n}` : `${n}${NBSP}€`;
}

export function num(v: number, lang: Lang, maxDigits = 2): string {
  return new Intl.NumberFormat(locale(lang), { maximumFractionDigits: maxDigits }).format(v);
}

/** 250 → "250 GB", 1000 → "1 TB", 1500 → "1,5 TB". Decimal units, as in the app. */
export function size(gb: number, lang: Lang): string {
  if (gb >= 1000) return `${num(gb / 1000, lang)}${NBSP}TB`;
  return `${num(gb, lang)}${NBSP}GB`;
}

/** "RO" → "România" / "Romania". Falls back to the code. */
export function countryName(code: string, lang: Lang): string {
  try {
    return new Intl.DisplayNames([locale(lang)], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** "2026-12-15T…" → "decembrie 2026" / "December 2026". */
export function monthYear(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat(locale(lang), { month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}

/** Bytes → "1,2 TB", "350 GB", "12 MB". */
export function bytes(b: number, lang: Lang): string {
  if (b >= 1e12) return `${num(b / 1e12, lang, 1)}${NBSP}TB`;
  if (b >= 1e9) return `${num(b / 1e9, lang, 0)}${NBSP}GB`;
  if (b >= 1e6) return `${num(b / 1e6, lang, 0)}${NBSP}MB`;
  return `${num(Math.max(1, b / 1e3), lang, 0)}${NBSP}KB`;
}
