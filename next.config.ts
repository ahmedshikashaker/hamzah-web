import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Pin the workspace root to this project so a stray lockfile higher up the
  // filesystem can't change module resolution or output file tracing.
  outputFileTracingRoot: path.join(__dirname),
  turbopack: { root: path.join(__dirname) },
  // A standalone page (plain HTML, CSS and JS) kept whole in public/. It has its
  // own design and no locale, so it does not go through app/[lang].
  rewrites: async () => [
    { source: "/keycloak-audit-dashboard", destination: "/keycloak-audit-dashboard/index.html" },
  ],
};

export default withNextIntl(nextConfig);
