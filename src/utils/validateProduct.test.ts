import { describe, expect, it } from 'vitest';
import type { CreateProductInput } from '../types/product';
import { hasProductErrors, validateProduct } from './validateProduct';

const validInput: CreateProductInput = { name: 'Widget', sku: 'WG-1', price: 9.99, stock: 5, category: 'Tools' };

describe('validateProduct', () => {
  it('accepts a valid product', () => {
    expect(validateProduct(validInput, [])).toEqual({});
  });

  it('rejects a blank name', () => {
    const errors = validateProduct({ ...validInput, name: '   ' }, []);
    expect(errors.name).toBe('Name is required.');
  });

  it('accepts a name of exactly 100 characters', () => {
    expect(validateProduct({ ...validInput, name: 'a'.repeat(100) }, []).name).toBeUndefined();
  });

  it('rejects a name longer than 100 characters', () => {
    const errors = validateProduct({ ...validInput, name: 'a'.repeat(101) }, []);
    expect(errors.name).toMatch(/100 characters or fewer/);
  });

  it('rejects a blank SKU', () => {
    const errors = validateProduct({ ...validInput, sku: '' }, []);
    expect(errors.sku).toBe('SKU is required.');
  });

  it('accepts a SKU of exactly 40 characters', () => {
    expect(validateProduct({ ...validInput, sku: 'a'.repeat(40) }, []).sku).toBeUndefined();
  });

  it('rejects a SKU longer than 40 characters', () => {
    const errors = validateProduct({ ...validInput, sku: 'a'.repeat(41) }, []);
    expect(errors.sku).toMatch(/40 characters or fewer/);
  });

  it('rejects a duplicate SKU', () => {
    const errors = validateProduct(validInput, ['WG-1']);
    expect(errors.sku).toBe('A product with this SKU already exists.');
  });

  it('allows the same SKU when no other product uses it', () => {
    expect(validateProduct(validInput, ['OTHER']).sku).toBeUndefined();
  });

  it('rejects zero, negative, and non-numeric prices', () => {
    for (const price of [0, -1, NaN]) {
      const errors = validateProduct({ ...validInput, price }, []);
      expect(errors.price).toBe('Price must be a number greater than zero.');
    }
  });

  it('rejects negative and fractional stock', () => {
    for (const stock of [-1, 2.5]) {
      const errors = validateProduct({ ...validInput, stock }, []);
      expect(errors.stock).toBe('Stock must be a whole number of zero or more.');
    }
  });

  it('accepts zero stock', () => {
    expect(validateProduct({ ...validInput, stock: 0 }, []).stock).toBeUndefined();
  });

  it('hasProductErrors reports whether any field failed', () => {
    expect(hasProductErrors({})).toBe(false);
    expect(hasProductErrors({ name: 'Name is required.' })).toBe(true);
  });
});
