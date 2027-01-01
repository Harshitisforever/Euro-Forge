import { readdirSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const publicDir = path.join(process.cwd(), "public");
const publicAssets = readdirSync(publicDir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
  .map((entry) => path.relative(publicDir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The planes moved from the automotive range to Woodworking Tools; keep old links working.
  redirects: async () => ["ef-131-jack-plane", "ef-132-block-plane"].map((slug) => ({
    source: `/products/${slug}`,
    destination: `/tools/woodworking/${slug}`,
    permanent: true,
  })),
  // Used by src/lib/public-asset.ts
  env: { PUBLIC_ASSET_LIST: JSON.stringify(publicAssets) },
};

export default nextConfig;
