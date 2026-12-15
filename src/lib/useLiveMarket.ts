import { useEffect, useRef, useState } from "react";
import { fetchMarket, type Market } from "./market";

/** Normal refresh period while the tab is visible. */
export const REFRESH_MS = 60_000;
/** Longest wait after repeated failures (the API is rate limited; be polite). */
const MAX_BACKOFF_MS = 10 * 60_000;
/** A tab that becomes visible again refreshes at once if the data is older than this. */
const STALE_ON_RETURN_MS = 15_000;

export interface LiveMarket {
  market: Market;
  /** When the provider list was last read successfully in this browser; null before the first success. */
  updatedAt: Date | null;
  /** The latest attempt failed (a list already shown is kept). */
  failing: boolean;
}

/**
 * Keeps the provider directory live in the browser: one read on load, then about every minute while
 * the tab is visible, and again when the tab becomes visible or regains focus. Hidden tabs do not
 * poll. Only one request is in flight at a time; failures back off exponentially. A failed read
 * never replaces data that is already shown.
 */
export function useLiveMarket(initial: Market, enabled: boolean): LiveMarket {
  const [state, setState] = useState<LiveMarket>({ market: initial, updatedAt: null, failing: false });
  const inFlight = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failures = useRef(0);
  const lastAttempt = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;

    const schedule = (ms: number) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      if (!alive || document.hidden) return; // resumes on visibilitychange
      timer.current = setTimeout(run, ms);
    };

    const run = async () => {
      if (!alive || inFlight.current || document.hidden) return;
      inFlight.current = true;
      lastAttempt.current = Date.now();
      try {
        const live = await fetchMarket();
        if (!alive) return;
        const ok = live.providers !== null;
        failures.current = ok ? 0 : failures.current + 1;
        setState((prev) => {
          if (!ok) {
            // Keep what is shown; only take the platform limits if they did come back.
            const platform = live.platform ?? prev.market.platform;
            return { ...prev, market: prev.market.providers === null ? { ...live, platform } : { ...prev.market, platform }, failing: true };
          }
          return { market: { ...live, platform: live.platform ?? prev.market.platform }, updatedAt: new Date(), failing: false };
        });
      } finally {
        inFlight.current = false;
      }
      const wait = failures.current === 0 ? REFRESH_MS : Math.min(MAX_BACKOFF_MS, REFRESH_MS * 2 ** failures.current);
      schedule(wait);
    };

    const onVisible = () => {
      if (document.hidden) {
        if (timer.current) clearTimeout(timer.current);
        timer.current = null;
        return;
      }
      const age = Date.now() - lastAttempt.current;
      const period = failures.current === 0 ? REFRESH_MS : Math.min(MAX_BACKOFF_MS, REFRESH_MS * 2 ** failures.current);
      // Back from a hidden tab or another window: refresh now if the data is not fresh, else resume.
      if (failures.current === 0 && age > STALE_ON_RETURN_MS) void run();
      else schedule(Math.max(0, period - age));
    };

    void run();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      alive = false;
      if (timer.current) clearTimeout(timer.current);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, [enabled]);

  return state;
}
