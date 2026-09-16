import { useMemo, useRef, useState } from 'react';
import { createProductsApi } from './api/productsApi';
import type { CreateProductInput, Product } from './types/product';
import { useProducts } from './hooks/useProducts';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ProductForm } from './components/ProductForm';
import { ProductTable } from './components/ProductTable';
import { StatusBanner } from './components/StatusBanner';

type FormMode = 'create' | 'edit';

export default function App() {
  const [simulateErrors, setSimulateErrors] = useState(false);
  const simulateErrorsRef = useRef(simulateErrors);
  simulateErrorsRef.current = simulateErrors;

  const api = useMemo(() => createProductsApi({ shouldFail: () => simulateErrorsRef.current }), []);
  const { products, isLoading, error, refresh } = useProducts(api);

  const [formMode, setFormMode] = useState<FormMode | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const openCreateForm = (): void => {
    setEditingProduct(null);
    setFormMode('create');
  };

  const openEditForm = (product: Product): void => {
    setEditingProduct(product);
    setFormMode('edit');
  };

  const closeForm = (): void => {
    if (!isSubmitting) {
      setFormMode(null);
      setEditingProduct(null);
    }
  };

  const handleSubmit = async (input: CreateProductInput): Promise<void> => {
    setIsSubmitting(true);
    try {
      if (formMode === 'edit' && editingProduct) {
        await api.updateProduct(editingProduct.id, input);
      } else {
        await api.createProduct(input);
      }
      setFormMode(null);
      setEditingProduct(null);
      refresh();
    } finally {
      setIsSubmitting(false);
    }
  };

  const requestDelete = (product: Product): void => {
    setDeleteError(null);
    setDeleteTarget(product);
  };

  const cancelDelete = (): void => {
    if (!isDeleting) {
      setDeleteTarget(null);
      setDeleteError(null);
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await api.deleteProduct(deleteTarget.id);
      setDeleteTarget(null);
      refresh();
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const isBusy = isLoading || isSubmitting || isDeleting;
  const existingSkusForForm = useMemo(
    () => products.filter((product) => product.id !== editingProduct?.id).map((product) => product.sku),
    [products, editingProduct],
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Product Catalog</h1>
        <label className="error-toggle">
          <input
            type="checkbox"
            checked={simulateErrors}
            onChange={(event) => setSimulateErrors(event.target.checked)}
          />
          Simulate API errors
        </label>
      </header>

      <main>
        {isLoading ? (
          <StatusBanner kind="loading" />
        ) : error ? (
          <StatusBanner kind="error" message={error} onRetry={refresh} />
        ) : (
          <>
            <div className="toolbar">
              <button type="button" className="btn btn-primary" disabled={isBusy} onClick={openCreateForm}>
                Add product
              </button>
            </div>
            <ProductTable products={products} isBusy={isBusy} onEditProduct={openEditForm} onRequestDelete={requestDelete} />
          </>
        )}
      </main>

      {formMode && (
        <div className="modal-overlay">
          <div className="modal" role="dialog" aria-modal="true">
            <ProductForm
              title={formMode === 'create' ? 'Add product' : `Edit ${editingProduct?.name ?? ''}`}
              submitLabel={formMode === 'create' ? 'Create product' : 'Save changes'}
              initialValues={editingProduct ?? undefined}
              existingSkus={existingSkusForForm}
              isSubmitting={isSubmitting}
              onSubmit={handleSubmit}
              onCancel={closeForm}
            />
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete product"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This cannot be undone.`}
          confirmLabel="Delete"
          isBusy={isDeleting}
          error={deleteError}
          onConfirm={() => void confirmDelete()}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}
