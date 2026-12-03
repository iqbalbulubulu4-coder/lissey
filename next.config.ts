import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Allow the Arena preview proxy origin (and any *.e2b.app host) to talk to the dev server.
  allowedDevOrigins: ["*.e2b.app", "**.e2b.app"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-2f6528773a094d4395fc3660b0ba4486.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
    // Set NEXT_PUBLIC_IMAGE_UNOPTIMIZED=1 (sandbox/offline previews) to let the
    // browser load remote images directly. Leave unset in production so
    // next/image optimises and caches them on the server.
    unoptimized: process.env.NEXT_PUBLIC_IMAGE_UNOPTIMIZED === "1",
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
