/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return process.env.NEXT_PUBLIC_REGION === 'IN' ? [{
      source: '/service/ipsolutions/trademark-support',
      destination: '/service/ipsolutions/trademark-registration',
      permanent: true,
    }] : [];
  },
  turbopack: {
    // Pin the workspace root so Turbopack doesn't pick up the stray
    // package-lock.json in the home directory (breaks font module resolution)
    root: import.meta.dirname,
  },
  // Enable CSS minification and optimization
  experimental: {
    optimizeCss: true,
  },
  // Remove console logs in production
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  images: {
    qualities: [85],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
