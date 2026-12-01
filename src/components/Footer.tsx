import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-[#111111] bg-[#EFECE4] py-8 max-md:pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8 max-md:flex-row! max-md:gap-3">
        <div className="flex min-w-0 items-center gap-3 max-md:gap-2.5">
          <p className="font-mono text-xs max-md:text-[10px] max-[360px]:text-[9.5px] font-bold uppercase tracking-wider max-md:tracking-normal text-[#111111] max-md:leading-snug">
            &copy; {year} {siteConfig.fullName}. All rights reserved.
          </p>
        </div>

        <InkButton
          href="#top"
          variant="secondary"
          size="sm"
          aria-label="Back to top"
          className="shrink-0 max-md:h-11 max-md:w-11 max-md:px-0"
        >
          <span className="max-md:hidden">BACK TO TOP</span>
          <ArrowUp
            className="h-3.5 w-3.5 max-md:h-4 max-md:w-4"
            aria-hidden="true"
          />
        </InkButton>
      </div>
    </footer>
  );
}
