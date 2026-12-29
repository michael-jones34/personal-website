import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "CV",
  description: "[Curriculum Vitae page placeholder]",
};

const EMPLOYMENT_PLACEHOLDERS = [
  { id: "role-1", label: "Role 1" },
  { id: "role-2", label: "Role 2" },
];

const EDUCATION_PLACEHOLDERS = [
  { id: "education-1", label: "Entry 1" },
  { id: "education-2", label: "Entry 2" },
];

const QUALIFICATION_PLACEHOLDERS = [
  "[Qualification or professional membership 1]",
  "[Qualification or professional membership 2]",
  "[Qualification or professional membership 3]",
];

const SKILL_GROUPS = [
  {
    category: "[Skill category 1]",
    items: "[Skill items placeholder]",
  },
  {
    category: "[Skill category 2]",
    items: "[Skill items placeholder]",
  },
  {
    category: "[Skill category 3]",
    items: "[Skill items placeholder]",
  },
];

export default function CvPage() {
  return (
    <div>
      <PageHeader title="CV" />

      <div className="space-y-12">
        <section aria-labelledby="profile-heading">
          <h2
            id="profile-heading"
            className="border-b border-divider pb-2 text-lg font-semibold text-racing-green"
          >
            Profile
          </h2>
          <p className="mt-4 text-base leading-relaxed text-dark-text">
            [Professional profile placeholder.]
          </p>
        </section>

        <section aria-labelledby="employment-heading">
          <h2
            id="employment-heading"
            className="border-b border-divider pb-2 text-lg font-semibold text-racing-green"
          >
            Employment History
          </h2>
          <div className="mt-5 space-y-6">
            {EMPLOYMENT_PLACEHOLDERS.map((entry) => (
              <div key={entry.id}>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-medium text-dark-text">
                    [Job title placeholder — {entry.label}]
                  </p>
                  <p className="text-sm text-text-muted">
                    [Start date – End date]
                  </p>
                </div>
                <p className="text-sm text-forest-green">
                  [Organisation name], [Location]
                </p>
                <p className="mt-2 text-sm leading-relaxed text-dark-text">
                  [Placeholder for responsibilities, methods, technologies and
                  outcomes.]
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="education-heading">
          <h2
            id="education-heading"
            className="border-b border-divider pb-2 text-lg font-semibold text-racing-green"
          >
            Education
          </h2>
          <div className="mt-5 space-y-6">
            {EDUCATION_PLACEHOLDERS.map((entry) => (
              <div key={entry.id}>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-medium text-dark-text">
                    [Degree / Qualification placeholder — {entry.label}]
                  </p>
                  <p className="text-sm text-text-muted">
                    [Start year – End year]
                  </p>
                </div>
                <p className="text-sm text-forest-green">
                  [Institution name], [Location]
                </p>
                <p className="mt-2 text-sm leading-relaxed text-dark-text">
                  [Optional thesis, modules or grade placeholder.]
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="qualifications-heading">
          <h2
            id="qualifications-heading"
            className="border-b border-divider pb-2 text-lg font-semibold text-racing-green"
          >
            Qualifications and Memberships
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-dark-text">
            {QUALIFICATION_PLACEHOLDERS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="border-b border-divider pb-2 text-lg font-semibold text-racing-green"
          >
            Technical Skills
          </h2>
          <dl className="mt-4 space-y-3 text-base">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <dt className="inline font-medium text-dark-text">
                  {group.category}:{" "}
                </dt>
                <dd className="inline text-dark-text">{group.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
