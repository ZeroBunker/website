import { useEffect, useRef, useState } from "react";
import { VaultIcon } from "../vendor/ui-icons";
import { LANGS, LANG_INFO, PATHS, routeOf, type Content, type Lang, type Page } from "../content";
import { GlobeIcon, MenuIcon, MonitorIcon, MoonIcon, SunIcon } from "../icons";

type Mode = "system" | "light" | "dark";
const KEY = "zb.site.theme";

function systemTheme(): "light" | "dark" {
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/** Theme follows the OS until the visitor picks one; the pick is remembered. The first paint is set by the inline script in index.html. */
function useThemeMode(): [Mode, (m: Mode) => void] {
  const [mode, setMode] = useState<Mode>("system");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      /* storage blocked */
    }
    if (saved === "light" || saved === "dark") setMode(saved);
  }, []);

  useEffect(() => {
    const apply = () => {
      document.documentElement.dataset.theme = mode === "system" ? systemTheme() : mode;
    };
    apply();
    if (mode !== "system") return;
    const mq = window.matchMedia?.("(prefers-color-scheme: light)");
    mq?.addEventListener("change", apply);
    return () => mq?.removeEventListener("change", apply);
  }, [mode]);

  const choose = (m: Mode) => {
    try {
      if (m === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, m);
    } catch {
      /* storage blocked: still switch for this page view */
    }
    setMode(m);
  };
  return [mode, choose];
}

/**
 * Compact language menu: a native <details> disclosure (keyboard: Tab to it, Enter/Space opens,
 * Tab through the links, Escape closes). Each entry links to the same page in that language when
 * it exists (legal pages exist in RO and EN only), otherwise to that language's home page.
 */
function LangMenu({ lang, page, t }: { lang: Lang; page: Page; t: Content }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onDoc = (e: MouseEvent) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details className="langmenu" ref={ref}>
      <summary className="langmenu__btn" aria-label={`${t.langSwitch.label}: ${LANG_INFO[lang].name}`}>
        <GlobeIcon size={16} />
        <span aria-hidden="true">{lang.toUpperCase()}</span>
      </summary>
      <ul className="langmenu__list" aria-label={t.langSwitch.menu}>
        {LANGS.map((l) => (
          <li key={l}>
            <a href={routeOf(page, l) ?? PATHS[l]} hrefLang={LANG_INFO[l].tag} aria-current={l === lang ? "page" : undefined}>
              <span className="langmenu__code" aria-hidden="true">
                {l.toUpperCase()}
              </span>
              <span lang={LANG_INFO[l].tag} dir={LANG_INFO[l].dir}>
                {LANG_INFO[l].name}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Header({ lang, page, t }: { lang: Lang; page: Page; t: Content }) {
  const [mode, setMode] = useThemeMode();
  const [open, setOpen] = useState(false);

  // On the terms page the section links point back to the home page.
  const anchor = (id: string) => (page === "home" ? `#${id}` : `${PATHS[lang]}#${id}`);
  const links = [
    { id: t.ids.roles, label: t.nav.roles },
    { id: t.ids.how, label: t.nav.how },
    { id: t.ids.providers, label: t.nav.providers },
    { id: t.ids.become, label: t.nav.become },
    { id: t.ids.downloads, label: t.nav.downloads },
    { id: t.ids.faq, label: t.nav.faq },
  ];
  const modes: { m: Mode; label: string; Icon: typeof SunIcon }[] = [
    { m: "system", label: t.theme.system, Icon: MonitorIcon },
    { m: "light", label: t.theme.light, Icon: SunIcon },
    { m: "dark", label: t.theme.dark, Icon: MoonIcon },
  ];

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <a className="brand" href={PATHS[lang]} aria-label="ZeroBunker">
          <VaultIcon size={22} strokeWidth={2} className="brand__mark" />
          <span className="brand__name">ZeroBunker</span>
        </a>

        <button
          type="button"
          className="icon-btn menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon />
          <span className="sr-only">{t.nav.menu}</span>
        </button>

        <div id="site-nav" className={`site-nav${open ? " is-open" : ""}`}>
          <nav aria-label={t.nav.label}>
            <ul className="site-nav__links">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={anchor(l.id)} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-nav__tools">
            <LangMenu lang={lang} page={page} t={t} />

            <div className="theme" role="group" aria-label={t.theme.label}>
              {modes.map(({ m, label, Icon }) => (
                <button
                  key={m}
                  type="button"
                  className="theme__btn"
                  aria-pressed={mode === m}
                  title={label}
                  onClick={() => setMode(m)}
                >
                  <Icon />
                  <span className="sr-only">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
