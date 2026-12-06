export interface NavLink {
  href: string;
  label: string;
}

export interface FooterGroup {
  title: string;
  links: NavLink[];
  showCookieSettings?: boolean;
}

export const EXTERNAL_URLS = {
  claim: "https://app.alike.page/onboarding/claim",
  login: "https://app.alike.page/login",
  x: "https://x.com/alikepage",
  supportEmail: "mailto:help@alike.page",
  footerEmail: "mailto:hello@alike.page",
} as const;

export const HEADER_NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
];

export const MOBILE_MENU_LINKS: NavLink[] = [
  { href: "/", label: "Overview" },
  { href: "/pricing", label: "Pricing" },
];

export const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Main",
    links: [
      { label: "Overview", href: "/" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Compare",
    links: [{ label: "Alike vs Linktree", href: "/alternatives/linktree/" }],
  },
  {
    title: "Company",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "AUP", href: "/aup" },
    ],
    showCookieSettings: true,
  },
];
