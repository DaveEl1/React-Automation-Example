import { useEffect, useMemo, useRef, useState } from 'react';
import { createProductsApi } from './api/productsApi';
import type { Product } from './types/product';
import { useProducts } from './hooks/useProducts';
import { ConfirmDialog } from './components/ConfirmDialog';
import { HomePage } from './components/HomePage';
import { ProductForm } from './components/ProductForm';
import { ProductTable } from './components/ProductTable';
import { StatusBanner } from './components/StatusBanner';
import { FormsPage } from './components/FormsPage';
import { UiElementsPage } from './components/UiElementsPage';

type View = 'home' | 'products' | 'forms' | 'ui-elements';

type FormState = { mode: 'create' } | { mode: 'edit'; product: Product };

export default function App() {
  const [view, setView] = useState<View>('home');
  const [simulateErrors, setSimulateErrors] = useState(false);
  const simulateErrorsRef = useRef(simulateErrors);

  useEffect(() => {
    simulateErrorsRef.current = simulateErrors;
  }, [simulateErrors]);

  const api = useMemo(
    () => createProductsApi({ shouldFail: () => simulateErrorsRef.current }),
    [],
  );
  const { products, isLoading, error, refresh, createProduct, updateProduct, deleteProduct } = useProducts(api);

  const [formState, setFormState] = useState<FormState>({ mode: 'create' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const editingId = formState.mode === 'edit' ? formState.product.id : null;
  const existingSkus = useMemo(
    () => products.filter((product) => product.id !== editingId).map((product) => product.sku),
    [products, editingId],
  );

  const openCreateForm = (): void => setFormState({ mode: 'create' });

  const openEditForm = (product: Product): void => {
    setFormState({ mode: 'edit', product });
  };

  const handleCreateSubmit = async (input: Parameters<typeof createProduct>[0]): Promise<void> => {
    setIsSubmitting(true);
    try {
      await createProduct(input);
      openCreateForm();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateSubmit = async (input: Parameters<typeof updateProduct>[1]): Promise<void> => {
    if (formState.mode !== 'edit') return;
    setIsSubmitting(true);
    try {
      await updateProduct(formState.product.id, input);
      openCreateForm();
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeDeleteDialog = (): void => {
    setDeleteTarget(null);
    setDeleteError(null);
  };

  const confirmDelete = async (): Promise<void> => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteProduct(deleteTarget.id);
      closeDeleteDialog();
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Something went wrong while deleting the product.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <button type="button" data-testid="site-brand" className="brand" onClick={() => setView('home')}>
            <span className="brand-mark" aria-hidden="true"></span>
            Reach Catalog
          </button>
          <nav className="site-nav" aria-label="Main">
            <button
              type="button"
              data-testid="nav-home"
              aria-current={view === 'home' ? 'page' : undefined}
              className={view === 'home' ? 'nav-link active' : 'nav-link'}
              onClick={() => setView('home')}
            >
              Home
            </button>
            <button
              type="button"
              data-testid="nav-products"
              aria-current={view === 'products' ? 'page' : undefined}
              className={view === 'products' ? 'nav-link active' : 'nav-link'}
              onClick={() => setView('products')}
            >
              Products
            </button>
            <button
              type="button"
              data-testid="nav-forms"
              aria-current={view === 'forms' ? 'page' : undefined}
              className={view === 'forms' ? 'nav-link active' : 'nav-link'}
              onClick={() => setView('forms')}
            >
              Forms
            </button>
            <button
              type="button"
              data-testid="nav-ui-elements"
              aria-current={view === 'ui-elements' ? 'page' : undefined}
              className={view === 'ui-elements' ? 'nav-link active' : 'nav-link'}
              onClick={() => setView('ui-elements')}
            >
              UI Elements
            </button>
          </nav>
        </div>
      </header>

      {view === 'home' && (
        <HomePage onNavigateToProducts={() => setView('products')} />
      )}

      {view === 'forms' && (
        <FormsPage />
      )}

      {view === 'ui-elements' && (
        <UiElementsPage />
      )}

      {view === 'products' && (
        <main className="page">
          <div className="toolbar">
            <div className="toolbar-title">
              <h1>Products</h1>
              {!isLoading && !error && (
                <span className="count-chip">
                  {products.length} {products.length === 1 ? 'product' : 'products'}
                </span>
              )}
            </div>
            <label className="error-toggle">
              <input
                type="checkbox"
                data-testid="simulate-errors-toggle"
                checked={simulateErrors}
                onChange={(event) => {
                  setSimulateErrors(event.target.checked);
                  if (event.target.checked) {
                    refresh();
                  }
                }}
              />
              Simulate API errors
            </label>
          </div>

          {isLoading ? (
            <StatusBanner kind="loading" />
          ) : error ? (
            <StatusBanner kind="error" message={error} onRetry={() => refresh()} />
          ) : null}

          {!isLoading && !error && (
            <>
              <ProductForm
                key={formState.mode === 'edit' ? formState.product.id : 'create'}
                title={formState.mode === 'edit' ? `Edit ${formState.product.name}` : 'Add a product'}
                submitLabel={formState.mode === 'edit' ? 'Save changes' : 'Add product'}
                initialValues={formState.mode === 'edit' ? formState.product : undefined}
                existingSkus={existingSkus}
                isSubmitting={isSubmitting}
                onSubmit={formState.mode === 'edit' ? handleUpdateSubmit : handleCreateSubmit}
                onCancel={() => openCreateForm()}
              />
              <ProductTable
                products={products}
                isBusy={isLoading || isDeleting}
                onEditProduct={openEditForm}
                onRequestDelete={(product) => {
                  setDeleteTarget(product);
                  setDeleteError(null);
                }}
              />
            </>
          )}

          {deleteTarget && (
            <ConfirmDialog
              title="Delete product"
              message={`Are you sure you want to delete "${deleteTarget.name}" (${deleteTarget.sku})? This cannot be undone.`}
              confirmLabel="Delete product"
              isBusy={isDeleting}
              error={deleteError}
              onConfirm={() => void confirmDelete()}
              onCancel={closeDeleteDialog}
            />
          )}
        </main>
      )}
    </div>
  );
}
