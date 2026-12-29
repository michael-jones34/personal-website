import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Publications",
  description: "[Publications page placeholder]",
};

const PUBLICATION_PLACEHOLDERS = [
  { id: "publication-1", label: "Publication 1" },
  { id: "publication-2", label: "Publication 2" },
  { id: "publication-3", label: "Publication 3" },
];

export default function PublicationsPage() {
  return (
    <div>
      <PageHeader
        title="Publications"
        description="[Short introduction placeholder covering academic publications and technical papers.]"
      />

      <ol className="divide-y divide-divider border-t border-divider">
        {PUBLICATION_PLACEHOLDERS.map((pub) => (
          <li key={pub.id} className="py-6">
            <p className="text-base leading-relaxed text-dark-text">
              [Authors placeholder] ([Year]).{" "}
              <span className="font-medium text-forest-green underline decoration-muted-sage underline-offset-4">
                [Publication title placeholder — {pub.label}]
              </span>
              . <em>[Journal, conference or publisher placeholder]</em>.
            </p>
            <p className="mt-1.5 text-sm text-text-muted">
              [DOI or external link placeholder]
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
