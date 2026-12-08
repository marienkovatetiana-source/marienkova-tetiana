import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Needed so that /storybook redirects to /storybook/ (Storybook uses
  // relative asset paths that only work with the trailing slash).
  trailingSlash: true,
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
