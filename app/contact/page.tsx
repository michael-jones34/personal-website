import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch.",
};

const CONTACT_LINKS = [
  {
    label: "Email",
    href: "mailto:michaeldjones34@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/michaeljones24/",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/michael-jones34",
    icon: FaGithub,
  },
];

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact"
        description="Feel free to get in touch."
      />

      <div className="flex flex-wrap gap-3">
        {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-divider px-4 py-2.5 text-sm font-medium text-forest-green transition-colors hover:border-forest-green hover:bg-forest-green hover:text-white"
          >
            <Icon size={18} aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}