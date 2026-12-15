import type { Content, P } from "../content";
import { ArrowIcon, CodeIcon, CoinIcon, DocIcon, GlobeIcon, KeyIcon, TapeIcon } from "../icons";

export function Hero({ t, p }: { t: Content; p: P }) {
  const c = t.hero.card;
  const factIcons = [GlobeIcon, KeyIcon, TapeIcon, CoinIcon, DocIcon, CodeIcon];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 id="hero-title">{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <p className="lead lead--2">{t.hero.lead2(p)}</p>
          <div className="cta-row">
            <a className="btn btn--primary" href={`#${t.ids.downloads}`}>
              {t.hero.ctaDownload}
            </a>
            <a className="btn btn--secondary" href={`#${t.ids.providers}`}>
              {t.hero.ctaProviders}
              <ArrowIcon />
            </a>
          </div>
          {t.hero.status(p) && (
            <p className={`hero__status${p.listState === "list" ? " hero__status--live" : ""}`}>
              <span className="hero__dot" aria-hidden="true" />
              {t.hero.status(p)}{" "}
              <a href={`#${t.ids.providers}`}>{t.hero.statusLink}</a>
            </p>
          )}
        </div>

        <div className="receipt" aria-labelledby="receipt-title">
          <h2 id="receipt-title" className="receipt__title">
            {c.title}
          </h2>
          <dl className="receipt__rows">
            <div className="receipt__row">
              <dt>
                <span className="receipt__step">1</span>
                <span>
                  {c.inLabel}
                  <small>{c.inNote}</small>
                </span>
              </dt>
              {p.from && (
                <dd>
                  <span className="receipt__from">{c.from} </span>
                  <strong>{p.from.archive}</strong> {c.perTb}
                </dd>
              )}
            </div>
            <div className="receipt__row receipt__row--zero">
              <dt>
                <span className="receipt__step receipt__step--idle" aria-hidden="true">
                  ·
                </span>
                <span>
                  {c.storeLabel}
                  <small>{c.storeNote}</small>
                </span>
              </dt>
              <dd>
                <strong>{p.zero}</strong> {c.perMonth}
              </dd>
            </div>
            <div className="receipt__row">
              <dt>
                <span className="receipt__step">2</span>
                <span>
                  {c.outLabel}
                  <small>{c.outNote}</small>
                </span>
              </dt>
              {p.from && (
                <dd>
                  <span className="receipt__from">{c.from} </span>
                  <strong>{p.from.restore}</strong> {c.perTb}
                </dd>
              )}
            </div>
          </dl>
          <p className="receipt__foot">
            {c.foot(p)} <strong className="receipt__nofee">{c.noFee}</strong>
          </p>
        </div>
      </div>

      <div className="wrap">
        <h2 className="facts__title">{t.benefitsTitle}</h2>
        <ul className="facts">
          {t.facts(p).map((f, i) => {
            const Icon = factIcons[i];
            return (
              <li key={f.title} className="fact">
                <span className="fact__icon">
                  <Icon size={20} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
