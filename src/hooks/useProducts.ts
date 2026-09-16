import { useCallback, useEffect, useState } from 'react';
import type { ProductsApiClient } from '../api/productsApi';
import type { Product } from '../types/product';

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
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

  return { products, isLoading, error, refresh: () => void load() };
}
