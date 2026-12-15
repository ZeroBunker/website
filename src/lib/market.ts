/*
 * Live data from the ZeroBunker server's public endpoints (no auth, CORS-readable):
 *   GET {VITE_API_BASE}/v1/platform   → size tiers, periods, max providers per vault, Bitcoin on/off
 *   GET {VITE_API_BASE}/v1/providers  → approved providers with their own prices (provider_public)
 * Read at build time (scripts/prerender.mjs) and again in the browser.
 *
 * Nothing is ever invented: if the list cannot be read, `providers` is null and the page shows a
 * neutral "the current list is shown in the app" state; an empty directory ([]) has its own state;
 * if /v1/platform cannot be read, the platform limits are left out of the copy and the calculator.
 *
 * Formulas mirror server/docs/ARCHITECTURE.md: per provider, staging = ceil(bytes * rate * days / 1e12),
 * archive = ceil(bytes * rate / 1e12), payment = max(min_charge, staging + archive); restore =
 * max(min_charge, ceil(bytes * restore_rate / 1e12)).
 */

export type RestoreTier = "h24" | "d7" | "d30";
export const RESTORE_TIERS: RestoreTier[] = ["h24", "d7", "d30"];
export type PayMethod = "card" | "bitcoin";

export interface Incident {
  id: string;
  occurredAt: string;
  summary: string;
  report: string;
  copiesAffected: number;
  adminNote: string;
}

export interface Provider {
  id: string;
  name: string;
  country: string;
  languages: string[];
  description: string;
  contactEmail: string;
  contactPhone: string;
  stagingRate: number;
  archiveRate: number;
  restoreRates: { tier: RestoreTier; cents: number }[];
  downloadDays: number;
  methods: PayMethod[];
  history: {
    firstVaultAt: string | null;
    sealedBytes: number;
    verificationsDone: number;
    verificationsExpected: number;
    incidents: Incident[];
  };
  approvedAt: string | null;
}

export interface Platform {
  sizeTiersGb: number[];
  periodDays: number[];
  maxProviders: number;
  bitcoinEnabled: boolean;
  minChargeCents: number;
  bitcoinQuoteMinutes: number | null;
  bitcoinConfirmations: number | null;
}

export interface Market {
  /** null = /v1/platform could not be read (limits are then not shown, never guessed). */
  platform: Platform | null;
  /** null = the list could not be read; [] = the directory has no approved providers yet. */
  providers: Provider[] | null;
  source: "api" | "fallback";
}

export const FALLBACK_MARKET: Market = { platform: null, providers: null, source: "fallback" };

export const API_BASE: string = (import.meta.env.VITE_API_BASE || "http://localhost:8080").replace(/\/+$/, "");
export const PLATFORM_URL = `${API_BASE}/v1/platform`;
export const PROVIDERS_URL = `${API_BASE}/v1/providers?sort=price&order=asc`;

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === "object" ? (v as Raw) : {});
const str = (v: unknown): string => (typeof v === "string" ? v : "");
const posInt = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.round(v) : null);
const nonNeg = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);
const intList = (v: unknown): number[] | null => {
  if (!Array.isArray(v)) return null;
  const out = v.map(posInt).filter((x): x is number => x !== null);
  return out.length ? out : null;
};

/** /v1/platform → Platform, or null when the answer lacks the limits the page shows. */
export function normalizePlatform(raw: unknown): Platform | null {
  const r = obj(raw);
  const sizeTiersGb = intList(r.size_tiers_gb);
  const periodDays = intList(r.period_days);
  const max = posInt(r.max_providers_per_vault);
  const min = posInt(r.min_charge_cents);
  if (!sizeTiersGb || !periodDays || !max || !min) return null;
  return {
    sizeTiersGb,
    periodDays,
    maxProviders: max,
    bitcoinEnabled: r.bitcoin_enabled === true,
    minChargeCents: min,
    bitcoinQuoteMinutes: posInt(r.bitcoin_quote_minutes),
    bitcoinConfirmations: posInt(r.bitcoin_confirmations),
  };
}

/** One provider_public → Provider, or null when it lacks a usable price list. */
export function normalizeProvider(raw: unknown): Provider | null {
  const r = obj(raw);
  const pr = obj(r.pricing);
  const id = str(r.id);
  const name = str(r.public_name);
  const staging = posInt(pr.staging_rate_cents_per_tb_day);
  const archive = posInt(pr.archive_rate_cents_per_tb);
  const rr = obj(pr.restore_rates_cents_per_tb);
  const restoreRates = RESTORE_TIERS.map((tier) => ({ tier, cents: posInt(rr[tier]) })).filter(
    (x): x is { tier: RestoreTier; cents: number } => x.cents !== null,
  );
  if (!id || !name || staging === null || archive === null || !restoreRates.length) return null;
  if (r.listed === false) return null;
  const h = obj(r.history);
  const methods = (Array.isArray(r.payment_methods) ? r.payment_methods : []).filter(
    (m): m is PayMethod => m === "card" || m === "bitcoin",
  );
  return {
    id,
    name,
    country: str(r.country).toUpperCase(),
    languages: Array.isArray(r.languages) ? r.languages.filter((x): x is string => typeof x === "string") : [],
    description: str(r.description),
    contactEmail: str(r.contact_email),
    contactPhone: str(r.contact_phone),
    stagingRate: staging,
    archiveRate: archive,
    restoreRates,
    downloadDays: posInt(pr.restore_download_days) ?? 7,
    methods,
    history: {
      firstVaultAt: str(h.first_vault_at) || null,
      sealedBytes: nonNeg(h.sealed_bytes_total),
      verificationsDone: nonNeg(h.verifications_done),
      verificationsExpected: nonNeg(h.verifications_expected),
      incidents: (Array.isArray(h.incidents) ? h.incidents : []).map((x) => {
        const i = obj(x);
        return {
          id: str(i.id),
          occurredAt: str(i.occurred_at),
          summary: str(i.summary),
          report: str(i.report_url_or_text),
          copiesAffected: nonNeg(i.vault_copies_affected),
          adminNote: str(i.admin_note),
        };
      }),
    },
    approvedAt: str(r.approved_at) || null,
  };
}

export function normalizeProviders(raw: unknown): Provider[] {
  const items = obj(raw).items;
  return (Array.isArray(items) ? items : []).map(normalizeProvider).filter((p): p is Provider => p !== null);
}

async function getJson(url: string, timeoutMs: number): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Reads both endpoints. Never throws: a failed provider list gives `providers: null`. */
export async function fetchMarket(timeoutMs = 6000): Promise<Market> {
  const [plat, prov] = await Promise.allSettled([getJson(PLATFORM_URL, timeoutMs), getJson(PROVIDERS_URL, timeoutMs)]);
  const platform = plat.status === "fulfilled" ? normalizePlatform(plat.value) : null;
  if (prov.status !== "fulfilled") return { platform, providers: null, source: "fallback" };
  return { platform, providers: normalizeProviders(prov.value), source: "api" };
}

/** `price` sort of the API: 1 TB kept 30 days in temporary space, then archived. */
export const priceKey = (p: Provider) => p.archiveRate + 30 * p.stagingRate;

const TB = 1e12;
const part = (bytes: number, rate: number) => Math.ceil((bytes * rate) / TB);

export interface ProviderQuote {
  staging: number;
  archive: number;
  total: number;
  restore: { tier: RestoreTier; cents: number }[];
}

export function quoteFor(p: Provider, platform: Platform, sizeGb: number, days: number): ProviderQuote {
  const b = Math.max(0, sizeGb) * 1e9;
  const staging = part(b, p.stagingRate * Math.max(0, days));
  const archive = part(b, p.archiveRate);
  const min = platform.minChargeCents;
  return {
    staging,
    archive,
    total: staging + archive > 0 ? Math.max(min, staging + archive) : 0,
    restore: p.restoreRates.map(({ tier, cents }) => {
      const c = part(b, cents);
      return { tier, cents: c > 0 ? Math.max(min, c) : 0 };
    }),
  };
}

export interface Summary {
  count: number;
  countries: string[];
  minArchive: number;
  minStaging: number;
  minRestore: number;
  card: boolean;
  bitcoin: boolean;
}

export function summarize(list: Provider[]): Summary | null {
  if (!list.length) return null;
  return {
    count: list.length,
    countries: [...new Set(list.map((p) => p.country))].sort(),
    minArchive: Math.min(...list.map((p) => p.archiveRate)),
    minStaging: Math.min(...list.map((p) => p.stagingRate)),
    minRestore: Math.min(...list.flatMap((p) => p.restoreRates.map((r) => r.cents))),
    card: list.some((p) => p.methods.includes("card")),
    bitcoin: list.some((p) => p.methods.includes("bitcoin")),
  };
}
