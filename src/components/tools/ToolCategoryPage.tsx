import Link from "next/link";
import { ToolListingGrid } from "@/components/tools/ToolListingGrid";
import { type ToolCategory, toolFamily, toolListings, toolSlug } from "@/data/tool-categories";
import { publicAssetIfAvailable } from "@/lib/public-asset";

export function ToolCategoryPage({ category, initialGroup }: { category: ToolCategory; initialGroup?: string }) {
  const group = category.groups?.some(({ slug }) => slug === initialGroup) ? initialGroup : "all";

  return <section className="page-hero tools-category-page">
    <div className="shell">
      <header style={{ marginTop: "var(--space-xl)" }}>
        <h1 className="display">{category.name}</h1>
        <p className="body-copy">{category.description}</p>
      </header>
      <ToolListingGrid
        categoryName={category.name}
        emptyMessage={category.emptyMessage}
        groups={category.groups}
        initialGroup={group}
        key={group}
        listings={toolListings(category).map((item) => {
          const family = toolFamily(category, item);
          return {
            ...item,
            image: item.image ? publicAssetIfAvailable(item.image) : undefined,
            href: item.name ? `/tools/${category.slug}/${toolSlug(item)}` : undefined,
            familyName: family.name,
            description: family.description,
          };
        })}
      />
    </div>
  </section>;
}
