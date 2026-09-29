interface StatusBannerProps {
  kind: 'loading' | 'error';
  message?: string;
  onRetry?: () => void;
}

export function StatusBanner({ kind, message, onRetry }: StatusBannerProps) {
  if (kind === 'loading') {
    return (
      <div data-testid="products-status-loading" className="banner banner-loading" role="status">
        <span className="spinner" aria-hidden="true"></span>
        Loading products…
      </div>
    );
  }

  return (
    <div data-testid="products-status-error" className="banner banner-error" role="alert">
      <span>{message ?? 'Something went wrong.'}</span>
      {onRetry && (
        <button type="button" data-testid="retry-load-products" className="btn btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
