# Aspec website

`bun install`, then `bun run dev` to write and `bun run build` to check.

- Pages are Markdown files in `docs/`. Add each new page to the sidebar in `docs/.vitepress/config.mts`.
- The build fails on broken internal links, so a bad link never goes live.
- Deployment: Settings → Pages → Source → **GitHub Actions**, then push to `main`.
