export const pages = {
  portfolio: {
    pl: {
      title: "Portfolio",
      documentTitle: "Mikołaj Nadra – Portfolio",
      description:
        "Portfolio Mikołaja Nadry, studenta informatyki. Projekty, technologie i blog.",
      path: "",
    },
    en: {
      title: "Portfolio",
      documentTitle: "Mikołaj Nadra – Portfolio",
      description:
        "Portfolio of Mikołaj Nadra, a computer science student. Projects, technologies, and blog.",
      path: "en/",
    },
  },
  projects: {
    pl: {
      title: "Projekty",
      description:
        "Projekty programistyczne Mikołaja Nadry, użyte technologie i repozytoria.",
      path: "projekty/",
    },
    en: {
      title: "Projects",
      description:
        "Software projects by Mikołaj Nadra, with technologies and source repositories.",
      path: "en/projects/",
    },
  },
  notFound: {
    pl: { title: "404 – Nie znaleziono strony", path: "404.html" },
    en: { title: "404 – Page not found", path: "en/404/" },
  },
  blog: {
    pl: {
      title: "Blog",
      description: "Blog Mikołaja Nadry o programowaniu i technologiach.",
      path: "blog/",
    },
    en: {
      title: "Blog",
      description: "Mikołaj Nadra’s blog about programming and technology.",
      path: "en/blog/",
    },
  },
};

export type Page = keyof typeof pages;
export type Language = keyof (typeof pages)[Page];

export function pageUrl(page: Page, language: Language, slug?: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${pages[page][language].path}${slug ? `${slug}/` : ""}`;
}
