import type { Language } from "./site";

interface Project {
  title: string;
  description: Record<Language, string>;
  technologies: readonly string[];
  githubUrl: string;
  websiteUrl?: string;
}

export const projects: readonly Project[] = [
  {
    title: "GeoMistrz",
    description: {
      pl: "Interaktywny atlas i quizy geograficzne. Odkrywaj kraje, stolice, oceany i morza oraz regiony Polski, a potem sprawdź, ile nazw pamiętasz.",
      en: "An interactive atlas and geography quizzes. Explore countries, capitals, oceans and seas, and regions of Poland, then see how many names you remember.",
    },
    technologies: ["JavaScript"],
    githubUrl: "https://github.com/m-nadra/geomistrz",
    websiteUrl: "https://m-nadra.github.io/geomistrz/",
  },
  {
    title: "Lista-zadań-MERN",
    description: {
      pl: "Aplikacja CRUD do zarządzania zadaniami z logowaniem",
      en: "CRUD application with authentication",
    },
    technologies: [
      "JavaScript",
      "React",
      "Express.js",
      "Redis",
      "MongoDB",
      "Docker",
    ],
    githubUrl: "https://github.com/m-nadra/Lista-zadan-MERN",
  },
  {
    title: "httpserver",
    description: {
      pl: "Serwer HTTP zbudowany od zera w Rust",
      en: "HTTP server build in Rust from scratch",
    },
    technologies: ["Rust"],
    githubUrl: "https://github.com/m-nadra/httpserver",
  },
  {
    title: "tcp-server",
    description: {
      pl: "Wielowątkowy serwer TCP w języku C do rozsyłania wiadomości.",
      en: "Multithreaded TCP server for broadcasting messages in C.",
    },
    technologies: ["C"],
    githubUrl: "https://github.com/m-nadra/tcp-server",
  },
  {
    title: "Notatki_ML",
    description: {
      pl: "Notatki z uczenia maszynowego",
      en: "Machine learning notes in polish",
    },
    technologies: ["Python", "Keras", "Scikit-learn"],
    githubUrl: "https://github.com/m-nadra/Notatki_ML",
    websiteUrl: "https://m-nadra.github.io/Notatki_ML/",
  },
];
