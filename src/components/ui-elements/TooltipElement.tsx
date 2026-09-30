import { useState } from 'react';

export function TooltipElement() {
  const [visible, setVisible] = useState(false);

  return (
    <section className="ui-element-block">
      <h3>Tooltip</h3>
      <div className="tooltip-wrapper">
        <button
          data-testid="ui-tooltip-trigger"
          type="button"
          className="btn btn-secondary"
          onMouseEnter={() => setVisible(true)}
          onMouseLeave={() => setVisible(false)}
          onFocus={() => setVisible(true)}
          onBlur={() => setVisible(false)}
        >
          Hover me
        </button>
        {visible && <span className="tooltip">This is a tooltip</span>}
      </div>
    </section>
  );
}
