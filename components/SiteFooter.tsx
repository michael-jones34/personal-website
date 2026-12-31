import Link from "next/link";
import { NAV_ITEMS, SITE_NAME } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 border-t border-divider px-6 py-9 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10">
        <p>
          &copy; {process.env.BUILD_YEAR} {SITE_NAME}
        </p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-text-muted transition-colors hover:text-forest-green"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
