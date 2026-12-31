import { Suspense } from "react";
import Link from "next/link";
import { SITE_NAME } from "@/lib/navigation";
import { SiteNav, SiteNavFallback } from "./SiteNav";

export function SiteHeader() {
  return (
    <header className="bg-racing-green text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
        <Link
          href="/"
          className="w-fit text-lg font-medium tracking-tight text-white transition-colors hover:text-muted-sage"
        >
          {SITE_NAME}
        </Link>

        <Suspense fallback={<SiteNavFallback />}>
          <SiteNav />
        </Suspense>
      </div>
    </header>
  );
}
