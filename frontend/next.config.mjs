/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    // Only proxy to external Laravel backend when BACKEND_INTERNAL_URL is explicitly set
    const apiBase = process.env.BACKEND_INTERNAL_URL;
    if (!apiBase) return [];
    return [
      {
        source: "/api/backend/:path*",
        destination: `${apiBase}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
