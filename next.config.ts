import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Only nudge coding agents about security upgrades, not every new release.
    agentUpgrade: "security",
  },
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    return [
      // The quick read moved from /brief to /, the default view. Temporary, so the default can change again.
      { source: "/brief", destination: "/", permanent: false },
      // The post was rewritten and renamed.
      { source: "/journal/head-down-noise-off", destination: "/journal/action-precedes-clarity", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Plugins are named by string so Turbopack can load them. `rehype-slug` gives `##` headings
// ids for the journal's table of contents; `rehype-pretty-code` highlights code at build time.
const withMDX = createMDX({
  options: {
    rehypePlugins: [
      "rehype-slug",
      ["rehype-pretty-code", { theme: { light: "github-light", dark: "github-dark" }, keepBackground: false }],
    ],
  },
});

export default withMDX(nextConfig);
