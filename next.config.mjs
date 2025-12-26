/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tna7i el warning mte3 images.domains
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Y5allik t'affichi ay taswira men ay blasa
      },
    ],
  },
  // Tsol7 el warning mte3 typedRoutes
  typedRoutes: true,
};

export default nextConfig;