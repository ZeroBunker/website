// VENDORED COPY — do not edit here first.
// Source: desktop/packages/ui/src/icons.tsx in the ZeroBunker desktop repository (only the icons
// this site uses: VaultIcon, DownloadIcon, BackIcon), copied so the site builds on its own.
// When these icons change there, copy them again.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number, p: P, viewBox = "0 0 24 24", sw = 1.8) => ({
  "aria-hidden": true,
  width: size,
  height: size,
  viewBox,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: sw,
  ...p,
});

/** Vault mark used in the title bar and nav (rect + dial). */
export function VaultIcon({ size = 18, strokeWidth, ...p }: P) {
  return (
    <svg {...base(size, p, "0 0 24 24", Number(strokeWidth ?? 1.8))}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
export function DownloadIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </svg>
  );
}
export function BackIcon({ size = 16, ...p }: P) {
  return (
    <svg {...base(size, p, "0 0 16 16", 1.8)}>
      <path d="M10 3L5 8l5 5" />
    </svg>
  );
}
