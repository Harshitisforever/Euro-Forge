import { assets } from "@/data/assets";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const manufacturingFloorPhoto =
  publicAssetIfAvailable(assets.machinery);

export const manufacturingGalleryImages = assets.manufacturingGallery.flatMap((src) => {
  const image = publicAssetIfAvailable(src);
  return image ? [image] : [];
});
