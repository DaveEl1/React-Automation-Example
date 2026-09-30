import { useState } from 'react';

export function TooltipElement() {
  const [visible, setVisible] = useState(false);

  return (
    <section className="ui-element-block">
      <h3>Tooltip</h3>
      <p className="hint">Hover or focus the button to reveal a tooltip.</p>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button
          type="button"
          data-testid="tooltip-trigger"
          className="btn-secondary"
          onMouseEnter={() => setVisible(true)}
          onMouseLeave={() => setVisible(false)}
          onFocus={() => setVisible(true)}
          onBlur={() => setVisible(false)}
        >
          Hover me for a tooltip
        </button>
        {visible && (
          <span data-testid="tooltip-content" role="tooltip" style={{ position: 'absolute', left: 0, top: '125%', background: '#374151', color: '#f9fafb', padding: '6px 10px', borderRadius: 8, fontSize: 13 }}>
            Tooltips appear on hover and focus.
          </span>
        )}
      </div>
    </section>
  );
}
