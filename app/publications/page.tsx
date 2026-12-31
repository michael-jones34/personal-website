import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Publications",
  description: "[Publications page placeholder]",
};

const PUBLICATIONS = [
  {
    id: "publication-1",
    authors: "M. Jones",
    year: 2021,
    title: "Advancements in the data analysis methodology for creep crack growth tests on type 316H stainless steel",
    journal: "PhD Thesis",
    url: "https://spiral.imperial.ac.uk/entities/publication/4629e8ec-d22b-42b2-b0f9-0bbb0118356e",
  },
  {
    year: 2020,
    title: "A novel method for load line displacement rate partitioning in creep crack growth tests on Type 316H stainless steel",
    authors: "M. Jones, D. Dean, D. Hughes, C.M. Davies",
    journal: "Engineering Fracture Mechanics",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0013794419305855",
  },
  {
    year: 2020,
    title: "A comparison of stress triaxiality and strain distributions in notched bar geometries as determined by Bridgman expressions and finite element analysis",
    authors: "M. Jones, M. Hole",
    journal: "Procedia Structural Integrity",
    url: "https://www.sciencedirect.com/science/article/pii/S2452321620306910",
  },
];

export default function PublicationsPage() {
  return (
    <div className="space-y-6">
      {PUBLICATIONS.map((pub) => (
        <div key={pub.title} className="flex gap-6">
          <span className="text-sm text-text-muted">
            {pub.year}
          </span>

          <div>
            <a
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-forest-green underline decoration-muted-sage underline-offset-4"
            >
              {pub.title}
            </a>

            <p className="mt-1 text-sm text-dark-text">
              {pub.authors}
            </p>

            <p className="text-sm italic text-text-muted">
              {pub.journal}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
