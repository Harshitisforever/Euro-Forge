export type NewlyDevelopedProduct = {
  /** Also the page address: /newly-developed/<id>. */
  id: string;
  name: string;
  description: string;
  details: string[];
  /** First image is used on cards and as the main product photo. */
  images: string[];
  /** Short line under the name on cards. */
  cardNote?: string;
  /** Products sold under this one card. The page then lists them instead of showing a single product. */
  variants?: NewlyDevelopedProduct[];
};

const photos = (name: string, count: number) => Array.from({ length: count }, (_, index) => `/assets/newly-developed/${name}-${index + 1}.jpg`);

export const newlyDevelopedProducts: NewlyDevelopedProduct[] = [
  {
    id: "breaker-bar",
    name: "Breaker Bar",
    description: "Two flex-head breaker bars. Both are available in customizable length.",
    cardNote: "Customizable length",
    details: [],
    images: photos("breaker-bar-half-inch", 1),
    variants: [
      {
        id: "breaker-bar-half-inch",
        name: 'Breaker Bar 1/2" Flex Head',
        description: 'A 1/2" drive breaker bar with a standard flex head and a knurled grip. Made in the length you need.',
        cardNote: "Customizable length",
        details: ['1/2" square drive', "Standard flex head", "Knurled metal grip", "Customizable length"],
        images: photos("breaker-bar-half-inch", 3),
      },
      {
        id: "breaker-bar-dual-drive",
        name: 'Breaker Bar 1/2" & 3/4" Flex Head',
        description: 'One breaker bar with both 1/2" and 3/4" drives on a standard flex head. Made in the length you need.',
        cardNote: "Customizable length",
        details: ['1/2" and 3/4" square drives on one head', "Standard flex head", "Ribbed handle grip", "Customizable length"],
        images: photos("breaker-bar-dual-drive", 2),
      },
    ],
  },
  {
    id: "bent-bar",
    name: "Bent Bar",
    description: "A three-piece bar with an angled end section. The parts join through a centre sleeve and come apart again for storage.",
    details: ["Three-piece construction", "Angled section with a slotted end", "Centre connecting sleeve", "Spring-button locking"],
    images: ["/assets/newly-developed/bent-bar-1.jpg", "/assets/newly-developed/bent-bar-assembled.jpg"],
  },
  {
    id: "d-ring",
    name: "D-Ring",
    description: "A forged lashing D-ring supplied with a formed bracket that wraps around its straight side.",
    details: ["Forged ring", "Separate formed bracket"],
    images: photos("d-ring", 3),
  },
  {
    id: "speeder-brace",
    name: "Speeder Brace",
    description: "A cranked brace with a square drive and a knurled handle, for running fasteners in and out quickly.",
    details: ["Square drive", "Cranked one-piece bar", "Knurled handle"],
    images: photos("speeder-brace", 1),
  },
  {
    id: "automotive-pry-bar",
    name: "Automotive Pry Bar",
    description: "A straight pry bar with an angled flat tip and a black handle, shown here in four lengths.",
    details: ["Angled flat tip", "Black handle grip", "Four lengths shown"],
    images: photos("pry-bar", 4),
  },
];

/** Every product with its own page, including the ones grouped under a card. */
export const newlyDevelopedPages = newlyDevelopedProducts.flatMap((product) => [product, ...(product.variants ?? [])]);

export const newlyDevelopedHref = (product: NewlyDevelopedProduct) => `/newly-developed/${product.id}`;
