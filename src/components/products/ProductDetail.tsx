import Link from "next/link";
import { ProductSpecs } from "@/components/products/ProductSpecs";
import { AssetImage } from "@/components/ui/AssetImage";
import { PhotoGallery, type PhotoGalleryImage } from "@/components/ui/PhotoGallery";
import type { ProductSpec } from "@/data/product-specs";
import type { ProductTypes } from "@/data/product-types";
import { publicAssetIfAvailable } from "@/lib/public-asset";

type Crumb = { label: string; href?: string };

export type ProductDetailProps = {
  /** Model number as shown to buyers, e.g. "EF 131" or "A-194". Left out until a number is assigned. */
  code?: string;
  name: string;
  family: string;
  description: string;
  path: string;
  /** Trail after "Home", ending with the product itself (no href). */
  breadcrumbs: Crumb[];
  images: string[];
  /** Square frames, for full-background photos rather than catalogue cut-outs. */
  squarePhotos?: boolean;
  details: string[];
  detailsTitle: string;
  detailsNote?: string;
  specs?: ProductSpec;
  /** Types or sizes of this product, each with a photo. */
  types?: ProductTypes;
  /** Photos of the jobs this product is used for. */
  applications?: PhotoGalleryImage[];
  related: { label: string; href: string }[];
  back: { label: string; href: string };
};

/** Product detail layout shared by the automotive range and the tools section. */
export function ProductDetail({ code, name, family, description, path, breadcrumbs, images: candidateImages, squarePhotos = false, details, detailsTitle, detailsNote, specs, types, applications = [], related, back }: ProductDetailProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.euroforge.co.in";
  const images = candidateImages.flatMap((src) => publicAssetIfAvailable(src) ?? []);
  const title = code ? `${code} ${name}` : name;
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return <><section className="page-hero product-page-head">
    <div className="shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name,
        sku: code,
        category: family,
        description,
        brand: { "@type": "Brand", name: "Euro Forge" },
        url: `${siteUrl}${path}`,
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.filter((crumb, index) => crumb.href || index === trail.length - 1).map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.label,
          item: `${siteUrl}${crumb.href ?? path}`,
        })),
      }) }} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        {trail.map((crumb, index) => <span key={crumb.label} style={{ display: "contents" }}>
          {index > 0 && <span aria-hidden>/</span>}
          {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current={index === trail.length - 1 ? "page" : undefined}>{crumb.label}</span>}
        </span>)}
      </nav>
      <div className={`product-detail${squarePhotos ? " square-photos" : ""}`} style={{ marginTop: "var(--space-xl)" }}>
        <AssetImage alt={`Euro Forge ${title}`} label={`Euro Forge ${title} — photo coming soon`} objectFit="contain" src={images[0]} />
        <div className="product-detail-copy">
          <h1 className="display product-detail-title">{title}</h1>
          <p className="body-copy">{description}</p>
          <Link className="btn btn-primary" href={`/contact?product=${encodeURIComponent(code ? `${code} — ${name}` : name)}`}>Enquire about this product</Link>
          {details.length > 0 && <>
            <h2 className="section-title">{detailsTitle}</h2>
            {detailsNote && <p className="muted" style={{ margin: "var(--space-sm) 0 var(--space-md)", fontSize: "var(--text-sm)" }}>{detailsNote}</p>}
            <ul className="spec-list" style={detailsNote ? undefined : { marginTop: "var(--space-md)" }}>{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </>}
        </div>
      </div>
    </div>
  </section>
  <section className="section topline product-page-more">
    <div className="shell">
      {types && <div className="product-subsection">
        <h2 className="section-title">{types.title}</h2>
        <PhotoGallery className="product-photo-gallery product-types square-photos" images={types.items.map((item) => ({ src: item.image, alt: `Euro Forge ${title}: ${item.name}`, caption: item.name }))} label={`${code ?? name}: ${types.title.toLowerCase()}`} objectFit="contain" sizes="(max-width: 760px) 50vw, 25vw" />
      </div>}
      {specs && <ProductSpecs specs={specs} title={title} />}
      {applications.length > 0 && <div className="product-subsection">
        <h2 className="section-title">Applications</h2>
        <p className="muted application-note">Pictures show typical jobs and some are AI-generated illustrations. The tools pictured may differ from Euro Forge products.</p>
        <PhotoGallery className="application-gallery" images={applications} label={`${code ?? name}: applications`} sizes="(max-width: 480px) 100vw, 50vw" />
      </div>}
      {images.length > 1 && <div className="product-subsection">
        <h2 className="section-title">More photos of {code ?? name}</h2>
        <PhotoGallery className={`product-photo-gallery${squarePhotos ? " square-photos" : ""}`} images={images.slice(1).map((src, index) => ({ src, alt: `Euro Forge ${title}, photo ${index + 2}` }))} label={`${code ?? name} product photos`} objectFit="contain" />
      </div>}
      {related.length > 0 && <div className="product-subsection">
        <h2 className="section-title">Related {family.toLowerCase()} products</h2>
        <div className="related-list">{related.map((item) => <Link className="related-link" href={item.href} key={item.href}>{item.label}</Link>)}</div>
      </div>}
      <nav aria-label="Related product information" className="product-info-links">
        <span className="label">More buyer information</span>
        <Link href="/manufacturing">Manufacturing overview</Link>
        <Link href="/quality">Quality information</Link>
        <Link href="/catalogue">Product catalogue</Link>
      </nav>
      <Link className="back-link" href={back.href}>{back.label}</Link>
    </div>
  </section></>;
}
