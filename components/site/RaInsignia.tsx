import { cn } from "@/lib/cn";

export type RaTier = "junior" | "intermediate" | "senior";

/** Gold emblems drawn on a 64×64 grid. */
const EMBLEMS: Record<RaTier, JSX.Element> = {
  // Torch
  junior: (
    <g className="fill-gold">
      <path d="M32 3c5 7 11 11 10 19-.6 5-4.6 8.5-10 8.5S22.6 27 22 22c-.5-5 3-7.5 4.5-12 1.6 3.4 3.4 5 5.5 5.6C33 11.6 31 7.6 32 3Z" />
      <rect x="21" y="33" width="22" height="4.5" rx="2" />
      <rect x="23" y="40" width="18" height="3.5" rx="1.75" />
      <path d="M24 46h16l-5.6 15.4a2.6 2.6 0 0 1-4.8 0Z" />
    </g>
  ),
  // Wheel
  intermediate: (
    <g>
      <circle cx="32" cy="32" r="25" className="fill-none stroke-gold" strokeWidth="7" />
      <g className="stroke-gold" strokeWidth="4" strokeLinecap="round">
        {[0, 45, 90, 135].map((deg) => (
          <line key={deg} x1="32" y1="9" x2="32" y2="55" transform={`rotate(${deg} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="8" className="fill-gold" />
      <circle cx="32" cy="32" r="3" className="fill-primary" />
    </g>
  ),
  // Crown
  senior: (
    <g className="fill-gold">
      <path d="M11 47 8 21l10.5 11L22 15l7 15 3-19 3 19 7-15 3.5 17L56 21l-3 26Z" />
      <circle cx="8" cy="19" r="3.6" />
      <circle cx="22" cy="13.5" r="3.6" />
      <circle cx="32" cy="9" r="3.6" />
      <circle cx="42" cy="13.5" r="3.6" />
      <circle cx="56" cy="19" r="3.6" />
      <rect x="10" y="50" width="44" height="6" rx="1.5" />
    </g>
  ),
};

/**
 * Royal Ambassadors rank insignia: the tier's emblem (torch, wheel or crown)
 * set on a navy shield with a gold edge. Decorative; label the tier in text.
 */
export function RaInsignia({ tier, className }: { tier: RaTier; className?: string }) {
  return (
    <svg viewBox="0 0 64 76" aria-hidden className={cn("block h-auto", className)}>
      <path
        d="M32 2.5 59.5 12.5V38c0 17.5-13.5 29.5-27.5 35.5C18 67.5 4.5 55.5 4.5 38V12.5Z"
        className="fill-primary stroke-gold"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g transform="translate(14 15) scale(0.5625)">{EMBLEMS[tier]}</g>
    </svg>
  );
}
