/** @type {import('next/config').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swc: false, // optional, can be omitted
  images: {
    remote: [
      {
        protocol: 'http',
        host: 'cdn.unsplash.com',
        port: null,
        regExp: /\.(jpg|jpeg|png|gif|webp)$/
      }
    ]
  },
  tailwind: true, // tells Next.js to use tailwindcss
};

module.exports = nextConfig;