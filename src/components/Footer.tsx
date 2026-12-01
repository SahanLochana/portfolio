import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#111111] bg-[#EFECE4] py-8 max-md:pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8 max-md:flex-col! max-md:text-center">
        <div className="flex items-center gap-3 max-md:flex-col max-md:gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center border-2 border-[#111111] bg-[#E60039] font-display italic text-lg leading-none text-white shadow-[3px_3px_0_#111111]">
            {siteConfig.initials}
          </span>
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#111111] max-md:text-center max-md:leading-relaxed">
            &copy; {year} {siteConfig.fullName}. All rights reserved.
          </p>
        </div>

        <InkButton href="#top" variant="secondary" size="sm">
          <span>BACK TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </InkButton>
      </div>
    </footer>
  );
}
