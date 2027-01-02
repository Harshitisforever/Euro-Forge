import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewlyDevelopedRow } from "@/components/products/NewlyDevelopedRow";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getApplications } from "@/data/applications";
import { newlyDevelopedHref, newlyDevelopedPages, newlyDevelopedProducts } from "@/data/newly-developed";
import { pageMetadata } from "@/lib/page-metadata";

type Params = { params: Promise<{ slug: string }> };

const findProduct = (slug: string) => newlyDevelopedPages.find((product) => product.id === slug);

export function generateStaticParams() {
  return newlyDevelopedPages.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return product ? pageMetadata(product.name, product.description, newlyDevelopedHref(product)) : { title: "Product not found" };
}

export default async function NewlyDevelopedProductPage({ params }: Params) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  if (product.variants) return <section className="page-hero product-page-head">
    <div className="shell">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">Home</Link><span aria-hidden>/</span>
        <Link href="/products#newly-developed">Newly developed</Link><span aria-hidden>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>
      <header style={{ marginTop: "var(--space-xl)" }}>
        <h1 className="display product-detail-title">{product.name}</h1>
        <p className="body-copy">{product.description}</p>
        <Link className="btn btn-primary" href={`/contact?product=${encodeURIComponent(product.name)}`} style={{ marginTop: "var(--space-lg)" }}>Enquire about {product.name.toLowerCase()}s</Link>
      </header>
      <NewlyDevelopedRow label={`${product.name} products`} products={product.variants} />
      <Link className="back-link" href="/products#newly-developed">Back to newly developed products</Link>
    </div>
  </section>;

  const group = newlyDevelopedProducts.find((item) => item.variants?.includes(product));
  const related = [...(group?.variants ?? []), ...newlyDevelopedProducts].filter((item) => item !== product && item !== group);

  return <ProductDetail
    back={group ? { label: `Back to ${group.name.toLowerCase()}s`, href: newlyDevelopedHref(group) } : { label: "Back to newly developed products", href: "/products#newly-developed" }}
    breadcrumbs={[
      { label: "Newly developed", href: "/products#newly-developed" },
      ...(group ? [{ label: group.name, href: newlyDevelopedHref(group) }] : []),
      { label: product.name },
    ]}
    description={product.description}
    details={product.details}
    detailsTitle="Features"
    family="Newly developed"
    images={product.images}
    name={product.name}
    squarePhotos
    path={newlyDevelopedHref(product)}
    applications={getApplications(product.id)}
    related={related.map((item) => ({ label: item.name, href: newlyDevelopedHref(item) }))}
  />;
}
