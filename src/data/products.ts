import { productImages } from "@/data/product-images";

export type Product = {
  reference: number;
  name: string;
  family: string;
  familySlug: string;
  description: string;
  details: string[];
  image: string;
  images: string[];
  model?: string;
};

type Family = {
  name: string;
  slug: string;
  description: string;
  refs: [number, string][];
  details: string[];
};

const families: Family[] = [
  {
    name: "Wheel Nut Wrenches",
    slug: "wheel-nut",
    description: "Heavy-duty wheel nut wrenches, tommy bars, single-ended wheel spanners and T-handles for roadside, fleet and workshop use.",
    refs: [[100, "Heavy Duty Wheel Nut Wrench"], [101, "Tommy Bar"], [102, "Single Ended Wheel Spanner"], [103, "T-Handle Spanner"]],
    details: ["Carbon steel / CRV steel options", "Hardened socket ends where specified", "Chrome-plated, polished, zinc, nickel or black finishes, depending on product", "Sliding tommy bar where specified"],
  },
  {
    name: "Cross Wheel Wrenches (Lugwrench)",
    slug: "cross-wheel",
    description: "Cross and jumbo cross wheel spanners built around welded construction, reinforced options and practical socket combinations.",
    refs: [[104, "Cross Wheel / Lug Wrench"], [105, "Jumbo Cross Wheel Spanner"]],
    details: ["High-grade carbon steel / CRV steel options", "Durable welded construction", "Reinforced and non-reinforced options where applicable", "Zinc, chrome, nickel or black finishes, as specified"],
  },
  {
    name: "Angle Socket Wrenches",
    slug: "angle-socket",
    description: "Elbow-milled and through-hole angle socket wrenches for recessed fasteners, long studs and constrained service areas.",
    refs: [[106, "Angle Socket Wrench, Elbow Milled"], [107, "Angle Socket Wrench With Hole"]],
    details: ["Chrome vanadium steel options", "Fully hardened and plated finishes", "Deep sockets", "Six-point / twelve-point options where specified", "Through-hole format for long studs"],
  },
  {
    name: "L-Shape Spanners",
    slug: "l-shape",
    description: "Single and dual-side L-shape spanners with multiple lengths, socket sizes, finish choices and optional connecting formats.",
    refs: [[108, "L-Shape Spanner"], [109, "L-Shape Spanner, Dual Side"]],
    details: ["Carbon steel / CRV steel", "Hardened variants", "Dual socket ends where applicable", "Chrome, zinc or powder-painted finishes"],
  },
  {
    name: "Tubular Spanners",
    slug: "tubular",
    description: "Solid tubular, tubular box and heavy-duty tubular box spanners covering compact access, long studs and specialist service requirements.",
    refs: [[110, "Solid Tubular Box Spanner"], [111, "Tubular Box Spanner"], [114, "Heavy Duty Tubular Box Spanner"]],
    details: ["CRV steel where specified", "ERW carbon-steel tube", "Hardened socket ends", "Tommy-bar access", "Heavy-duty construction", "Chrome or zinc-plated finishes"],
  },
  {
    name: "Spark Plug Tools",
    slug: "spark-plug",
    description: "Tubular spark plug spanners and swivel-handle formats designed for direct plug removal and installation in tight engine bays.",
    refs: [[112, "Spark Plug Spanner"], [113, "Spark Plug With Swivel Handle"]],
    details: ["ERW tube construction", "Rubber insert options", "Hot-stamped construction where applicable", "Polypropylene T-handle options", "Zinc, nickel or chrome-plated finishes"],
  },
  {
    name: "Drive & Socket Tools",
    slug: "drive-tools",
    description: "L-handles, sliding T-bars, extension bars, sockets and adapters that connect the operator to the fastener with practical drive options.",
    refs: [[115, "L-Handle"], [116, "Sliding T-Bar"], [117, "Sliding T-Bar Dual Type"], [118, "Extension Bar"], [119, "Socket With Hole"], [120, "Socket With Square Drive"], [121, "Socket Adapter"]],
    details: ["Carbon steel / CRV steel", "Fully hardened where specified", "Multiple square-drive options", "Spring-loaded retaining ball where applicable", "Chrome, zinc, matt, black or phosphate finishes, as specified", "Hot-stamped adapter construction where specified"],
  },
  {
    name: "Garage & Workshop",
    slug: "workshop",
    description: "Tyre levers, pullers, lubrication tools, vices, planes, pliers, cutters and specialist service tools extending beyond wheel work.",
    refs: [[122, "Tyre Lever"], [123, "Telescopic L-Shaped Wrench"], [124, "Spring Puller"], [125, "Grease Gun"], [126, "Pump Oiler, Perfetto Type"], [127, "Pump Oiler, Rigid Type"], [128, "Suction Gun"], [129, "Oil Filter Wrenches"], [130, "Baby Vice Clamp & Swivel Base"], [131, "Jack Plane"], [132, "Block Plane"], [133, "Water Pump Plier, Groove Joint"], [134, "Top Cutter"], [135, "Bearing Puller"], [136, "Tin Cutter"], [137, "Piston Ring Compressor"], [138, "5 Piece Shower Wrench Set"]],
    details: [],
  },
];

export const categories = families.map(({ name, slug, description, refs }) => ({
  name,
  slug,
  description,
  count: refs.length,
}));

export const products: Product[] = families.flatMap((family) =>
  family.refs.map(([reference, name]) => ({
    reference,
    name,
    family: family.name,
    familySlug: family.slug,
    description: family.description,
    details: family.details,
    image: productImages[reference][0],
    images: productImages[reference],
    model: `/assets/models/EF-${reference}.glb`,
  })),
);

export function productSlug(product: Product): string {
  return `ef-${product.reference}-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => productSlug(product) === slug);
}
