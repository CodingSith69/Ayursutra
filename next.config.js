/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  // Force dynamic rendering for routes that use search params
  async redirects() {
    return [];
  },
};

module.exports = nextConfig;
