export const pages = {
  portfolio: {
    pl: { title: "Portfolio", path: "" },
    en: { title: "Portfolio", path: "en/" },
  },
  projects: {
    pl: { title: "Projekty", path: "projekty/" },
    en: { title: "Projects", path: "en/projects/" },
  },
  notFound: {
    pl: { title: "404 – Nie znaleziono strony", path: "404.html" },
    en: { title: "404 – Page not found", path: "en/404/" },
  },
  blog: {
    pl: { title: "Blog", path: "blog/" },
    en: { title: "Blog", path: "en/blog/" },
  },
};

export type Page = keyof typeof pages;
export type Language = keyof (typeof pages)[Page];

export function pageUrl(page: Page, language: Language, slug?: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${pages[page][language].path}${slug ? `${slug}/` : ""}`;
}
