import { useState } from 'react';

export function SwitchToggleElement() {
  const [enabled, setEnabled] = useState(false);

  return (
    <section className="ui-element-block">
      <h3>Switch toggle</h3>
      <label className="switch-label">
        <span>Notifications enabled</span>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          className={`switch ${enabled ? 'on' : ''}`}
          onClick={() => setEnabled(!enabled)}
        >
          <span className="switch-thumb" />
        </button>
      </label>
      <p className="output-box">{enabled ? 'On' : 'Off'}</p>
    </section>
  );
}
