"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories, products, productSlug } from "@/data/products";
import { AssetImage } from "@/components/ui/AssetImage";

export function ProductGrid({ initialCategory = "all", availableImageReferences = [] }: { initialCategory?: string; availableImageReferences?: number[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const visible = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "all" || product.familySlug === category;
    const needle = query.trim().toLowerCase();
    const matchesQuery = !needle || product.name.toLowerCase().includes(needle) || `ef ${product.reference}`.includes(needle) || product.family.toLowerCase().includes(needle);
    return matchesCategory && matchesQuery;
  }), [category, query]);

  // MotionLayer hides cards until they scroll into view. Filtering moves hidden cards
  // into view without re-triggering that reveal, so show them whenever the filter changes.
  const gridRef = useRef<HTMLDivElement>(null);
  const filtered = useRef(false);
  useEffect(() => {
    if (!filtered.current) { filtered.current = true; return; }
    const cards = gridRef.current?.querySelectorAll<HTMLElement>(".product-card");
    if (!cards?.length) return;
    gsap.to(cards, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.04, overwrite: true, clearProps: "transform" });
    ScrollTrigger.refresh();
  }, [category, query]);

  return <div>
    <div className="product-toolbar">
      <label className="search-field"><Search aria-hidden size={17} /><span className="sr-only">Search products</span><input aria-label="Search by product name or EF reference" onChange={(event) => setQuery(event.target.value)} placeholder="Search product name or EF reference" value={query} /></label>
      <select aria-label="Filter by product family" className="filter-select" onChange={(event) => setCategory(event.target.value)} value={category}>
        <option value="all">All product families</option>
        {categories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
      </select>
      <span aria-live="polite" className="product-count" role="status">{visible.length} {visible.length === 1 ? "product reference" : "product references"}</span>
    </div>
    {visible.length === 0 && <div className="empty-state"><p className="empty-state-title">No tools match that search</p><p className="muted">Try a shorter word or an EF number such as 112, or show every family.</p><button className="btn" onClick={() => { setQuery(""); setCategory("all"); }} type="button">Clear search</button></div>}
    <div className="product-grid" ref={gridRef}>
      {visible.map((product) => <Link className="product-card" href={`/products/${productSlug(product)}`} key={product.reference}>
        <AssetImage alt={`Euro Forge EF ${product.reference} ${product.name}`} label={`Photo coming soon: EF ${product.reference}`} objectFit="contain" src={availableImageReferences.includes(product.reference) ? product.image : undefined} />
        <div className="product-card-info">
          <h3>{product.name}</h3>
          <span className="product-reference">EF {product.reference} <span className="product-card-family">{product.family}</span></span>
          <p>{product.description}</p>
          <span className="card-action">View product</span>
        </div>
      </Link>)}
    </div>
  </div>;
}
