import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "mlmnfspreolkidiztjga.supabase.co", // supabase storage hostname
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
