import { VaultIcon } from "../vendor/ui-icons";
import { LANGS, LANG_INFO, PATHS, isLegalLang, legalHref, routeOf, type Content, type Lang, type Page } from "../content";
import { site } from "../config/site";

export function Footer({ t, lang, page, year }: { t: Content; lang: Lang; page: Page; year: number }) {
  const f = t.footer;
  const { company, openSource: os } = site;
  const repos = [
    { href: os.serverRepoUrl, label: f.repoServer },
    { href: os.desktopRepoUrl, label: f.repoDesktop },
    { href: os.websiteRepoUrl, label: f.repoWebsite },
  ].filter((r): r is { href: string; label: string } => !!r.href);
  const companyLines = [company.legalName, company.address, company.registration].filter((x): x is string => !!x);

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div>
          <a className="brand" href={PATHS[lang]}>
            <VaultIcon size={20} strokeWidth={2} className="brand__mark" />
            <span className="brand__name">ZeroBunker</span>
          </a>
          <p className="site-footer__tag">{f.tagline}</p>
        </div>

        <div className="site-footer__cols">
          {companyLines.length > 0 && (
            <div>
              <h2 className="site-footer__h">{f.operator}</h2>
              {companyLines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          )}
          {repos.length > 0 && (
            <div>
              <h2 className="site-footer__h">{f.openSource}</h2>
              <ul className="site-footer__list">
                {repos.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} rel="noopener">
                      {r.label}
                    </a>
                  </li>
                ))}
                {os.license && <li>{f.license(os.license)}</li>}
              </ul>
            </div>
          )}
          {company.email && (
            <div>
              <h2 className="site-footer__h">{f.contact}</h2>
              <p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
            </div>
          )}
          <div>
            <h2 className="site-footer__h">{f.legal}</h2>
            <ul className="site-footer__list">
              <li>
                <a href={legalHref("terms", lang)} hrefLang={isLegalLang(lang) ? undefined : "en"} aria-current={page === "terms" ? "page" : undefined}>
                  {f.terms}
                </a>
              </li>
              <li>
                <a href={legalHref("privacy", lang)} hrefLang={isLegalLang(lang) ? undefined : "en"} aria-current={page === "privacy" ? "page" : undefined}>
                  {f.privacy}
                </a>
              </li>
            </ul>
            {f.legalNote && <p className="site-footer__note">{f.legalNote}</p>}
          </div>
          <div>
            <h2 className="site-footer__h">{t.langSwitch.label}</h2>
            <ul className="site-footer__list">
              {LANGS.map((l) => (
                <li key={l}>
                  <a href={routeOf(page, l) ?? PATHS[l]} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>
                    {LANG_INFO[l].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="site-footer__bottom">
          <p>© {year} ZeroBunker</p>
        </div>
      </div>
    </footer>
  );
}
