import { existsSync } from "node:fs";
import path from "node:path";

export function publicAssetIfAvailable(assetPath: string): string | undefined {
  const filePath = path.join(process.cwd(), "public", assetPath.replace(/^\/+/, ""));
  return existsSync(filePath) ? assetPath : undefined;
}
