import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages serves route/index.html; without this, /route/ URLs 404.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // CLAUDE.md already guides AI tools here. Without both of these, `next dev`
  // writes its own AGENTS.md into the repo.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
