import type { CreateProductInput } from '../types/product';

export interface ProductFieldErrors {
  name?: string;
  sku?: string;
  price?: string;
  stock?: string;
}

const MAX_NAME_LENGTH = 100;
const MAX_SKU_LENGTH = 40;

export function validateProduct(
  input: CreateProductInput,
  existingSkus: readonly string[],
): ProductFieldErrors {
  const errors: ProductFieldErrors = {};

  const name = input.name.trim();
  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }

  const sku = input.sku.trim();
  if (!sku) {
    errors.sku = 'SKU is required.';
  } else if (sku.length > MAX_SKU_LENGTH) {
    errors.sku = `SKU must be ${MAX_SKU_LENGTH} characters or fewer.`;
  } else if (existingSkus.includes(sku)) {
    errors.sku = 'A product with this SKU already exists.';
  }

  if (!Number.isFinite(input.price) || input.price <= 0) {
    errors.price = 'Price must be a number greater than zero.';
  }

  if (!Number.isInteger(input.stock) || input.stock < 0) {
    errors.stock = 'Stock must be a whole number of zero or more.';
  }

  return errors;
}

export function hasProductErrors(errors: ProductFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
