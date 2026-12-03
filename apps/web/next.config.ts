import type { NextConfig } from "next";
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const rootEnv = new URL("../../.env", import.meta.url);
const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
  ?? (existsSync(rootEnv) ? parseEnv(readFileSync(rootEnv, "utf8")).NEXT_PUBLIC_GOOGLE_MAPS_API_KEY : undefined);

const nextConfig: NextConfig = {
  devIndicators: false,
  transpilePackages: ["@alammobility/ui"],
  env: { NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: mapsKey?.trim() ?? "" },
};

export default nextConfig;
