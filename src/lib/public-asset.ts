import { existsSync } from "node:fs";
import path from "node:path";

// Listed by next.config.ts at build time. Reading public/ from here in production
// would make Next.js bundle the whole folder into the server function, which goes
// over Netlify's 250 MB limit.
const builtAssets = new Set<string>(JSON.parse(process.env.PUBLIC_ASSET_LIST ?? "[]"));

export function publicAssetIfAvailable(assetPath: string): string | undefined {
  const relativePath = assetPath.replace(/^\/+/, "");

  // In development, check the disk so new photos show up without a restart.
  if (process.env.NODE_ENV === "development") {
    return existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", relativePath)) ? assetPath : undefined;
  }

  return builtAssets.has(relativePath) ? assetPath : undefined;
}
