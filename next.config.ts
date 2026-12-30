import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const cmsHost = new URL(
  process.env.NEXT_PUBLIC_SERVER_URL || 'https://axelvior-cms.vercel.app'
).hostname;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: cmsHost,
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
