/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
  },
  // Allow larger images during development
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

module.exports = nextConfig

