import type { ReactNode } from "react";
import { DownloadIcon } from "../vendor/ui-icons";
import type { Content } from "../content";
import { site, type DesktopPlatform, type StoreId } from "../config/site";
import { StoreIcon } from "../icons";

const DESKTOP: DesktopPlatform[] = ["macos", "windows", "linux"];
const STORES: StoreId[] = ["macAppStore", "microsoftStore", "appStore", "googlePlay"];

/** A download target. With no URL configured it renders as a disabled "coming soon" tile, never a dead link. */
function Target({ name, note, url, action, soon, icon, big }: { name: string; note?: string; url: string | null; action: string; soon: string; icon: ReactNode; big?: boolean }) {
  const cls = `dl${big ? " dl--big" : ""}`;
  if (!url) {
    return (
      <li className={`${cls} dl--soon`}>
        <span className="dl__icon">{icon}</span>
        <span className="dl__name">{name}</span>
        <span className="dl__state">{soon}</span>
      </li>
    );
  }
  return (
    <li className={cls}>
      <a href={url} className="dl__link" rel={url.startsWith("http") ? "noopener" : undefined}>
        <span className="dl__icon">{icon}</span>
        <span className="dl__name">
          {name}
          {note && <small className="dl__note">{note}</small>}
        </span>
        <span className="dl__state dl__state--go">{action}</span>
      </a>
    </li>
  );
}

export function Downloads({ t }: { t: Content }) {
  const d = t.downloads;
  // Store listings render only once their URL is set (none exist yet).
  const stores = STORES.filter((k) => !!site.stores[k]);
  return (
    <section id={t.ids.downloads} className="section" aria-labelledby="dl-title">
      <div className="wrap">
        <header className="section__head">
          <h2 id="dl-title">{d.title}</h2>
          <p className="section__intro">{d.intro}</p>
        </header>
        <h3 className="sub">{d.desktopTitle}</h3>
        <ul className="dl-grid dl-grid--desktop">
          {DESKTOP.map((k) => (
            <Target
              key={k}
              big
              name={d.platforms[k]}
              note={d.platformNotes[k] || undefined}
              url={site.downloads[k]}
              action={d.download}
              soon={d.soon}
              icon={<DownloadIcon size={20} />}
            />
          ))}
        </ul>
        {stores.length > 0 && (
          <>
            <h3 className="sub">{d.storesTitle}</h3>
            <ul className="dl-grid dl-grid--stores">
              {stores.map((k) => (
                <Target key={k} name={d.stores[k]} url={site.stores[k]} action={d.open} soon={d.soon} icon={<StoreIcon />} />
              ))}
            </ul>
          </>
        )}
        <p className="fineprint">{d.note}</p>
      </div>
    </section>
  );
}
