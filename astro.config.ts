import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  site: process.env.PAGES_SITE,
  base: process.env.PAGES_BASE_PATH || "/",
});
