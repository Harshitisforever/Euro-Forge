import { productImages } from "@/data/product-images";

export type ShowcaseTool = {
  id: "cross" | "wheel-nut" | "angle" | "l-shape" | "tubular" | "spark-plug" | "t-bar";
  tab: string;
  title: string;
  copy: string;
  link: string;
  family: string;
  photo: string;
};

/** Order here is the order the tools appear on scroll. Each id has a model in ToolModels.tsx. */
export const showcaseTools: ShowcaseTool[] = [
  { id: "cross", tab: "Cross wheel", title: "Cross wheel wrench", copy: "Four socket ends. One welded tool.", link: "See cross wheel wrenches", family: "cross-wheel", photo: productImages[104][0] },
  { id: "wheel-nut", tab: "Wheel nut", title: "Heavy duty wheel nut wrench", copy: "A socket at each end, turned with a sliding tommy bar.", link: "See wheel nut wrenches", family: "wheel-nut", photo: productImages[100][0] },
  { id: "angle", tab: "Angle socket", title: "Angle socket wrench", copy: "For recessed fasteners and tight service areas.", link: "See angle socket wrenches", family: "angle-socket", photo: productImages[106][0] },
  { id: "l-shape", tab: "L-shape", title: "L-shape spanner", copy: "One bent bar, in a choice of lengths, sizes and finishes.", link: "See L-shape spanners", family: "l-shape", photo: productImages[108][0] },
  { id: "tubular", tab: "Tubular", title: "Tubular box spanner", copy: "Hexagon ends, with cross holes for the tommy bar.", link: "See tubular spanners", family: "tubular", photo: productImages[111][0] },
  { id: "spark-plug", tab: "Spark plug", title: "Swivel spark plug spanner", copy: "The joint bends to reach plugs in tight engine bays.", link: "See spark plug tools", family: "spark-plug", photo: productImages[113][0] },
  { id: "t-bar", tab: "Sliding T-bar", title: "Sliding T-bar", copy: "The head slides along the bar, and sockets fit the square drive.", link: "See drive and socket tools", family: "drive-tools", photo: productImages[116][0] },
];
