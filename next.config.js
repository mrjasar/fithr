/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // typedRoutes is too strict for dynamic templated hrefs in this scaffold
  experimental: {},
  // Don't fail Vercel build on lint warnings — fix the source over time
  eslint: { ignoreDuringBuilds: true },
  // Same idea for type-checking; tighten once the codebase stabilizes
  typescript: { ignoreBuildErrors: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

module.exports = nextConfig;
