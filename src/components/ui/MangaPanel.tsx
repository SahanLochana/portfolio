import type { ReactNode } from "react";

interface MangaPanelProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "elevated";
  interactive?: boolean;
}

/**
 * High-contrast editorial container with crisp 2px ink borders
 * and hard offset drop-shadow.
 */
export function MangaPanel({
  children,
  className = "",
  variant = "default",
  interactive = false,
}: MangaPanelProps) {
  const surfaceClass =
    variant === "elevated" ? "bg-[#EFECE4]" : "bg-white bg-halftone";
  const interactiveClass = interactive
    ? "transition-[transform,box-shadow] duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#111111] motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
    : "";

  return (
    <div
      className={`border-2 border-[#111111] shadow-[6px_6px_0_#111111] ${surfaceClass} ${interactiveClass} ${className}`}
    >
      {children}
    </div>
  );
}
