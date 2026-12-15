import { legalHref, type Content, type Lang, type P } from "../content";
import { ArrowIcon, CodeIcon, EyeIcon, EyeOffIcon, GlobeIcon, KeyIcon, UsersIcon } from "../icons";
import { site } from "../config/site";

/** The three parties of the project and who does what (server/docs/ARCHITECTURE.md). */
export function Roles({ t, p }: { t: Content; p: P }) {
  const r = t.roles;
  const icons = [CodeIcon, GlobeIcon, KeyIcon];
  return (
    <section id={t.ids.roles} className="section section--band" aria-labelledby="roles-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="roles-title">{r.title}</h2>
          <p className="section__intro">{r.intro}</p>
        </header>
        <ol className="roles">
          {r.cards(p).map((c, i) => {
            const Icon = icons[i];
            return (
              <li key={c.title} className="role">
                <span className="fact__icon">
                  <Icon size={20} />
                </span>
                <h3>{c.title}</h3>
                <p className="role__sub">{c.sub}</p>
                <ul className="ticks">
                  {c.does.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="role__not">{c.not}</p>
              </li>
            );
          })}
        </ol>
        <p className="roles__join">
          <a className="textlink" href={`#${t.ids.become}`}>
            {r.join}
            <ArrowIcon size={14} />
          </a>
        </p>
      </div>
    </section>
  );
}

export function HowItWorks({ t, p }: { t: Content; p: P }) {
  return (
    <section id={t.ids.how} className="section" aria-labelledby="how-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="how-title">{t.how.title}</h2>
          <p className="section__intro">{t.how.intro}</p>
        </header>
        <ol className="steps">
          {t.how.steps(p).map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ZeroKnowledge({ t }: { t: Content }) {
  const z = t.zk;
  const icons = [EyeIcon, UsersIcon, EyeOffIcon];
  return (
    <section id={t.ids.zk} className="section section--band" aria-labelledby="zk-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="zk-title">{z.title}</h2>
          <p className="section__intro">{z.intro}</p>
        </header>
        <div className="zk">
          {z.cols.map((col, i) => {
            const Icon = icons[i];
            const last = i === z.cols.length - 1;
            return (
              <div key={col.title} className={`zk__col${last ? " zk__col--strong" : ""}`}>
                <h3>
                  <Icon className={`zk__icon${last ? " zk__icon--accent" : ""}`} />
                  {col.title}
                </h3>
                <ul className={`ticks${last ? " ticks--locked" : ""}`}>
                  {col.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="keynote">
          <KeyIcon className="keynote__icon" />
          <div>
            <h3>{z.keyTitle}</h3>
            <p>{z.key}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Transparency({ t, lang }: { t: Content; lang: Lang }) {
  const x = t.transparency;
  return (
    <section id={t.ids.transparency} className="section section--band" aria-labelledby="tr-title">
      <div className="wrap transparency">
        <div className="transparency__text">
          <h2 id="tr-title">{x.title}</h2>
          {x.paras.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <p>
            <a className="textlink" href={legalHref("terms", lang)}>
              {x.termsLink}
              <ArrowIcon size={14} />
            </a>
          </p>
        </div>
        <div className="transparency__do">
          <h3>{x.doTitle}</h3>
          <ul className="ticks">
            {x.do.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq({ t, p, lang }: { t: Content; p: P; lang: Lang }) {
  return (
    <section id={t.ids.faq} className="section" aria-labelledby="faq-title">
      <div className="wrap faq-wrap">
        <header className="section__head">
          <h2 id="faq-title">{t.faq.title}</h2>
        </header>
        <div className="faq">
          {t.faq.items(p).map((it) => (
            <details key={it.q} className="faq__item">
              <summary>
                <h3>{it.q}</h3>
              </summary>
              <p>
                {it.a}
                {it.terms && (
                  <>
                    {" "}
                    <a href={legalHref("terms", lang)}>{t.faq.termsLink}</a>.
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BecomeProvider({ t }: { t: Content }) {
  const b = t.become;
  return (
    <section id={t.ids.become} className="section" aria-labelledby="become-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="become-title">{b.title}</h2>
          <p className="section__intro">{b.intro}</p>
        </header>
        <div className="become">
          <div className="become__col">
            <h3>{b.needTitle}</h3>
            <ul className="ticks">
              {b.needs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="become__col">
            <h3>{b.howTitle}</h3>
            <ol className="become__steps">
              {b.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="become__note">{b.note}</p>
            <a className="btn btn--secondary" href={`#${t.ids.downloads}`}>
              {b.cta}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Repository links and licence render only when set in src/config/site.ts. */
export function OpenSource({ t }: { t: Content }) {
  const o = t.openSource;
  const { serverRepoUrl, desktopRepoUrl, license } = site.openSource;
  const links = [
    { href: serverRepoUrl, label: o.server },
    { href: desktopRepoUrl, label: o.desktop },
  ].filter((l): l is { href: string; label: string } => !!l.href);
  return (
    <section id={t.ids.openSource} className="section section--tight" aria-labelledby="os-title">
      <div className="wrap">
        <div className="opensource">
          <CodeIcon size={28} className="opensource__icon" />
          <div>
            <h2 id="os-title">{o.title}</h2>
            <p>{o.text}</p>
            {(links.length > 0 || license) && (
              <p className="opensource__links">
                {links.map((l) => (
                  <a key={l.href} className="textlink" href={l.href} rel="noopener">
                    {l.label}
                    <ArrowIcon size={14} />
                  </a>
                ))}
                {license && <span className="opensource__license">{o.license(license)}</span>}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
