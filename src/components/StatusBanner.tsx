interface StatusBannerProps {
  kind: 'loading' | 'error';
  message?: string;
  onRetry?: () => void;
}

export function StatusBanner({ kind, message, onRetry }: StatusBannerProps) {
  if (kind === 'loading') {
    return (
      <div className="banner banner-loading" role="status">
        <span className="spinner" aria-hidden="true"></span>
        Loading products…
      </div>
    );
  }

  return (
    <div className="banner banner-error" role="alert">
      <span>{message ?? 'Something went wrong.'}</span>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
