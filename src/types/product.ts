export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
}

export type CreateProductInput = Omit<Product, 'id'>;
