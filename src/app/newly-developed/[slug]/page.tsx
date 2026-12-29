import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { newlyDevelopedHref, newlyDevelopedProducts } from "@/data/newly-developed";
import { pageMetadata } from "@/lib/page-metadata";

type Params = { params: Promise<{ slug: string }> };

const findProduct = (slug: string) => newlyDevelopedProducts.find((product) => product.id === slug);

export function generateStaticParams() {
  return newlyDevelopedProducts.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return product ? pageMetadata(product.name, product.description, newlyDevelopedHref(product)) : { title: "Product not found" };
}

export default async function NewlyDevelopedProductPage({ params }: Params) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  return <ProductDetail
    back={{ label: "Back to newly developed products", href: "/products#newly-developed" }}
    breadcrumbs={[
      { label: "Newly developed", href: "/products#newly-developed" },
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
    related={newlyDevelopedProducts.filter((item) => item.id !== product.id).map((item) => ({ label: item.name, href: newlyDevelopedHref(item) }))}
  />;
}
