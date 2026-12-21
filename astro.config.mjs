import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: githubPages
    ? "https://norbertdemeny13.github.io"
    : "https://www.csobogopanzio.ro",
  base: githubPages ? "/csobogopanzio" : "/",
  trailingSlash: "never",
  i18n: {
    defaultLocale: "hu",
    locales: ["hu", "ro"],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "hu",
        locales: {
          hu: "hu-HU",
          ro: "ro-RO",
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
