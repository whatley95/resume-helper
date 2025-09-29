import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack configuration for @react-pdf/renderer compatibility  
  turbopack: {
    resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
  },
  // Webpack config for @react-pdf/renderer compatibility
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        stream: false,
        zlib: false,
      };
    }
    return config;
  },
};

export default nextConfig;
