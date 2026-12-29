export const SITE_NAME = "[Your Name]";
export const SITE_TAGLINE = "[Professional headline placeholder]";

export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/cv", label: "CV" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
];
