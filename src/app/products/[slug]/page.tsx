import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getApplications } from "@/data/applications";
import { productTypes } from "@/data/product-types";
import { getProductBySlug, products, productSlug } from "@/data/products";
import { productSpecs } from "@/data/product-specs";
import { ProductDetail } from "@/components/products/ProductDetail";

export function generateStaticParams() {
  return products.map((product) => ({ slug: productSlug(product) }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return product ? {
    title: `EF ${product.reference} ${product.name}`,
    description: `EF ${product.reference} ${product.name} from Euro Forge, within the ${product.family} automotive hand tools range. Enquire for verified product specifications.`,
    alternates: { canonical: `/products/${slug}` },
    openGraph: {
      title: `EF ${product.reference} ${product.name}`,
      description: `Euro Forge ${product.family.toLowerCase()} product EF ${product.reference}: ${product.name}.`,
      type: "website",
      url: `/products/${slug}`,
    },
    twitter: {
      card: "summary",
      title: `EF ${product.reference} ${product.name}`,
      description: `Euro Forge ${product.family.toLowerCase()} product EF ${product.reference}: ${product.name}.`,
    },
  } : { title: "Product not found", alternates: { canonical: `/products/${slug}` } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = products.filter((item) => item.familySlug === product.familySlug && item.reference !== product.reference).slice(0, 3);

  return <ProductDetail
    back={{ label: "Back to product index", href: "/products#product-index" }}
    breadcrumbs={[
      { label: "Product range", href: "/products#product-index" },
      { label: product.family, href: `/products?family=${product.familySlug}#product-index` },
      { label: `EF ${product.reference}` },
    ]}
    code={`EF ${product.reference}`}
    description={product.description}
    details={product.details}
    detailsNote={`These options are offered across this product family. Ask us and we will confirm which ones apply to EF ${product.reference}.`}
    detailsTitle="Options in this family"
    family={product.family}
    images={product.images}
    name={product.name}
    path={`/products/${slug}`}
    specs={productSpecs[product.reference]}
    applications={getApplications(`ef-${product.reference}`)}
    types={productTypes[product.reference]}
    related={related.map((item) => ({ label: `EF ${item.reference} ${item.name}`, href: `/products/${productSlug(item)}` }))}
  />;
}
