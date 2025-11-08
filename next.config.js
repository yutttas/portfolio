/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd.kuku.lu',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig
