import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Content, Lang, P } from "../content";
import { priceKey, quoteFor, type Platform, type Provider } from "../lib/market";
import { countryName, eur, size as fmtSize } from "../lib/format";

// Same bounds the API accepts when creating a vault (server/docs/ARCHITECTURE.md).
const SIZE_MAX_GB = 1_000_000;
const DAYS_MAX = 365;

const clampInt = (raw: string, max: number) => {
  const n = Math.floor(Number(raw));
  return Number.isFinite(n) && n >= 1 ? Math.min(n, max) : null;
};

interface Props {
  t: Content;
  p: P;
  lang: Lang;
  platform: Platform;
  providers: Provider[];
}

/** Size, upload days and 1..max providers from the live list → one payment per provider now, restore later. */
export function Calculator({ t, p, lang, platform, providers }: Props) {
  const c = t.calc;
  const id = useId();
  const byPrice = useMemo(() => [...providers].sort((a, b) => priceKey(a) - priceKey(b)), [providers]);
  const defaultSize = platform.sizeTiersGb.includes(1000) ? 1000 : platform.sizeTiersGb[0];
  const [sizeRaw, setSizeRaw] = useState(String(defaultSize));
  const [daysRaw, setDaysRaw] = useState(String(platform.periodDays[0]));
  const [picked, setPicked] = useState<string[]>(() => (byPrice[0] ? [byPrice[0].id] : []));

  // The list refreshes live. A chosen provider that leaves the directory is dropped from the
  // calculation, with a short notice naming it; other choices (size, days, providers) are kept.
  const names = useRef(new Map<string, string>());
  for (const x of providers) names.current.set(x.id, x.name);
  const [dropped, setDropped] = useState<string[]>([]);
  useEffect(() => {
    const gone = picked.filter((pid) => !providers.some((x) => x.id === pid));
    if (!gone.length) return;
    setDropped(gone.map((pid) => names.current.get(pid) ?? pid));
    const kept = picked.filter((pid) => !gone.includes(pid));
    setPicked(kept.length ? kept : byPrice[0] ? [byPrice[0].id] : []);
  }, [providers, picked, byPrice]);

  const chosen = picked.map((pid) => providers.find((x) => x.id === pid)).filter((x): x is Provider => !!x);
  const sizeGb = clampInt(sizeRaw, SIZE_MAX_GB);
  const days = clampInt(daysRaw, DAYS_MAX);
  const valid = sizeGb !== null && days !== null && chosen.length > 0;
  const sizeLabel = sizeGb ? fmtSize(sizeGb, lang) : "—";
  const money = (cents: number) => (valid ? eur(cents, lang, { forceDecimals: true }) : "—");
  const quotes = chosen.map((x) => ({ x, q: quoteFor(x, platform, sizeGb ?? 0, days ?? 0) }));
  const total = quotes.reduce((s, { q }) => s + q.total, 0);

  const label = (x: Provider) => `${x.name} (${countryName(x.country, lang)}) — ${eur(x.archiveRate, lang)}/TB`;
  const nextUnpicked = () => {
    const used = new Set(chosen.map((x) => x.id));
    const countries = new Set(chosen.map((x) => x.country));
    return byPrice.find((x) => !used.has(x.id) && !countries.has(x.country)) ?? byPrice.find((x) => !used.has(x.id));
  };
  const setAt = (i: number, pid: string) => setPicked(chosen.map((x, j) => (j === i ? pid : x.id)));
  const removeAt = (i: number) => setPicked(chosen.filter((_, j) => j !== i).map((x) => x.id));
  const add = () => {
    const n = nextUnpicked();
    if (n) setPicked([...chosen.map((x) => x.id), n.id]);
  };
  const max = Math.min(platform.maxProviders, providers.length);

  return (
    <div className="calc" aria-labelledby={`${id}-title`}>
      <div className="calc__head">
        <h3 id={`${id}-title`}>{c.title}</h3>
        <p>{c.intro(p)}</p>
      </div>

      <form className="calc__form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>{c.size}</legend>
          <div className="chips">
            {platform.sizeTiersGb.map((gb) => (
              <button key={gb} type="button" className="chip" aria-pressed={sizeGb === gb} onClick={() => setSizeRaw(String(gb))}>
                {fmtSize(gb, lang)}
              </button>
            ))}
          </div>
          <label className="num">
            <span className="num__label">{c.sizeCustom}</span>
            <span className="num__box">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={SIZE_MAX_GB}
                step={1}
                value={sizeRaw}
                aria-invalid={sizeGb === null}
                onChange={(e) => setSizeRaw(e.target.value)}
              />
              <span className="num__unit" aria-hidden="true">
                {c.gb}
              </span>
            </span>
          </label>
        </fieldset>

        <fieldset>
          <legend>{c.days}</legend>
          <div className="chips">
            {platform.periodDays.map((d) => (
              <button key={d} type="button" className="chip" aria-pressed={days === d} onClick={() => setDaysRaw(String(d))}>
                {c.daysUnit(d)}
              </button>
            ))}
          </div>
          <label className="num">
            <span className="num__label">{c.daysCustom}</span>
            <span className="num__box">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={DAYS_MAX}
                step={1}
                value={daysRaw}
                aria-invalid={days === null}
                onChange={(e) => setDaysRaw(e.target.value)}
              />
            </span>
          </label>
        </fieldset>

        <fieldset>
          <legend>{c.providers}</legend>
          <div className="pick">
            {chosen.map((x, i) => (
              <div key={x.id} className="pick__row">
                <label className="sr-only" htmlFor={`${id}-p${i}`}>
                  {c.providerN(i + 1)}
                </label>
                <select id={`${id}-p${i}`} className="select" value={x.id} onChange={(e) => setAt(i, e.target.value)}>
                  {byPrice
                    .filter((o) => o.id === x.id || !chosen.some((ch) => ch.id === o.id))
                    .map((o) => (
                      <option key={o.id} value={o.id}>
                        {label(o)}
                      </option>
                    ))}
                </select>
                {chosen.length > 1 && (
                  <button type="button" className="pick__remove" onClick={() => removeAt(i)}>
                    {c.remove}
                    <span className="sr-only"> {x.name}</span>
                  </button>
                )}
              </div>
            ))}
            {chosen.length < max && (
              <button type="button" className="chip pick__add" onClick={add}>
                + {c.add}
              </button>
            )}
          </div>
        </fieldset>
      </form>

      <div className="calc__out" aria-live="polite">
        {dropped.length > 0 && (
          <p className="calc__dropped" role="status">
            {c.dropped(dropped.join(", "))}
            <button type="button" className="calc__dismiss" onClick={() => setDropped([])} aria-label={c.remove}>
              ×
            </button>
          </p>
        )}
        <div className="bill">
          <h4>{c.nowTitle}</h4>
          {quotes.map(({ x, q }) => {
            const minApplied = valid && q.staging + q.archive < platform.minChargeCents;
            return (
              <dl key={x.id} className="bill__group">
                <div className="bill__provider">
                  <dt>{c.payTo(x.name)}</dt>
                  <dd>{money(q.total)}</dd>
                </div>
                <div>
                  <dt>{c.stagingLine(sizeLabel, days ? c.daysUnit(days) : "—")}</dt>
                  <dd>{money(q.staging)}</dd>
                </div>
                <div>
                  <dt>
                    {c.archiveLine(sizeLabel)}
                    {minApplied && p.min && <span className="bill__min"> · {c.minApplied(p.min)}</span>}
                  </dt>
                  <dd>{money(q.archive)}</dd>
                </div>
              </dl>
            );
          })}
          <dl>
            <div className="bill__total">
              <dt>{c.total}</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
        </div>

        <div className="bill bill--quiet">
          <h4>{c.storeTitle}</h4>
          <dl>
            <div>
              <dt>{c.storeLine}</dt>
              <dd>{eur(0, lang, { forceDecimals: true })}</dd>
            </div>
          </dl>
        </div>

        <div className="bill">
          <h4>{c.laterTitle}</h4>
          <dl>
            {quotes.flatMap(({ x, q }) =>
              q.restore.map((r) => (
                <div key={`${x.id}-${r.tier}`}>
                  <dt>
                    {c.restoreLine(x.name)}
                    <span className="bill__tier"> · {t.market.tierLong[r.tier]}</span>
                  </dt>
                  <dd>{money(r.cents)}</dd>
                </div>
              )),
            )}
          </dl>
          <p className="bill__note">{c.laterNote}</p>
        </div>
      </div>
    </div>
  );
}
