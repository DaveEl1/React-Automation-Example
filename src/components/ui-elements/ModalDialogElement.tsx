import { useEffect, useState } from 'react';

export function ModalDialogElement() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className="ui-element-block">
      <h3>Modal dialog</h3>
      <div className="ui-element-controls">
        <button data-testid="ui-modal-open-button" type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
          Open modal
        </button>
      </div>
      {open && (
        <div
          data-testid="ui-modal-overlay"
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div data-testid="ui-modal-dialog" className="modal">
            <h3>Confirm action</h3>
            <p>This modal can be closed with the button, by clicking outside, or pressing Escape.</p>
            <button data-testid="ui-modal-close-button" type="button" className="btn btn-primary" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
