import { cn } from "@/lib/utils";

/**
 * Text logotype used everywhere in the UI ("VPSPILOT", in the spirit of the
 * Next.js wordmark). Pair it with LogoMark where the brand needs the icon too.
 */
export function Logotype({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="VPSPilot"
      className={cn("inline-flex items-center leading-none whitespace-nowrap uppercase select-none", className ?? "text-[17px]")}
    >
      <span aria-hidden="true" className="font-semibold tracking-[-0.055em]">
        VPS
      </span>
      <span aria-hidden="true" className="ml-[0.08em] font-light tracking-[0.02em]">
        PILOT
      </span>
    </span>
  );
}

/**
 * The VPSPilot mark: a rounded tile with a chevron "flight path" and an indigo
 * beacon dot. The tile follows the text colour and the chevron is cut in the
 * page background colour, so it reads in both themes.
 */
export function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true" className={cn("shrink-0 text-fg", className)}>
      <rect width="28" height="28" rx="7" fill="currentColor" />
      <path d="M8.5 18 14 8.5 19.5 18" stroke="var(--color-bg)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="20.6" r="1.7" fill="#8b84ff" />
    </svg>
  );
}
