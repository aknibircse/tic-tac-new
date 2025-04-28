const path = require('path');
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable ESLint errors from blocking production builds
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Disable type checking errors from blocking production builds
  typescript: {
    ignoreBuildErrors: true,
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
};

module.exports = nextConfig;
