import { describe, expect, it } from 'vitest';
import type { CreateProductInput } from '../types/product';
import { createProductsApi } from './productsApi';

const newInput = (overrides: Partial<CreateProductInput> = {}): CreateProductInput => ({
  name: 'New Widget',
  sku: 'NW-100',
  price: 19.5,
  stock: 10,
  category: 'Tools',
  ...overrides,
});

describe('createProductsApi', () => {
  it('lists the seeded products', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    const products = await api.listProducts();
    expect(products).toHaveLength(4);
    expect(products[0]).toMatchObject({ name: 'Wireless Mouse', sku: 'WM-001' });
  });

  it('returns copies so callers cannot mutate the store', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    const first = await api.listProducts();
    first[0].name = 'Hacked';
    expect((await api.listProducts())[0].name).toBe('Wireless Mouse');
  });

  it('creates a product and trims/normalizes input', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    const created = await api.createProduct(newInput({ name: '  New Widget  ', category: '   ' }));
    expect(created.id).toBeTruthy();
    expect(created.name).toBe('New Widget');
    expect(created.category).toBe('General');
    expect(await api.listProducts()).toHaveLength(5);
  });

  it('rejects invalid input without changing the store', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    await expect(api.createProduct(newInput({ sku: 'WM-001' }))).rejects.toThrow(/SKU/);
    await expect(api.createProduct(newInput({ price: -5 }))).rejects.toThrow(/Price/);
    expect(await api.listProducts()).toHaveLength(4);
  });

  it('updates an existing product', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    const [first] = await api.listProducts();
    const updated = await api.updateProduct(first.id, newInput({ sku: first.sku }));
    expect(updated).toMatchObject({ id: first.id, name: 'New Widget' });
    expect((await api.listProducts()).find((product) => product.id === first.id)).toMatchObject({
      name: 'New Widget',
    });
  });

  it('rejects updates for unknown products', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    await expect(api.updateProduct('missing-id', newInput())).rejects.toThrow(/not found/);
  });

  it('deletes a product and rejects deleting it twice', async () => {
    const api = createProductsApi({ latencyMs: 0 });
    const [first] = await api.listProducts();
    await api.deleteProduct(first.id);
    expect(await api.listProducts()).toHaveLength(3);
    await expect(api.deleteProduct(first.id)).rejects.toThrow(/not found/);
  });

  it('fails every call when shouldFail returns true', async () => {
    const api = createProductsApi({ latencyMs: 0, shouldFail: () => true });
    await expect(api.listProducts()).rejects.toThrow(/Simulated API failure/);
    await expect(api.createProduct(newInput())).rejects.toThrow(/Simulated API failure/);
  });

  it('honors custom seed products', async () => {
    const api = createProductsApi({ latencyMs: 0, seedProducts: [] });
    expect(await api.listProducts()).toEqual([]);
  });
});
