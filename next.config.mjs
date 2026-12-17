// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow next/image to load pictures from these websites
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "placehold.co" },
    ],
    
  },
};

export default nextConfig;