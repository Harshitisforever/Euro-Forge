import { ProductGrid } from "@/components/products/ProductGrid";
import { AssetImage } from "@/components/ui/AssetImage";
import { assets } from "@/data/assets";
import { newlyDevelopedProducts } from "@/data/newly-developed";
import { pageMetadata } from "@/lib/page-metadata";
import { products } from "@/data/products";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export const metadata = pageMetadata("Professional Automotive Hand Tools", "Explore 39 Euro Forge automotive hand tool references across eight wheel wrench, socket, drive tool and workshop product families.", "/products");

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ family?: string }> }) {
  const { family } = await searchParams;
  const availableImageReferences = products.filter((product) => publicAssetIfAvailable(product.image)).map((product) => product.reference);
  return <section className="page-hero">
    <div className="shell">
      <section aria-labelledby="newly-developed-heading" className="newly-developed-section" id="newly-developed">
        <h1 className="display" id="newly-developed-heading" style={{ margin: "0 0 var(--space-lg)" }}>Newly developed</h1>
        <p className="body-copy">New additions to the Euro Forge range.</p>
        {newlyDevelopedProducts.length > 0 ? <div aria-label="Newly developed products" className="product-grid" style={{ marginTop: "var(--space-xl)" }}>
          {newlyDevelopedProducts.map((product) => <article className="product-card newly-developed-card" key={product.id}>
            <AssetImage
              alt={product.image ? `Euro Forge ${product.name}` : ""}
              label={`Photo coming soon: ${product.name}`}
              src={product.image ? publicAssetIfAvailable(product.image) : undefined}
            />
            <div className="product-card-info">
              <h2>{product.name}</h2>
              <span className="product-reference">
                {product.reference ? `EF ${product.reference}` : "New development"}
                {product.category && <span className="product-card-family">, {product.category}</span>}
              </span>
              <p>{product.description}</p>
            </div>
          </article>)}
        </div> : <div className="new-products-empty" role="status">
          <div className="new-products-empty-copy">
            <p className="new-products-kicker">Product development update</p>
            <h2>New products are on the way</h2>
            <p>We’re preparing upcoming additions to the Euro Forge range. Check back soon for updates.</p>
            <a className="btn" href="#product-index">Browse current product range</a>
          </div>
          <div aria-hidden className="new-products-empty-mark">
            <span>EF</span>
            <small>Coming soon</small>
          </div>
        </div>}
      </section>
      <section aria-labelledby="product-index" className="section topline">
        <h2 className="section-title" id="product-index">The full product range</h2>
        <p className="body-copy" style={{ marginBottom: "var(--space-xl)" }}>39 products in eight families. Search by name or EF number.</p>
        <ProductGrid availableImageReferences={availableImageReferences} initialCategory={family || "all"} key={family || "all"} />
        <p className="catalogue-note">Need dimensions, packing or code-level table information? <a href={assets.cataloguePdf} rel="noreferrer" target="_blank">Open the original catalogue PDF</a>.</p>
      </section>
    </div>
  </section>;
}
