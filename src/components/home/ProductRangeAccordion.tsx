import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AssetImage } from "@/components/ui/AssetImage";
import { categories, products } from "@/data/products";
import { newlyDevelopedHref, newlyDevelopedProducts } from "@/data/newly-developed";
import { toolCategories } from "@/data/tool-categories";
import { publicAssetIfAvailable } from "@/lib/public-asset";

type RangeCard = { key: string; title: string; meta: string; href: string; image?: string };
type Range = { id: string; name: string; summary: string; count: number; href?: string; cta?: string; cards: RangeCard[] };

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Builds the home page ranges in the same order as the header's Products menu. */
function buildRanges(): Range[] {
  const automotive: Range = {
    id: "automotive",
    name: "Automotive Tools",
    summary: `${categories.length} families of wheel, socket, drive and workshop tools.`,
    count: products.length,
    href: "/products",
    cta: `Browse all ${products.length} automotive tools`,
    cards: categories.map((category) => {
      const image = products.find((product) => product.familySlug === category.slug)?.image;
      return { key: category.slug, title: category.name, meta: plural(category.count, "product"), href: `/products?family=${category.slug}#product-index`, image: image ? publicAssetIfAvailable(image) : undefined };
    }),
  };

  const merchandising: Range = {
    id: "merchandising",
    name: "Merchandising Products",
    summary: "Woodworking tools, plumbing tools, spanners and vices.",
    count: toolCategories.reduce((total, category) => total + category.products.length, 0),
    cards: toolCategories.map((category) => ({
      key: category.slug,
      title: category.name,
      meta: plural(category.products.length, "product"),
      href: `/tools/${category.slug}`,
      image: category.products.map((item) => item.image && publicAssetIfAvailable(item.image)).find(Boolean),
    })),
  };

  const newlyDeveloped: Range = {
    id: "newly-developed",
    name: "Newly Developed",
    summary: newlyDevelopedProducts.length ? "The latest additions to the Euro Forge range." : "New tools from our development line, coming soon.",
    count: newlyDevelopedProducts.length,
    href: "/products#newly-developed",
    cta: "See newly developed tools",
    cards: newlyDevelopedProducts.map((item) => ({
      key: item.id,
      title: item.name,
      meta: item.variants ? plural(item.variants.length, "product") : "New",
      href: newlyDevelopedHref(item),
      image: publicAssetIfAvailable(item.images[0]),
    })),
  };

  return [newlyDeveloped, automotive, merchandising];
}

export function ProductRangeAccordion() {
  const ranges = buildRanges();
  return <div className="range-list">
    {ranges.map((range) => {
      const thumbs = range.cards.map((card) => card.image).filter((image): image is string => Boolean(image)).slice(0, 4);
      return <details className="range" id={`range-${range.id}`} key={range.id} name="product-range">
        <summary className="range-summary">
          <span className="range-heading">
            <span className="range-name">{range.name}</span>
            <span className="range-copy">{range.summary}</span>
          </span>
          <span aria-hidden className="range-thumbs">
            {thumbs.map((src) => <span className="range-thumb" key={src}><img alt="" loading="lazy" src={src} /></span>)}
          </span>
          <span className="range-count">{range.count ? plural(range.count, "product") : "Coming soon"}</span>
          <ChevronDown aria-hidden className="range-chevron" size={20} />
        </summary>
        <div className="range-body">
          {range.cards.length > 0 ? <div className="family-grid range-grid">
            {range.cards.map((card) => <Link className="family-card" href={card.href} key={card.key}>
              {card.image ? <AssetImage alt={`${card.title} by Euro Forge`} className="family-card-image" label={`${card.title} product photography`} objectFit="contain" src={card.image} /> : null}
              <div><h3>{card.title}</h3><span className="family-number">{card.meta}</span></div>
            </Link>)}
          </div> : <p className="range-empty">We are finishing development on new tools. Ask the team what is coming next.</p>}
          {range.href && <div className="section-action-row range-actions">
            <Link className="btn btn-primary" href={range.href}>{range.cta}</Link>
            {range.cards.length === 0 && <Link className="btn" href="/contact">Ask about new tools</Link>}
          </div>}
        </div>
      </details>;
    })}
  </div>;
}
