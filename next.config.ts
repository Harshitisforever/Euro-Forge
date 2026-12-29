import { readdirSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const publicDir = path.join(process.cwd(), "public");
const publicAssets = readdirSync(publicDir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
  .map((entry) => path.relative(publicDir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Used by src/lib/public-asset.ts
  env: { PUBLIC_ASSET_LIST: JSON.stringify(publicAssets) },
};

export default nextConfig;
