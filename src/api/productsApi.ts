import type { CreateProductInput, Product } from '../types/product';
import { hasProductErrors, validateProduct, type ProductFieldErrors } from '../utils/validateProduct';

export interface ProductsApiClient {
  listProducts(): Promise<Product[]>;
  createProduct(input: CreateProductInput): Promise<Product>;
  updateProduct(id: string, input: CreateProductInput): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
}

export interface ProductsApiOptions {
  latencyMs?: number;
  shouldFail?: () => boolean;
  seedProducts?: Product[];
}

const DEFAULT_LATENCY_MS = 400;
const DEFAULT_CATEGORY = 'General';

const SEED_PRODUCTS: Product[] = [
  { id: 'seed-1', name: 'Wireless Mouse', sku: 'WM-001', price: 24.99, stock: 120, category: 'Accessories' },
  { id: 'seed-2', name: 'Mechanical Keyboard', sku: 'MK-014', price: 89.5, stock: 35, category: 'Accessories' },
  { id: 'seed-3', name: 'USB-C Cable (2 m)', sku: 'UC-2M', price: 12, stock: 300, category: 'Cables' },
  { id: 'seed-4', name: 'Laptop Stand', sku: 'LS-100', price: 45, stock: 0, category: 'Furniture' },
];

export function sanitizeProductInput(input: CreateProductInput): CreateProductInput {
  return {
    name: input.name.trim(),
    sku: input.sku.trim(),
    price: input.price,
    stock: input.stock,
    category: input.category.trim() || DEFAULT_CATEGORY,
  };
}

function createValidationError(errors: ProductFieldErrors): Error {
  return new Error(Object.values(errors).join(' '));
}

export function createProductsApi(options: ProductsApiOptions = {}): ProductsApiClient {
  const latencyMs = options.latencyMs ?? DEFAULT_LATENCY_MS;
  const shouldFail = options.shouldFail ?? (() => false);
  let products: Product[] = (options.seedProducts ?? SEED_PRODUCTS).map((product) => ({ ...product }));

  async function assertApiAvailable(): Promise<void> {
    await new Promise<void>((resolve) => setTimeout(resolve, latencyMs));
    if (shouldFail()) {
      throw new Error('Simulated API failure. Disable "Simulate API errors" and try again.');
    }
  }

  return {
    async listProducts() {
      await assertApiAvailable();
      return products.map((product) => ({ ...product }));
    },

    async createProduct(input: CreateProductInput) {
      const clean = sanitizeProductInput(input);
      const errors = validateProduct(clean, products.map((product) => product.sku));
      if (hasProductErrors(errors)) {
        throw createValidationError(errors);
      }
      await assertApiAvailable();
      const product: Product = { id: crypto.randomUUID(), ...clean };
      products.push(product);
      return { ...product };
    },

    async updateProduct(id: string, input: CreateProductInput) {
      const clean = sanitizeProductInput(input);
      const index = products.findIndex((product) => product.id === id);
      if (index === -1) {
        throw new Error(`Product "${id}" was not found.`);
      }
      const otherSkus = products.filter((product) => product.id !== id).map((product) => product.sku);
      const errors = validateProduct(clean, otherSkus);
      if (hasProductErrors(errors)) {
        throw createValidationError(errors);
      }
      await assertApiAvailable();
      products[index] = { ...products[index], ...clean };
      return { ...products[index] };
    },

    async deleteProduct(id: string) {
      const index = products.findIndex((product) => product.id === id);
      if (index === -1) {
        throw new Error(`Product "${id}" was not found.`);
      }
      await assertApiAvailable();
      products.splice(index, 1);
    },
  };
}
