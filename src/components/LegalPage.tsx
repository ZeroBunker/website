import type { ReactNode } from "react";
import { PATHS, legalHref, type Content, type Lang } from "../content";
import type { LegalDoc } from "../terms";
import { BackIcon } from "../vendor/ui-icons";

/** Renders text, turning {{terms}} / {{privacy}} into links to those pages. */
function rich(text: string, t: Content, lang: Lang): ReactNode {
  const parts = text.split(/(\{\{(?:terms|privacy)\}\})/);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    const m = part.match(/^\{\{(terms|privacy)\}\}$/);
    if (!m) return part;
    const key = m[1] as "terms" | "privacy";
    return (
      <a key={i} href={legalHref(key, lang)}>
        {t.legalLinks[key]}
      </a>
    );
  });
}

/** Terms and Privacy pages: back link, title, effective date, optional draft note, contents, sections. */
export function LegalPage({ t, lang, doc, draft }: { t: Content; lang: Lang; doc: LegalDoc; draft: boolean }) {
  return (
    <article className="terms wrap" aria-labelledby="legal-title">
      <p>
        <a className="textlink terms__back" href={PATHS[lang]}>
          <BackIcon size={14} />
          {t.termsPage.back}
        </a>
      </p>
      <h1 id="legal-title">{doc.heading}</h1>
      <p className="terms__effective">{doc.effective}</p>

      {draft && (
        <div className="terms__draft" role="note">
          <strong>{doc.draftTitle}.</strong> {doc.draftText}
        </div>
      )}

      <nav className="terms__toc" aria-label={doc.heading}>
        <ol>
          {doc.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</a>
            </li>
          ))}
        </ol>
      </nav>

      {doc.sections.map((s) => (
        <section key={s.id} id={s.id} className="terms__section" aria-labelledby={`${s.id}-h`}>
          <h2 id={`${s.id}-h`}>{s.title}</h2>
          {s.body.map((b, i) =>
            typeof b === "string" ? (
              <p key={i}>{rich(b, t, lang)}</p>
            ) : (
              <ul key={i}>
                {b.list.map((li) => (
                  <li key={li}>{rich(li, t, lang)}</li>
                ))}
              </ul>
            ),
          )}
        </section>
      ))}
    </article>
  );
}
