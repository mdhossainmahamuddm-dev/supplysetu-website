/** @type {import('next').NextConfig} */
// Static export so Cloudflare Pages free plan can host it (no server needed).
// Build output: out/  |  API URL comes from NEXT_PUBLIC_API_URL at build time.
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
