import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Needed so that /storybook redirects to /storybook/ (Storybook uses
  // relative asset paths that only work with the trailing slash).
  trailingSlash: true,
  // The Keystatic admin in GitHub mode moves from localhost to 127.0.0.1 (the
  // sign-in with GitHub does not accept localhost). Only affects `npm run dev`.
  allowedDevOrigins: ["127.0.0.1"],
  // The cases are read from src/content/work at run time too (a page that is
  // drawn again, the preview of a draft). The reader builds its paths while it
  // runs, so Next does not see the files and would leave them out of the
  // deployed function: every case would then be "not found" there.
  outputFileTracingIncludes: {
    "/*": ["./src/content/work/**/*"],
    "/**": ["./src/content/work/**/*"],
  },
  // The 404 page for addresses no page matches (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  cacheComponents: true,
  partialPrefetching: true,
  // The old Vercel address sends visitors to the domain. Preview deployments
  // have other host names and are not affected.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "marienkova-tetiana.vercel.app" }],
        destination: "https://www.bytetiana.com/:path*",
        permanent: true,
      },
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

export default nextConfig;
