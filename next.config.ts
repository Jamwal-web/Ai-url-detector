import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/api/**": [
      "./ml-service/saved_models/model_metrics.json",
      "./ml-service/saved_models/phishguard_weights.bin.gz",
    ],
  },
};

export default nextConfig;
