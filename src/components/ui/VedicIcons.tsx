import type { SVGProps } from "react";

/**
 * Delicate outline lotus mark matching the gold editorial accents.
 */
export function LotusEmblem({
  className = "h-7 w-7",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M24 29C24 29 18 20 18 12C18 7.5 21 4.5 24 2.5C27 4.5 30 7.5 30 12C30 20 24 29 24 29Z" />
      <path d="M24 29C17 26.5 11.5 20.5 10.5 13C14 13.5 17 15.5 19.5 19" />
      <path d="M24 29C31 26.5 36.5 20.5 37.5 13C34 13.5 31 15.5 28.5 19" />
      <path d="M24 29C14 29 6.5 25 3.5 18.5C7 17.5 10.5 18.5 13.5 20.5" />
      <path d="M24 29C34 29 41.5 25 44.5 18.5C41 17.5 37.5 18.5 34.5 20.5" />
      <path d="M10 31.5H38" />
    </svg>
  );
}

/**
 * Minimal traditional North Indian Janam Kundli chart diamond-grid outline.
 */
export function KundliEmblem({
  className = "h-10 w-10",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="4" y="4" width="32" height="32" rx="2" />
      <path d="M4 4L36 36" />
      <path d="M36 4L4 36" />
      <path d="M20 4L36 20L20 36L4 20Z" />
    </svg>
  );
}

/**
 * Minimal stepped Havan Kund with sacred rising flame outline.
 */
export function HavanFlameEmblem({
  className = "h-10 w-10",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M22 4C22 4 27 10 27 15C27 18.3 24.8 20.5 22 20.5C19.2 20.5 17 18.3 17 15C17 11.8 19.6 8.2 22 4Z" />
      <path d="M22 11C23.5 13.2 24 14.8 24 16C24 17.5 23.1 18.5 22 18.5C20.9 18.5 20 17.5 20 16C20 14.8 20.5 13.2 22 11Z" />
      <path d="M12 24.5H32L35 28.5H9L12 24.5Z" />
      <path d="M7 28.5H37L39.5 32.5H4.5L7 28.5Z" />
      <path d="M10 32.5H34V35.5H10V32.5Z" />
    </svg>
  );
}

/**
 * Subtle decorative corner lotus silhouette for editorial sage bands.
 */
export function CornerLotusWatermark({
  className = "",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M90 12C106 38 112 68 90 108C68 68 74 38 90 12Z" />
      <path d="M90 108C62 92 42 66 38 30C60 36 74 52 84 74" />
      <path d="M90 108C118 92 138 66 142 30C120 36 106 52 96 74" />
      <path d="M90 108C48 108 16 90 4 60C24 54 44 62 60 78" />
      <path d="M90 108C132 108 164 90 176 60C156 54 136 62 120 78" />
    </svg>
  );
}
