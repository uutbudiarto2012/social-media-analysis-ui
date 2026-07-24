import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    position: 'bottom-right'
  },
  env: {
    REOWN_PROJECT_ID: process.env.REOWN_PROJECT_ID,
    X_CLIENT_ID: process.env.X_CLIENT_ID,
    X_CLIENT_SECRET: process.env.X_CLIENT_SECRET,
    X_REDIRECT_URI: process.env.X_REDIRECT_URI,
    X_API_BASE_URL: process.env.X_API_BASE_URL,
    REDIRECT_URL: process.env.REDIRECT_URL
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
      },
    ],
  },
  serverExternalPackages: [
    '@coinbase/cdp-sdk',
    '@base-org/account',
    '@x402/core',
    '@x402/svm',
  ],
};

export default nextConfig;
