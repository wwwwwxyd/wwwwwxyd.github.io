export type NavItem = {
  href: string;
  key: 
"home" | "projects" | "writings" | "friends"  | "privacy";
};

export const primaryNav: NavItem[] = [
  { href: "/", key: "home" },
  { href: "/projects/", key: "projects" },
 /* { href: "/writings/", key: "writings" },*/
  { href: "/friends/", key: "friends" },
  /* { href: "/privacy-policy/", key: "privacy" },*/
];

export const pageTitleKeys: Record<string, NavItem["key"] | "notFound"> = {
  "/": "home",
  "/projects/": "projects",
  "/writings/": "writings",
  "/friends/": "friends",
  "/privacy-policy/": "privacy",
};
