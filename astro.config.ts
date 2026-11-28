import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.PAGES_SITE,
  base: process.env.PAGES_BASE_PATH || "/",
});
