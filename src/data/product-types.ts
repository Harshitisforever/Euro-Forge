export type ProductTypes = { title: string; items: { name: string; image: string }[] };

const type = (name: string, file: string) => ({ name, image: `/assets/product-types/${file}.jpg` });

const crossWheelTypes: ProductTypes = {
  title: "Types available",
  items: [
    type("Normal", "cross-normal"),
    type("Folding", "cross-folding"),
    type("Middle box", "cross-middle-box"),
    type("Knurling grip", "cross-knurled"),
    type('One end with 1/2" drive', "cross-half-inch-drive"),
    type("Full coloured grip", "cross-coloured-grip"),
    type('With attachment adapter (1/2" drive)', "cross-adapter"),
  ],
};

const sparkPlugSizes = (photo: string): ProductTypes => ({
  title: "Sizes available",
  items: [
    type("16 mm", `${photo}-16`),
    type("21 mm", `${photo}-21`),
    type("Dual type (16 mm + 21 mm)", "spark-dual"),
  ],
});

/** Types or sizes shown with a photo each on a product's own page, keyed by EF reference. */
export const productTypes: Record<number, ProductTypes> = {
  104: crossWheelTypes,
  105: crossWheelTypes,
  112: sparkPlugSizes("spark-tube"),
  113: sparkPlugSizes("spark-swivel"),
};
