/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'drive.google.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'htech-website.azureedge.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lms-lecture.azureedge.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
