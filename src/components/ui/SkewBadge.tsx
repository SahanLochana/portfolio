import type { ReactNode } from "react";

type BadgeTone = "crimson" | "cyan" | "gold" | "ink" | "neutral";

interface SkewBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  crimson: "bg-[#E60039] text-white border-[#111111]",
  cyan: "bg-[#0077B6] text-white border-[#111111]",
  gold: "bg-[#D49200] text-[#111111] border-[#111111]",
  ink: "bg-[#111111] text-white border-[#111111]",
  neutral: "bg-[#EFECE4] text-[#111111] border-[#111111]",
};

/**
 * Angled monospace category pill using a skewed container
 * with counter-skewed inner text for crisp legibility.
 */
export function SkewBadge({
  children,
  tone = "ink",
  className = "",
}: SkewBadgeProps) {
  return (
    <span
      className={`inline-flex items-center -skew-x-12 border-2 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest ${toneClasses[tone]} ${className}`}
    >
      <span className="skew-x-12 inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
}
