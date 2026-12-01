import { ArrowLeft } from "lucide-react";
import { InkButton } from "@/components/ui/InkButton";
import { MangaPanel } from "@/components/ui/MangaPanel";
import { SkewBadge } from "@/components/ui/SkewBadge";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <MangaPanel className="p-8 sm:p-10 text-center">
          <div className="mb-5 flex justify-center">
            <SkewBadge tone="crimson">404 // NOT FOUND</SkewBadge>
          </div>

          <h1
            id="not-found-heading"
            className="font-display italic text-6xl sm:text-7xl leading-none tracking-tight text-[#111111] uppercase ink-title-shadow"
          >
            PAGE NOT FOUND
          </h1>

          <p className="mx-auto mt-4 max-w-[45ch] text-base sm:text-lg text-[#3A3A3A]">
            The page you requested does not exist or has been moved.
          </p>

          <div className="mt-8 flex justify-center">
            <InkButton href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>RETURN HOME</span>
            </InkButton>
          </div>
        </MangaPanel>
      </div>
    </section>
  );
}
