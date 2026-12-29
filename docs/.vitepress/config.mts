import { defineConfig } from "vitepress";
import aspec from "./aspec.tmLanguage.json";

const base = `${process.env.DOCS_BASE ?? ""}/`;

export default defineConfig({
  base,
  markdown: { languages: [aspec as any] },
  title: "Aspec",
  description: "Describe your API once. Bind it to HTTP, RPC or events.",
  head: [["link", { rel: "icon", href: `${base}logo.svg` }]],
  themeConfig: {
    logo: "/logo.svg",
    search: { provider: "local" },
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "Traits", link: "/reference/traits" },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "The language", link: "/guide/language" },
          { text: "Configure and build", link: "/guide/build" },
          { text: "Safety", link: "/guide/safety" },
        ],
      },
      { text: "Reference", items: [{ text: "Traits", link: "/reference/traits" }] },
    ],
  },
});
