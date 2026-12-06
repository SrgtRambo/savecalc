/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `next build` produces a plain `out/` folder that can be
  // served from any static host, including Vercel's free tier.
  output: "export",
  trailingSlash: true,
};
export default nextConfig;
