/* Types and helpers shared by every language file. */

export const NB = "\u00a0";

/** Live facts handed to copy that mentions them (formatted for the page language). */
export interface P {
  /** "list" = live list with providers; "empty" = live list, no approved providers yet; "unavailable" = not readable. */
  listState: "list" | "empty" | "unavailable";
  /** Lowest rates across the live list; null when the list is unavailable or empty. */
  from: { archive: string; staging: string; restore: string } | null;
  providerCount: number;
  countryCount: number;
  /** From /v1/platform; null when it could not be read (then the copy names no number). */
  maxProviders: number | null;
  min: string | null;
  zero: string;
  bitcoinEnabled: boolean | null;
  quoteMinutes: number | null;
  confirmations: number | null;
  /** Licence from src/config/site.ts, e.g. "AGPL-3.0"; null when unset. */
  license: string | null;
}

export const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);
