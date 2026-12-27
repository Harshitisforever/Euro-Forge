export type NewlyDevelopedProduct = {
  id: string;
  name: string;
  description: string;
  image?: string;
  reference?: string;
  category?: string;
};

export const newlyDevelopedProducts: NewlyDevelopedProduct[] = [];
