export type NavItem = {
  label: string;
  href: string;
};

export const primaryNav: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Brands", href: "/#brands" },
  { label: "Journal", href: "/#journal" },
];

export const footerNav: NavItem[] = [
  ...primaryNav,
  { label: "Contact", href: "/#contact" },
];
