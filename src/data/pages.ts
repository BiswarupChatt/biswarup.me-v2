// Menu order. AppRoute, the navbar and the generated sitemap all use this list.
export const pages = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
  { path: "/cv", label: "CV" },
] as const;

export type PagePath = (typeof pages)[number]["path"];
