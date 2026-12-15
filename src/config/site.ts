/*
 * Everything the owner has to fill in lives in this one file.
 *
 * Values marked PLACEHOLDER are not real yet. A `null` URL or fact is never rendered as a
 * link: download and store buttons show "în curând / coming soon", missing company details are
 * left out of the footer, and the Terms page prints "[de completat: …]" / "[to be completed: …]".
 *
 * The API base for live prices is NOT here: it is the build-time env var VITE_API_BASE
 * (default http://localhost:8080). See src/lib/pricing.ts.
 */

export type DesktopPlatform = "macos" | "windows" | "linux";
export type StoreId = "macAppStore" | "microsoftStore" | "googlePlay" | "appStore";

export interface SiteConfig {
  /** Public origin of this website, no trailing slash. Used for canonical URLs, Open Graph, sitemap. */
  siteUrl: string;
  company: {
    /** Legal name of the operator, e.g. "Exemplu SRL". */
    legalName: string | null;
    /** Registered address, one line. */
    address: string | null;
    /** Registration numbers (CUI / Reg. Com.), one line. */
    registration: string | null;
    /** Public contact e-mail. */
    email: string | null;
  };
  /** Facts used by the Terms and Conditions page (src/terms.ts). Missing ones render as "[de completat: …]". */
  terms: {
    /** Shows the "draft pending legal review" note at the top of the terms. Set to false after review. */
    draftNotice: boolean;
    /** Date the terms take effect, as it should be printed, e.g. "1 februarie 2027". */
    effectiveDate: string | null;
    /** Notice given before the service is discontinued, as printed, e.g. "90 de zile" / "90 days". */
    discontinuationNotice: { ro: string; en: string } | null;
    /** Governing law, e.g. "legea română" / "Romanian law". */
    governingLaw: { ro: string; en: string } | null;
    /** Competent courts, e.g. "instanțele din București" / "the courts of Bucharest". */
    jurisdiction: { ro: string; en: string } | null;
  };
  /** Facts used by the Privacy Policy page (src/privacy.ts). Missing ones render as "[de completat: …]". */
  privacy: {
    /** Shows the "draft pending legal review" note at the top of the policy. Set to false after review. */
    draftNotice: boolean;
    effectiveDate: string | null;
    /** Data protection officer contact, if one is designated. */
    dpo: string | null;
    /** Minimum age to use the service, as printed, e.g. "16 ani" / "16". */
    minimumAge: { ro: string; en: string } | null;
    /** The platform's own service providers (name and country), e.g. "Exemplu Cloud SRL (România)".
     *  Storage providers are NOT listed here: they are the independent providers customers choose. */
    providers: {
      hosting: string | null;
      email: string | null;
      /** Esplora service the server queries for Bitcoin payment addresses (ESPLORA_URL). */
      bitcoinExplorer: string | null;
      /** Service the server reads the BTC/EUR rate from (BTC_RATE_URL); receives no personal data. */
      bitcoinRate: string | null;
    };
    /** Where the platform's own servers and database are located; transfers outside the EEA, if any. */
    dataLocation: { ro: string; en: string } | null;
    retention: {
      /** How long account data is kept after the account is closed. */
      account: { ro: string; en: string } | null;
      /** How long payment and invoice records are kept (accounting law). */
      payments: { ro: string; en: string } | null;
      /** How long server logs are kept. */
      logs: { ro: string; en: string } | null;
      /** How long the staff audit log is kept. */
      auditLog: { ro: string; en: string } | null;
    };
  };
  /** Open-source repositories and licence. Each renders only when set. */
  openSource: { serverRepoUrl: string | null; desktopRepoUrl: string | null; websiteRepoUrl: string | null; license: string | null };
  /** Direct desktop downloads (installer URLs or a release page). */
  downloads: Record<DesktopPlatform, string | null>;
  /** Store listings. Rendered as neutral buttons with the store name, no official badge artwork. */
  stores: Record<StoreId, string | null>;
}

export const site: SiteConfig = {
  // PLACEHOLDER: the real public domain of the website.
  siteUrl: "https://zerobunker.eu",

  company: {
    legalName: null, // PLACEHOLDER
    address: null, // PLACEHOLDER
    registration: null, // PLACEHOLDER
    email: null, // PLACEHOLDER
  },

  terms: {
    draftNotice: true, // set to false once a lawyer has reviewed src/terms.ts
    effectiveDate: null, // PLACEHOLDER
    discontinuationNotice: null, // PLACEHOLDER
    governingLaw: null, // PLACEHOLDER
    jurisdiction: null, // PLACEHOLDER
  },

  privacy: {
    draftNotice: true, // set to false once a lawyer has reviewed src/privacy.ts
    effectiveDate: null, // PLACEHOLDER
    dpo: null, // PLACEHOLDER (if no DPO is designated, remove that line from src/privacy.ts)
    minimumAge: null, // PLACEHOLDER
    providers: {
      hosting: null, // PLACEHOLDER
      email: null, // PLACEHOLDER (SMTP provider)
      bitcoinExplorer: null, // PLACEHOLDER (e.g. the Esplora instance in ESPLORA_URL)
      bitcoinRate: null, // PLACEHOLDER (the rate source in BTC_RATE_URL)
    },
    dataLocation: null, // PLACEHOLDER
    retention: {
      account: null, // PLACEHOLDER
      payments: null, // PLACEHOLDER
      logs: null, // PLACEHOLDER
      auditLog: null, // PLACEHOLDER
    },
  },

  openSource: {
    serverRepoUrl: "https://github.com/ZeroBunker/backend",
    desktopRepoUrl: "https://github.com/ZeroBunker/ZeroBunker",
    websiteRepoUrl: "https://github.com/ZeroBunker/website",
    license: "AGPL-3.0",
  },

  downloads: {
    // GitHub Releases of the desktop app (installers for macOS Apple Silicon + Intel, Windows, Linux; not code-signed yet).
    macos: "https://github.com/ZeroBunker/ZeroBunker/releases/latest",
    windows: "https://github.com/ZeroBunker/ZeroBunker/releases/latest",
    linux: "https://github.com/ZeroBunker/ZeroBunker/releases/latest",
  },

  stores: {
    macAppStore: null, // PLACEHOLDER
    microsoftStore: null, // PLACEHOLDER
    googlePlay: null, // PLACEHOLDER
    appStore: null, // PLACEHOLDER
  },
};
