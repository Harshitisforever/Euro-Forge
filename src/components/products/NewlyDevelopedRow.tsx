import Link from "next/link";
import { AssetImage } from "@/components/ui/AssetImage";
import { newlyDevelopedHref, type NewlyDevelopedProduct } from "@/data/newly-developed";
import { publicAssetIfAvailable } from "@/lib/public-asset";

/** One row of compact product cards. Scrolls sideways on small screens instead of wrapping. */
export function NewlyDevelopedRow({ label, products }: { label: string; products: NewlyDevelopedProduct[] }) {
  return <div aria-label={label} className="newly-developed-row" role="group">
    {products.map((product) => <Link className="product-card newly-developed-card" href={newlyDevelopedHref(product)} key={product.id}>
      <AssetImage
        alt={`Euro Forge ${product.name}`}
        label={`Photo coming soon: ${product.name}`}
        objectFit="contain"
        src={publicAssetIfAvailable(product.images[0])}
      />
      <div className="product-card-info">
        <h2>{product.name}</h2>
        <span className="product-reference">{product.cardNote ?? "New development"}</span>
        <span className="card-action">{product.variants ? `View ${product.variants.length} products` : "View product"}</span>
      </div>
    </Link>)}
  </div>;
}
