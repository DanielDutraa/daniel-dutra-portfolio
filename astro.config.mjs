import { defineConfig } from "astro/config";
const host =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  process.env.CF_PAGES_URL;
export default defineConfig({
  site: host || undefined,
  output: "static",
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
