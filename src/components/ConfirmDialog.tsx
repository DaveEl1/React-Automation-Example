import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  isBusy: boolean;
  error?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Moves focus to the next or previous enabled button in the dialog, wrapping at the ends. */
function moveFocusWithin(dialog: HTMLElement, backwards: boolean): void {
  const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
  if (buttons.length === 0) return;
  const current = buttons.findIndex((button) => button === document.activeElement);
  const next = backwards ? (current <= 0 ? buttons.length - 1 : current - 1) : (current + 1) % buttons.length;
  buttons[next].focus();
}

export function ConfirmDialog({ title, message, confirmLabel, isBusy, error, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const onCancelRef = useRef(onCancel);
  const isBusyRef = useRef(isBusy);
  onCancelRef.current = onCancel;
  isBusyRef.current = isBusy;

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    cancelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && !isBusyRef.current) {
        onCancelRef.current();
      }
      if (event.key === 'Tab' && dialogRef.current) {
        event.preventDefault();
        moveFocusWithin(dialogRef.current, event.shiftKey);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <div className="modal-overlay">
      <div
        ref={dialogRef}
        data-testid="confirm-dialog"
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
      >
        <h2 id="confirm-dialog-title" data-testid="confirm-title">
          {title}
        </h2>
        <p id="confirm-dialog-message" data-testid="confirm-message">
          {message}
        </p>
        {error && (
          <p className="form-error" role="alert" data-testid="confirm-error">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button
            type="button"
            data-testid="confirm-cancel"
            ref={cancelRef}
            className="btn btn-secondary"
            disabled={isBusy}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            data-testid="confirm-action"
            className="btn btn-danger"
            disabled={isBusy}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
