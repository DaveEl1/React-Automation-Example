import { useCallback, useEffect, useState } from 'react';
import type { ProductsApiClient } from '../api/productsApi';
import type { CreateProductInput, Product } from '../types/product';

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
  createProduct: (input: CreateProductInput) => Promise<void>;
  updateProduct: (id: string, input: CreateProductInput) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

export function useProducts(api: ProductsApiClient): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setProducts(await api.listProducts());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while loading products.');
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  useEffect(() => {
    void load();
  }, [load]);

  const createProduct = useCallback(
    async (input: CreateProductInput) => {
      const product = await api.createProduct(input);
      setProducts((prev) => [...prev, product]);
    },
    [api],
  );

  const updateProduct = useCallback(
    async (id: string, input: CreateProductInput) => {
      const product = await api.updateProduct(id, input);
      setProducts((prev) => prev.map((p) => (p.id === id ? product : p)));
    },
    [api],
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    },
    [api],
  );

  return { products, isLoading, error, refresh: () => void load(), createProduct, updateProduct, deleteProduct };
}
