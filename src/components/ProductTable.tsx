import type { Product } from '../types/product';

const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

interface ProductTableProps {
  products: Product[];
  isBusy: boolean;
  onEditProduct: (product: Product) => void;
  onRequestDelete: (product: Product) => void;
}

export function ProductTable({ products, isBusy, onEditProduct, onRequestDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <p data-testid="products-empty" className="empty-state">
        <span className="empty-title">No products yet</span>
        Add your first product to get started.
      </p>
    );
  }

  return (
    <div className="table-scroll" role="region" aria-label="Product list" tabIndex={0}>
      <table data-testid="product-table" className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th className="num">Price</th>
            <th className="num">Stock</th>
            <th aria-label="Actions"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td className="mono">{product.sku}</td>
              <td>{product.category}</td>
              <td className="num">{priceFormatter.format(product.price)}</td>
              <td className="num">
                {product.stock === 0 ? (
                  <span className="stock-badge">Out of stock</span>
                ) : (
                  <span className="stock-count">
                    <span className="stock-dot" aria-hidden="true" />
                    {product.stock}
                  </span>
                )}
              </td>
              <td className="row-actions">
                <button
                  type="button"
                  data-testid={`edit-product-${product.id}`}
                  className="btn btn-secondary"
                  disabled={isBusy}
                  onClick={() => onEditProduct(product)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  data-testid={`delete-product-${product.id}`}
                  className="btn btn-danger"
                  disabled={isBusy}
                  onClick={() => onRequestDelete(product)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
