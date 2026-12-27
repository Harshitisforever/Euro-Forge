import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolCategoryPage } from "@/components/tools/ToolCategoryPage";
import { getToolCategory, toolCategories } from "@/data/tool-categories";
import { pageMetadata } from "@/lib/page-metadata";

export function generateStaticParams() {
  return toolCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getToolCategory(slug);
  return category
    ? pageMetadata(category.name, category.description, `/tools/${category.slug}`)
    : { title: "Tool range not found" };
}

export default async function ToolsCategoryRoute({ params, searchParams }: { params: Promise<{ category: string }>; searchParams: Promise<{ type?: string }> }) {
  const { category: slug } = await params;
  const { type } = await searchParams;
  const category = getToolCategory(slug);
  if (!category) notFound();

  return <ToolCategoryPage category={category} initialGroup={type} />;
}
