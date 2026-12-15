import { useEffect, useMemo, useState } from "react";
import { content, type Lang, type P, type Page } from "./content";
import { fetchMarket, summarize, type Market as MarketData } from "./lib/market";
import { eur } from "./lib/format";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks, Roles, ZeroKnowledge, Transparency, Faq, BecomeProvider, OpenSource } from "./components/Sections";
import { Market } from "./components/Market";
import { LegalPage } from "./components/LegalPage";
import { termsDoc } from "./terms";
import { privacyDoc } from "./privacy";
import { site } from "./config/site";
import { Downloads } from "./components/Downloads";
import { Footer } from "./components/Footer";

export interface AppProps {
  lang: Lang;
  page: Page;
  /** Provider list and platform settings baked into the HTML at build time; refreshed on load. */
  initialMarket: MarketData;
  year: number;
}

export function App({ lang, page, initialMarket, year }: AppProps) {
  const [market, setMarket] = useState<MarketData>(initialMarket);
  const t = content[lang];

  useEffect(() => {
    if (page !== "home") return;
    let alive = true;
    fetchMarket().then((live) => {
      // A failed refresh never replaces a list that is already shown.
      if (alive) setMarket((prev) => (live.providers !== null || prev.providers === null ? live : prev));
    });
    return () => {
      alive = false;
    };
  }, [page]);

  const p: P = useMemo(() => {
    const s = market.providers ? summarize(market.providers) : null;
    const pl = market.platform;
    return {
      listState: market.providers === null ? "unavailable" : market.providers.length === 0 ? "empty" : "list",
      license: site.openSource.license,
      from: s
        ? {
            archive: eur(s.minArchive, lang),
            staging: eur(s.minStaging, lang, { forceDecimals: true }),
            restore: eur(s.minRestore, lang),
          }
        : null,
      providerCount: s?.count ?? 0,
      countryCount: s?.countries.length ?? 0,
      maxProviders: pl?.maxProviders ?? null,
      min: pl ? eur(pl.minChargeCents, lang, { forceDecimals: true }) : null,
      zero: eur(0, lang),
      bitcoinEnabled: pl?.bitcoinEnabled ?? null,
      quoteMinutes: pl?.bitcoinQuoteMinutes ?? null,
      confirmations: pl?.bitcoinConfirmations ?? null,
    };
  }, [market, lang]);

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} page={page} t={t} />
      <main id="main" tabIndex={-1} data-market-source={page === "home" ? market.source : undefined}>
        {page === "terms" ? (
          <LegalPage t={t} lang={lang} doc={termsDoc(lang, p)} draft={site.terms.draftNotice} />
        ) : page === "privacy" ? (
          <LegalPage t={t} lang={lang} doc={privacyDoc(lang, p)} draft={site.privacy.draftNotice} />
        ) : (
          <>
            <Hero t={t} p={p} />
            <Roles t={t} p={p} />
            <HowItWorks t={t} p={p} />
            <ZeroKnowledge t={t} />
            <Market t={t} p={p} lang={lang} market={market} />
            <Transparency t={t} lang={lang} />
            <BecomeProvider t={t} />
            <OpenSource t={t} />
            <Downloads t={t} />
            <Faq t={t} p={p} lang={lang} />
          </>
        )}
      </main>
      <Footer t={t} lang={lang} page={page} year={year} />
    </>
  );
}
