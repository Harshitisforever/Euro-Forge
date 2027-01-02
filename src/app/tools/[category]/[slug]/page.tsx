import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getApplications } from "@/data/applications";
import { productSpecs } from "@/data/product-specs";
import { getToolCategory, getToolListing, toolCategories, toolFamily, toolSlug } from "@/data/tool-categories";

export function generateStaticParams() {
  return toolCategories.flatMap((category) => category.products
    .filter((listing) => listing.name)
    .map((listing) => ({ category: category.slug, slug: toolSlug(listing) })));
}

async function resolve(params: Promise<{ category: string; slug: string }>) {
  const { category: categorySlug, slug } = await params;
  const category = getToolCategory(categorySlug);
  const listing = category && getToolListing(category, slug);
  return category && listing?.name ? { category, listing: { ...listing, name: listing.name }, slug } : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return { title: "Product not found" };
  const { category, listing, slug } = found;
  const family = toolFamily(category, listing);
  const title = `${listing.reference} ${listing.name}`;
  const description = `${title} from Euro Forge, within the ${family.name.toLowerCase()} range. Enquire for verified product specifications.`;
  return {
    title,
    description,
    alternates: { canonical: `/tools/${category.slug}/${slug}` },
    openGraph: { title, description, type: "website", url: `/tools/${category.slug}/${slug}` },
    twitter: { card: "summary", title, description },
  };
}

export default async function ToolProductPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const found = await resolve(params);
  if (!found) notFound();
  const { category, listing, slug } = found;
  const family = toolFamily(category, listing);
  const siblings = category.products.filter((item) => item.name && toolSlug(item) !== slug);
  const related = [
    ...siblings.filter((item) => item.group === listing.group),
    ...siblings.filter((item) => item.group !== listing.group),
  ].slice(0, 3);

  const efReference = /^EF[ -](\d+)$/.exec(listing.reference)?.[1];

  return <ProductDetail
    back={{ label: `Back to ${category.name.toLowerCase()}`, href: `/tools/${category.slug}` }}
    breadcrumbs={[
      { label: "Tools" },
      { label: category.name, href: `/tools/${category.slug}` },
      ...(family.name !== category.name ? [{ label: family.name, href: family.href }] : []),
      { label: listing.reference },
    ]}
    code={listing.reference}
    description={family.description}
    details={listing.standard ? [`Standard: ${listing.standard}`] : []}
    detailsTitle="Specifications"
    family={family.name}
    images={listing.images ?? (listing.image ? [listing.image] : [])}
    name={listing.name}
    path={`/tools/${category.slug}/${slug}`}
    specs={efReference ? productSpecs[Number(efReference)] : undefined}
    applications={getApplications(efReference ? `ef-${efReference}` : slug)}
    related={related.map((item) => ({ label: `${item.reference} ${item.name}`, href: `/tools/${category.slug}/${toolSlug(item)}` }))}
  />;
}
