"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import type { ToolGroup, ToolListing } from "@/data/tool-categories";

export type ToolCard = ToolListing & { href?: string; familyName: string; description: string };

export function ToolListingGrid({ categoryName, emptyMessage, groups, initialGroup = "all", listings }: {
  categoryName: string;
  emptyMessage: string;
  groups?: ToolGroup[];
  initialGroup?: string;
  /** Listings with `image` already resolved to an existing public asset (or undefined). */
  listings: ToolCard[];
}) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(initialGroup);
  const groupName = (slug?: string) => groups?.find((item) => item.slug === slug)?.name;

  const inGroup = useMemo(() => listings.filter((item) => group === "all" || item.group === group), [group, listings]);
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return inGroup;
    return inGroup.filter((item) => `${item.reference} ${item.name ?? ""} ${item.standard ?? ""}`.toLowerCase().includes(needle));
  }, [inGroup, query]);

  return <div style={{ marginTop: "var(--space-xl)" }}>
    {(listings.length > 3 || groups) && <div className="product-toolbar">
      <label className="search-field"><Search aria-hidden size={17} /><span className="sr-only">Search {categoryName}</span><input aria-label="Search by name or model number" onChange={(event) => setQuery(event.target.value)} placeholder="Search name or model number" value={query} /></label>
      {groups && <select aria-label={`Filter ${categoryName}`} className="filter-select" onChange={(event) => setGroup(event.target.value)} value={group}>
        <option value="all">All {categoryName}</option>
        {groups.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
      </select>}
      <span aria-live="polite" className="product-count" role="status">{visible.length} {visible.length === 1 ? "product" : "products"}</span>
    </div>}

    {inGroup.length === 0 ? <div className="new-products-empty" role="status">
      <div className="new-products-empty-copy">
        <h2>{groupName(group) ?? "More tools"} coming soon</h2>
        <p>{emptyMessage}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}>
          <Link className="btn" href={`/contact?product=${encodeURIComponent(groupName(group) ?? categoryName)}`}>Ask us about this range</Link>
          {groups && <button className="btn" onClick={() => setGroup("all")} type="button">Show all {categoryName.toLowerCase()}</button>}
        </div>
      </div>
      <div aria-hidden className="new-products-empty-mark">
        <span>EF</span>
        <small>Coming soon</small>
      </div>
    </div> : visible.length === 0 ? <div className="empty-state">
      <p className="empty-state-title">No tools match that search</p>
      <p className="muted">Try a shorter word or a model number such as {inGroup[0].reference}.</p>
      <button className="btn" onClick={() => setQuery("")} type="button">Clear search</button>
    </div> : <div aria-label={groupName(group) ?? categoryName} className="product-grid">
      {visible.map((item) => {
        const label = item.name ?? "Product details to be added";
        const body = <>
          <AssetImage
            alt={item.name ? `Euro Forge ${item.reference} ${item.name}` : ""}
            label={`Photo coming soon: ${item.reference}`}
            objectFit="contain"
            src={item.image}
          />
          <div className="product-card-info">
            <h3>{label}</h3>
            <span className="product-reference">{item.reference} <span className="product-card-family">{item.familyName}</span></span>
            <p>{item.detailsPending ? "Product name, images and specifications will be added soon." : item.description}</p>
            <span className="card-action">{item.href ? "View product" : "Enquire about this tool"}</span>
          </div>
        </>;
        const key = `${item.reference}-${label}`;
        return item.href
          ? <Link className="product-card" href={item.href} key={key}>{body}</Link>
          : <Link className="product-card" href={`/contact?product=${encodeURIComponent(item.reference)}`} key={key}>{body}</Link>;
      })}
    </div>}
  </div>;
}
