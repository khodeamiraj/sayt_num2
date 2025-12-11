export type ProductCategory = 'seat' | 'guide' | 'shim' | 'cylinder-head';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  imageHint: string;
  code?: string;
  outerDiameter?: string;
  innerDiameter?: string;
  height?: string;
  quantityPerSet?: number;
  description: string;
}
