import { useState, type FormEvent } from 'react';
import type { CreateProductInput } from '../types/product';
import { hasProductErrors, validateProduct, type ProductFieldErrors } from '../utils/validateProduct';

interface FormFields {
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: string;
}

interface ProductFormProps {
  title: string;
  submitLabel: string;
  initialValues?: CreateProductInput;
  existingSkus: readonly string[];
  isSubmitting: boolean;
  onSubmit: (input: CreateProductInput) => Promise<void>;
  onCancel: () => void;
}

function toNumberOrNaN(value: string): number {
  return value.trim() === '' ? NaN : Number(value);
}

export function ProductForm({
  title,
  submitLabel,
  initialValues,
  existingSkus,
  isSubmitting,
  onSubmit,
  onCancel,
}: ProductFormProps) {
  const [fields, setFields] = useState<FormFields>(() => ({
    name: initialValues?.name ?? '',
    sku: initialValues?.sku ?? '',
    category: initialValues?.category ?? '',
    price: initialValues ? String(initialValues.price) : '',
    stock: initialValues ? String(initialValues.stock) : '',
  }));
  const [fieldErrors, setFieldErrors] = useState<ProductFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateField = (fieldName: keyof FormFields, value: string): void => {
    setFields((prev) => ({ ...prev, [fieldName]: value }));
    if (fieldName === 'name' || fieldName === 'sku' || fieldName === 'price' || fieldName === 'stock') {
      const errorKey = fieldName;
      setFieldErrors((prev) => (errorKey in prev ? { ...prev, [errorKey]: undefined } : prev));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    const input: CreateProductInput = {
      name: fields.name,
      sku: fields.sku,
      category: fields.category,
      price: toNumberOrNaN(fields.price),
      stock: toNumberOrNaN(fields.stock),
    };
    const errors = validateProduct(input, existingSkus);
    setFieldErrors(errors);
    if (hasProductErrors(errors)) {
      setSubmitError(null);
      return;
    }
    setSubmitError(null);
    try {
      await onSubmit(input);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <form data-testid="product-form" className="product-form" noValidate onSubmit={(event) => void handleSubmit(event)}>
      <h2>{title}</h2>
      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}
      <div className="form-grid">
        <div className="field field-wide">
          <label htmlFor="product-name">Name</label>
          <input
            id="product-name"
            data-testid="product-name"
            value={fields.name}
            aria-invalid={fieldErrors.name ? true : undefined}
            aria-describedby={fieldErrors.name ? 'product-name-error' : undefined}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Wireless Mouse"
          />
          {fieldErrors.name && (
            <p id="product-name-error" className="field-error">
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="product-sku">SKU</label>
          <input
            id="product-sku"
            data-testid="product-sku"
            value={fields.sku}
            aria-invalid={fieldErrors.sku ? true : undefined}
            aria-describedby={fieldErrors.sku ? 'product-sku-error' : undefined}
            onChange={(event) => updateField('sku', event.target.value)}
            placeholder="WM-001"
          />
          {fieldErrors.sku && (
            <p id="product-sku-error" className="field-error">
              {fieldErrors.sku}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="product-category">Category</label>
          <input
            id="product-category"
            data-testid="product-category"
            value={fields.category}
            onChange={(event) => updateField('category', event.target.value)}
            placeholder="General"
          />
        </div>
        <div className="field">
          <label htmlFor="product-price">Price (USD)</label>
          <input
            id="product-price"
            data-testid="product-price"
            type="number"
            min="0"
            step="0.01"
            value={fields.price}
            aria-invalid={fieldErrors.price ? true : undefined}
            aria-describedby={fieldErrors.price ? 'product-price-error' : undefined}
            onChange={(event) => updateField('price', event.target.value)}
            placeholder="24.99"
          />
          {fieldErrors.price && (
            <p id="product-price-error" className="field-error">
              {fieldErrors.price}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="product-stock">Stock</label>
          <input
            id="product-stock"
            data-testid="product-stock"
            type="number"
            min="0"
            step="1"
            value={fields.stock}
            aria-invalid={fieldErrors.stock ? true : undefined}
            aria-describedby={fieldErrors.stock ? 'product-stock-error' : undefined}
            onChange={(event) => updateField('stock', event.target.value)}
            placeholder="120"
          />
          {fieldErrors.stock && (
            <p id="product-stock-error" className="field-error">
              {fieldErrors.stock}
            </p>
          )}
        </div>
      </div>
      <div className="form-actions">
        <button type="button" data-testid="product-cancel" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" data-testid="product-submit" className="btn btn-primary" disabled={isSubmitting}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
