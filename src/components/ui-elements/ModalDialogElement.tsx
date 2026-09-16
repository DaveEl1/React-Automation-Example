import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function ModalDialogElement() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ElementBlock name="modal" title="Modal Dialog" output={isOpen ? 'Modal is open' : 'Modal is closed'}>
      <button type="button" data-testid="ui-modal-open" onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal" role="dialog" aria-modal="true">
            <h4>Modal Title</h4>
            <p>This is a modal dialog example.</p>
            <button type="button" data-testid="ui-modal-close" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </ElementBlock>
  );
}
