interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  isBusy: boolean;
  error?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ title, message, confirmLabel, isBusy, error, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="modal-overlay">
      <div data-testid="confirm-dialog" className="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-dialog-title">
        <h2 id="confirm-dialog-title" data-testid="confirm-title">{title}</h2>
        <p data-testid="confirm-message">{message}</p>
        {error && <p className="form-error" data-testid="confirm-error">{error}</p>}
        <div className="form-actions">
          <button type="button" data-testid="confirm-cancel" className="btn btn-secondary" disabled={isBusy} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" data-testid="confirm-action" className="btn btn-danger" disabled={isBusy} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
