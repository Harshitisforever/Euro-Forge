import { products } from "@/data/products";

export type ToolListing = {
  reference: string;
  name?: string;
  image?: string;
  /** Further photos; the first is `image`. */
  images?: string[];
  model?: string;
  /** Slug of the ToolGroup this listing belongs to. */
  group?: string;
  standard?: string;
  detailsPending?: boolean;
};

export type ToolGroup = {
  slug: string;
  name: string;
  description?: string;
};

export type ToolCategory = {
  slug: string;
  name: string;
  description: string;
  /** EF references from the automotive product data to list in this category. */
  productReferences?: number[];
  /** Sub-ranges shown as a filter on the category page, and as a nav submenu when navGroups is set. */
  groups?: ToolGroup[];
  navGroups?: boolean;
  products: ToolListing[];
  emptyMessage: string;
};

const productPhotos = "/assets/euro forge product";
const spannerPhotos = "/assets/tools/spanners";
const vicePhotos = "/assets/tools/vices";

export const toolCategories: ToolCategory[] = [
  {
    slug: "woodworking",
    name: "Woodworking Tools",
    description: "Euro Forge hand planes for woodworking: a jack plane for general stock removal and flattening, and a block plane for end grain and fine trimming.",
    productReferences: [131, 132],
    products: [],
    emptyMessage: "Woodworking tools will be listed here as they become available.",
  },
  {
    slug: "plumbing",
    name: "Plumbing Tools",
    description: "Water pump pliers and pipe wrenches for gripping, turning and holding pipes and fittings.",
    products: [
      { reference: "A-137", name: "Water Pump Plier – Channel Type", image: `${productPhotos}/A-137.png` },
      { reference: "A-138", name: "Water Pump Plier – Slip Joint Type", image: `${productPhotos}/A-138.png` },
      { reference: "A-145", name: "Pipe Wrench – Stillson Type", image: `${productPhotos}/A-145.png` },
    ],
    emptyMessage: "Plumbing tools will be listed here as they become available.",
  },
  {
    slug: "spanners",
    name: "Spanners",
    description: "Open end, ring, combination and slogging spanners, with special-purpose wrenches for gas fittings, flare nuts and obstructed fasteners.",
    groups: [
      { slug: "open-end", name: "Open End Spanners", description: "Single and double open end spanners in short and long patterns, for quick access to nuts and bolts from the side." },
      { slug: "ring", name: "Ring Spanners", description: "Bihexagonal and double ended ring spanners in deep, shallow and construction patterns, for a secure grip around the full fastener." },
      { slug: "combination", name: "Combination Spanners", description: "Combination spanners with an open end and a ring end of the same size, including standard and elliptical models." },
      { slug: "slogging", name: "Slogging Spanners", description: "Heavy-duty open jaw and ring slogging spanners, struck with a hammer to free or tighten large, seized fasteners." },
      { slug: "special", name: "Special Purpose Spanners & Wrenches", description: "Gas, stubby, flare nut, S type obstruction and C type halfmoon wrenches for fittings and fasteners that standard spanners cannot reach." },
    ],
    products: [
      { reference: "A-100", name: "Double Open End Spanner – Short Pattern", group: "open-end", image: `${spannerPhotos}/A-100.jpg` },
      { reference: "A-101", name: "Double Open End Spanner – Long Pattern", group: "open-end", standard: "DIN 3110, ISO 3318, ISO 1085", image: `${spannerPhotos}/A-101.jpg` },
      { reference: "A-102", name: "Bihexagonal Ring Spanner – Deep Offset", group: "ring", standard: "IS 838, ISO 3318", image: `${spannerPhotos}/A-102.jpg` },
      { reference: "A-103", name: "Bihexagonal Ring Spanner – Shallow Offset", group: "ring", image: `${spannerPhotos}/A-103.jpg` },
      { reference: "A-104", name: "Bihexagonal Ring Spanner – Construction Wrench", group: "ring", image: `${spannerPhotos}/A-104.jpg` },
      { reference: "A-105", name: "Double Ended Ring Spanner", group: "ring", standard: "DIN 837, ISO 3318", image: `${spannerPhotos}/A-105.jpg` },
      { reference: "A-106", name: "Gas Spanner", group: "special", image: `${spannerPhotos}/A-106.jpg` },
      { reference: "A-107", name: "Combination Spanner", group: "combination", standard: "DIN 3113 Form A, ISO 3318", image: `${spannerPhotos}/A-107.jpg` },
      { reference: "A-108", name: "Combination Spanner – Elliptical Model", group: "combination", standard: "DIN 3113 Form A, ISO 3318", image: `${spannerPhotos}/A-108.jpg` },
      { reference: "A-109", name: "Combination Spanner", group: "combination", standard: "DIN 3113 Form B, ISO 3318", image: `${spannerPhotos}/A-109.jpg` },
      { reference: "A-109/J", name: "Combination Spanner", group: "combination", standard: "DIN 3113 Form B, ISO 3318", image: `${spannerPhotos}/A-109-J.jpg` },
      { reference: "A-110", name: "Stubby Spanner", group: "special", image: `${spannerPhotos}/A-110.jpg` },
      { reference: "A-112", name: "Single Ended Ring Spanner", group: "ring", standard: "DIN 3111", image: `${spannerPhotos}/A-112.jpg` },
      { reference: "A-113", name: "Single Open End Spanner", group: "open-end", standard: "DIN 894", image: `${spannerPhotos}/A-113.jpg` },
      { reference: "A-114", name: "Double Open End Spanner", group: "open-end", standard: "DIN 895, ROCT 2839", image: `${spannerPhotos}/A-114.jpg` },
      { reference: "A-115", name: "Single Ended Open Jaw Slogging Spanner", group: "slogging", standard: "DIN 133", image: `${spannerPhotos}/A-115.jpg` },
      { reference: "A-117", name: "Bihexagonal Ring Slogging Spanner", group: "slogging", standard: "DIN 7444", image: `${spannerPhotos}/A-117.jpg` },
      { reference: "A/S/FN", name: "Flare Nut Wrench", group: "special", standard: "DIN 3118", image: `${spannerPhotos}/A-S-FN.jpg` },
      { reference: "A/S/ST", name: "S Type Obstruction Wrench", group: "special", image: `${spannerPhotos}/A-S-ST.jpg` },
      { reference: "AJ-116", name: "C Type Halfmoon Wrench", group: "special", image: `${spannerPhotos}/AJ-116.jpg` },
    ],
    emptyMessage: "Spanner products will be added here soon.",
  },
  {
    slug: "vices",
    name: "Vices",
    description: "Industrial vices for secure workpiece holding in workshops, manufacturing and machining: fabricated steel, cast iron and drop-forged bench vices, machine, drill and portable table vices, in fixed or swivel-base designs.",
    navGroups: true,
    groups: [
      { slug: "bench-vice", name: "Bench Vices", description: "Fabricated steel, cast iron and drop-forged bench vices, with tool room, pipe, offset and baby vice models, in fixed or swivel-base designs for workshop benches." },
      { slug: "machine-vice", name: "Machine Vice", description: "Angular and milling machine vices that hold workpieces securely on machine tables during machining." },
      { slug: "woodworking-vice", name: "Woodworking Vice", description: "Vices for holding timber at the woodworking bench." },
      { slug: "table-vice", name: "Table Vice", description: "Portable table vices and baby vices that clamp onto a table or bench edge, including the parallel vice." },
      { slug: "drill-vice", name: "Drill Vice", description: "Drill vices that hold workpieces flat and steady on the drill press table." },
      { slug: "clamps", name: "Clamps", description: "Clamps for holding workpieces in place." },
    ],
    products: [
      { reference: "A-194", name: "Fabricated Steel Vice – Light Duty Fixed/Swivel", group: "bench-vice", image: `${vicePhotos}/A-194-fabricated.jpg` },
      { reference: "A-194", name: "Tool Room Vice", group: "bench-vice", image: `${vicePhotos}/A-194-tool-room.jpg` },
      { reference: "A-195", name: "Fabricated Steel Vice – 3 in 1", group: "bench-vice", image: `${vicePhotos}/A-195.jpg` },
      { reference: "A-196/197", name: "Drop Forged Bench Vice – Fixed/Swivel", group: "bench-vice", image: `${vicePhotos}/A-196-197.jpg` },
      { reference: "A-196/UBV", name: "Utility Bench Vice – Fixed/Swivel", group: "bench-vice", image: `${vicePhotos}/A-196-UBV.jpg` },
      { reference: "A-198", name: "Cast Iron Bench Vice – Fixed/Swivel Base", group: "bench-vice", image: `${vicePhotos}/A-198.jpg` },
      { reference: "A-198/S", name: "Professional Industrial Bench Vice – Fixed/Swivel", group: "bench-vice", image: `${vicePhotos}/A-198-S.jpg` },
      { reference: "A-198MULTI", name: "Multi Purpose Bench Vice", group: "bench-vice", image: `${vicePhotos}/A-198MULTI.jpg` },
      { reference: "A-199", name: "CI Cylindrical Bench Vice – Fixed/Swivel", group: "bench-vice", image: `${vicePhotos}/A-199.jpg` },
      { reference: "A-200", name: "Unigrip Vice", group: "bench-vice", image: `${vicePhotos}/A-200.jpg` },
      { reference: "A-201/PT", name: "Pipe Vice – Pillar Type", group: "bench-vice", image: `${vicePhotos}/A-201-PT.jpg` },
      { reference: "A-202", name: "Offset Steel Bench Vice", group: "bench-vice", image: `${vicePhotos}/A-202.jpg` },
      { reference: "A-207", name: "Baby Vice – Bench Vice Model, Swivel Base", group: "bench-vice", image: `${vicePhotos}/A-207.jpg` },
      { reference: "A/V/TRL", name: "Tie Rod End Lifter", group: "bench-vice", image: `${vicePhotos}/A-V-TRL.jpg` },
      { reference: "AJ-198/DR", name: "Bench Vice – Double Rib with Steel Nut", group: "bench-vice", image: `${vicePhotos}/AJ-198-DR.jpg` },
      { reference: "A-203", name: "Angular Machine Vice", group: "machine-vice", image: `${vicePhotos}/A-203.jpg` },
      { reference: "A-204", name: "Milling Machine Vice – Fixed/Swivel Base", group: "machine-vice", image: `${vicePhotos}/A-204.jpg` },
      { reference: "A-201/DV", name: "Drill Vice – Standard", group: "drill-vice", image: `${vicePhotos}/A-201-DV.jpg` },
      { reference: "A-194", name: "Parallel Vice", group: "table-vice", image: `${vicePhotos}/A-194-parallel.jpg` },
      { reference: "A-198/PV", name: "Portable Table Vice – Clamp Type", group: "table-vice", image: `${vicePhotos}/A-198-PV.jpg` },
      { reference: "A-205/206", name: "Baby Vice – Clamp Type / Swivel Base", group: "table-vice", image: `${vicePhotos}/A-205-206.jpg` },
    ],
    emptyMessage: "Products in this range will be added here soon.",
  },
];

export function getToolCategory(slug: string): ToolCategory | undefined {
  return toolCategories.find((category) => category.slug === slug);
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function toolSlug(listing: ToolListing): string {
  return slugify(`${listing.reference} ${listing.name ?? ""}`);
}

/** Every listing shown in a category, including EF products pulled in by reference. */
export function toolListings(category: ToolCategory): ToolListing[] {
  const referenced = (category.productReferences ?? []).flatMap((reference) => {
    const product = products.find((item) => item.reference === reference);
    return product ? [{ reference: `EF ${product.reference}`, name: product.name, image: product.image, images: product.images, model: product.model }] : [];
  });
  return [...referenced, ...category.products];
}

export function getToolListing(category: ToolCategory, slug: string): ToolListing | undefined {
  return toolListings(category).find((listing) => toolSlug(listing) === slug);
}

/** The group a listing belongs to, or the category itself, as the "family" shown on cards and detail pages. */
export function toolFamily(category: ToolCategory, listing: ToolListing): { name: string; description: string; href: string } {
  const group = category.groups?.find(({ slug }) => slug === listing.group);
  return group
    ? { name: group.name, description: group.description ?? category.description, href: `/tools/${category.slug}?type=${group.slug}` }
    : { name: category.name, description: category.description, href: `/tools/${category.slug}` };
}
