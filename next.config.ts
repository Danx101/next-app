import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/gtm.js',
        destination: 'https://www.googletagmanager.com/gtm.js',
      },
      {
        source: '/ns.html',
        destination: 'https://www.googletagmanager.com/ns.html',
      },
      {
        source: '/gtag/js',
        destination: 'https://www.googletagmanager.com/gtag/js',
      },
      {
        source: '/g/collect',
        destination: 'https://www.google-analytics.com/g/collect',
      },
    ];
  },
};

export default nextConfig;
