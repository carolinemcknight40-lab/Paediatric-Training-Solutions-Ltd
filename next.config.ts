import type { NextConfig } from "next";
import { catalogue } from "./src/data/catalogue";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return catalogue.map(({ slug, href }) => ({
      source: slug === "medication-management" ? "/training/medication-management" : `/${slug}`,
      destination: href,
      permanent: true,
    }));
  },
};
export default nextConfig;
