// Website-only icons, drawn in the same style as src/vendor/ui-icons.tsx (24px grid, 1.8 stroke).
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number, p: P) => ({
  "aria-hidden": true as const,
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export function SunIcon({ size = 16, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}
export function MoonIcon({ size = 16, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  );
}
export function MonitorIcon({ size = 16, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}
export function MenuIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
/** An LTO cartridge seen from the front: shell, reel window, label strip. */
export function TapeIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="12" cy="11" r="3" />
      <path d="M7 16h10" />
    </svg>
  );
}
export function KeyIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
    </svg>
  );
}
export function CoinIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15 9.2A3.6 3.6 0 0 0 12.2 8C10 8 8.6 9.8 8.6 12s1.4 4 3.6 4c1.2 0 2.2-.5 2.8-1.2M7.5 11h5M7.5 13h5" />
    </svg>
  );
}
export function EyeIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}
export function EyeOffIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M4 4l16 16M10.6 6.1A9 9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.4 7.6A15.6 15.6 0 0 0 2.5 12S6 18.5 12 18.5a8.6 8.6 0 0 0 4-1M9.9 10a2.5 2.5 0 0 0 3.6 3.5" />
    </svg>
  );
}
/** Points in the reading direction: mirrored on right-to-left pages (see .icon-flip in site.css). */
export function ArrowIcon({ size = 16, className, ...p }: P) {
  return (
    <svg {...base(size, p)} className={className ? `icon-flip ${className}` : "icon-flip"}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export function StoreIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M4 8h16l-1 12H5zM9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  );
}
/** Two cartridges, offset: a second copy elsewhere. */
export function CopiesIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <rect x="2.5" y="8" width="13" height="11" rx="1.5" />
      <path d="M7 5h12.5A1.5 1.5 0 0 1 21 6.5V15" />
      <circle cx="9" cy="13.5" r="2" />
    </svg>
  );
}
export function DocIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </svg>
  );
}
export function GlobeIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5s1.2-6.1 3.6-8.5z" />
    </svg>
  );
}
export function CodeIcon({ size = 20, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />
    </svg>
  );
}
export function UsersIcon({ size = 18, ...p }: P) {
  return (
    <svg {...base(size, p)}>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 19.5c.6-3.3 3.2-5.5 6.5-5.5s5.9 2.2 6.5 5.5M16 5.2a3.5 3.5 0 0 1 0 6.6M18.5 14.5c1.6.8 2.7 2.6 3 5" />
    </svg>
  );
}
