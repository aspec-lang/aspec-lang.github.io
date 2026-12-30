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
      { text: "Guide", link: "/guide/introduction" },
      { text: "Traits", link: "/reference/traits" },
      { text: "GitHub", link: "https://github.com/aspec-lang/aspec" },
    ],
    sidebar: [
      {
        text: "Start",
        items: [
          { text: "What is Aspec?", link: "/guide/introduction" },
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Configure and build", link: "/guide/build" },
          { text: "Troubleshooting", link: "/guide/troubleshooting" },
        ],
      },
      {
        text: "Language",
        items: [
          { text: "The language", link: "/guide/language" },
          { text: "Rules on data", link: "/guide/validation" },
          { text: "Errors", link: "/guide/errors" },
          { text: "Security", link: "/guide/security" },
          { text: "Events and behaviour", link: "/guide/events" },
          { text: "Your own traits", link: "/guide/custom-traits" },
          { text: "Safety", link: "/guide/safety" },
        ],
      },
      {
        text: "Protocols",
        items: [
          { text: "REST with HTTP", link: "/guide/http" },
          { text: "RPC and Protobuf", link: "/guide/rpc" },
          { text: "Composition", link: "/guide/composition" },
        ],
      },
      {
        text: "By role",
        items: [
          { text: "Frontend", link: "/roles/frontend" },
          { text: "Microservices", link: "/roles/microservices" },
          { text: "Coming from another tool", link: "/roles/migration" },
          { text: "Write a plugin", link: "/roles/plugins" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "Traits", link: "/reference/traits" },
        ],
      },
    ],
  },
});
