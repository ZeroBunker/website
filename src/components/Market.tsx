import { useMemo, useState } from "react";
import type { Content, Lang, P } from "../content";
import { priceKey, type Market as MarketData, type Provider } from "../lib/market";
import { bytes, clock, countryName, eur, locale, monthYear } from "../lib/format";
import { Calculator } from "./Calculator";
import { ArrowIcon, GlobeIcon } from "../icons";

type Sort = "price" | "name" | "country";
const COLLAPSED = 8;

interface Props {
  t: Content;
  p: P;
  lang: Lang;
  market: MarketData;
  /** Last successful read in this browser (null before the first one, e.g. in the prerendered HTML). */
  updatedAt?: Date | null;
  /** The latest refresh failed; the list shown is the last good one. */
  failing?: boolean;
}

/** "Providers and pricing": live summary, provider table, calculator; neutral state without a list. */
export function Market({ t, p, lang, market, updatedAt = null, failing = false }: Props) {
  const m = t.market;
  const list = market.providers;
  // The calculator needs both the live list and the platform limits; it is never fed guessed values.
  const hasCalc = !!(list && list.length > 0 && market.platform);

  return (
    <section id={t.ids.providers} className="section" aria-labelledby="market-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="market-title">{m.title}</h2>
          <p className="section__intro">{m.intro}</p>
        </header>

        {list !== null && <LiveStamp t={t} lang={lang} updatedAt={updatedAt} failing={failing} />}

        {list === null ? (
          <div className="market-empty" role="note">
            <h3>{m.unavailableTitle}</h3>
            <p>{m.unavailable}</p>
          </div>
        ) : list.length === 0 ? (
          <div className="market-empty market-empty--directory" role="note">
            <span className="market-empty__icon" aria-hidden="true">
              <GlobeIcon size={24} />
            </span>
            <div>
              <h3>{m.emptyTitle}</h3>
              <p>{m.empty}</p>
              <p>
                <a className="btn btn--secondary" href={`#${t.ids.become}`}>
                  {m.emptyCta}
                  <ArrowIcon size={14} />
                </a>
              </p>
            </div>
          </div>
        ) : (
          <>
            <Summary t={t} p={p} lang={lang} list={list} />
            <ProviderTable t={t} lang={lang} list={list} />
          </>
        )}

        <div className={`pricing-detail${hasCalc ? "" : " pricing-detail--solo"}`}>
          <ul className="rules">
            {m.rules(p).map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {hasCalc && market.platform && list && <Calculator t={t} p={p} lang={lang} platform={market.platform} providers={list} />}
        </div>
        <p className="fineprint">{m.sameAsApp}</p>
      </div>
    </section>
  );
}

/** Discreet live indicator: when the list was last read in this browser, or that a refresh failed. */
function LiveStamp({ t, lang, updatedAt, failing }: { t: Content; lang: Lang; updatedAt: Date | null; failing: boolean }) {
  const l = t.market.live;
  if (!updatedAt) return <p className="livestamp" aria-hidden="true" />; // keeps the space; nothing to say yet
  return (
    <p className={`livestamp${failing ? " livestamp--stale" : ""}`} title={l.label}>
      <span className="livestamp__dot" aria-hidden="true" />
      {failing ? l.stale(clock(updatedAt, lang)) : l.updated(clock(updatedAt, lang))}
    </p>
  );
}

function Summary({ t, p, lang, list }: { t: Content; p: P; lang: Lang; list: Provider[] }) {
  const m = t.market;
  if (!p.from) return null;
  const countries = [...new Set(list.map((x) => x.country))].map((c) => countryName(c, lang)).sort((a, b) => a.localeCompare(b, lang));
  return (
    <div className="summary">
      <p className="summary__count">
        <strong>{m.summary(p.providerCount, p.countryCount)}</strong>
        <span className="summary__countries">{countries.join(" · ")}</span>
      </p>
      <dl className="summary__rates">
        <div>
          <dt>{m.fromArchive}</dt>
          <dd>
            <span className="summary__from">{m.from}</span> <strong>{p.from.archive}</strong> {m.perTb}
          </dd>
        </div>
        <div>
          <dt>{m.fromStaging}</dt>
          <dd>
            <span className="summary__from">{m.from}</span> <strong>{p.from.staging}</strong> {m.perTbDay}
          </dd>
        </div>
        <div>
          <dt>{m.fromRestore}</dt>
          <dd>
            <span className="summary__from">{m.from}</span> <strong>{p.from.restore}</strong> {m.perTb}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function ProviderTable({ t, lang, list }: { t: Content; lang: Lang; list: Provider[] }) {
  const m = t.market;
  const [sort, setSort] = useState<Sort>("price");
  const [all, setAll] = useState(false);

  const sorted = useMemo(() => {
    const out = [...list];
    if (sort === "price") out.sort((a, b) => priceKey(a) - priceKey(b));
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name, lang));
    if (sort === "country") out.sort((a, b) => countryName(a.country, lang).localeCompare(countryName(b.country, lang), lang) || priceKey(a) - priceKey(b));
    return out;
  }, [list, sort, lang]);
  const shown = all || sorted.length <= COLLAPSED + 2 ? sorted : sorted.slice(0, COLLAPSED);

  return (
    <div className="providers">
      <div className="providers__bar">
        <span className="providers__sortlabel" id="sort-label">
          {m.sortLabel}
        </span>
        <div className="seg-mini" role="group" aria-labelledby="sort-label">
          {(["price", "name", "country"] as Sort[]).map((s) => (
            <button key={s} type="button" className="seg-mini__btn" aria-pressed={sort === s} onClick={() => setSort(s)}>
              {m.sort[s]}
            </button>
          ))}
        </div>
      </div>

      <table className="ptable">
        <thead>
          <tr>
            <th scope="col">{m.cols.provider}</th>
            <th scope="col">{m.cols.archive}</th>
            <th scope="col">{m.cols.staging}</th>
            <th scope="col">{m.cols.restore}</th>
            <th scope="col">{m.cols.methods}</th>
            <th scope="col">{m.cols.history}</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((x) => (
            <ProviderRow key={x.id} t={t} lang={lang} x={x} />
          ))}
        </tbody>
      </table>

      {sorted.length > COLLAPSED + 2 && (
        <button type="button" className="btn btn--secondary providers__more" onClick={() => setAll((a) => !a)}>
          {all ? m.showLess : m.showAll(sorted.length)}
        </button>
      )}
    </div>
  );
}

function ProviderRow({ t, lang, x }: { t: Content; lang: Lang; x: Provider }) {
  const m = t.market;
  const h = x.history;
  const langs = x.languages.map((l) => {
    try {
      return new Intl.DisplayNames([locale(lang)], { type: "language" }).of(l) ?? l;
    } catch {
      return l;
    }
  });
  return (
    <tr>
      <th scope="row" data-label={m.cols.provider}>
        <span className="ptable__name">{x.name}</span>
        <span className="ptable__country">{countryName(x.country, lang)}</span>
        <details className="ptable__details">
          <summary>{m.details}</summary>
          <div className="ptable__more">
            {x.description && <p>{x.description}</p>}
            {langs.length > 0 && (
              <p>
                <span className="muted">{m.languages}:</span> {langs.join(", ")}
              </p>
            )}
            {(x.contactEmail || x.contactPhone) && (
              <p>
                <span className="muted">{m.contact}:</span>{" "}
                {[x.contactEmail, x.contactPhone].filter(Boolean).join(" · ")}
              </p>
            )}
            <p>{m.downloadDays(x.downloadDays)}</p>
            {h.incidents.length > 0 && (
              <div className="incidents">
                <h4>{m.incidentsTitle}</h4>
                <ul>
                  {h.incidents.map((i) => (
                    <li key={i.id}>
                      <strong>{i.summary}</strong>{" "}
                      <span className="muted">
                        {monthYear(i.occurredAt, lang)} · {m.copiesAffected(i.copiesAffected)}
                      </span>
                      {i.report && <p className="incidents__report">{i.report}</p>}
                      {i.adminNote && (
                        <p className="incidents__note">
                          {m.adminNote}: {i.adminNote}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </details>
      </th>
      <td data-label={m.cols.archive}>
        <span className="ptable__price">{eur(x.archiveRate, lang)}</span> <span className="muted">{m.perTb}</span>
      </td>
      <td data-label={m.cols.staging}>
        <span className="ptable__price">{eur(x.stagingRate, lang, { forceDecimals: true })}</span>{" "}
        <span className="muted">{m.perTbDay}</span>
      </td>
      <td data-label={m.cols.restore}>
        <ul className="ptable__tiers">
          {x.restoreRates.map((r) => (
            <li key={r.tier}>
              <span className="ptable__price">{eur(r.cents, lang)}</span> <span className="muted">{m.perTb}</span>{" "}
              <span className="ptable__tier">{m.tier[r.tier]}</span>
            </li>
          ))}
        </ul>
      </td>
      <td data-label={m.cols.methods}>
        <span className="ptable__methods">
          {x.methods.map((k) => (
            <span key={k} className="tag">
              {m.method[k]}
            </span>
          ))}
        </span>
      </td>
      <td data-label={m.cols.history} className="ptable__history">
        <span>{x.approvedAt ? m.since(monthYear(x.approvedAt, lang)) : ""}</span>
        <span>{h.sealedBytes > 0 ? m.sealed(bytes(h.sealedBytes, lang)) : m.newProvider}</span>
        <span>{m.verifications(h.verificationsDone, h.verificationsExpected)}</span>
        <span className={h.incidents.length ? "ptable__incidents" : undefined}>{m.incidents(h.incidents.length)}</span>
      </td>
    </tr>
  );
}
