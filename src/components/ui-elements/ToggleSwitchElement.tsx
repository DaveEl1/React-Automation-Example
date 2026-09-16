import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function ToggleSwitchElement() {
  const [enabled, setEnabled] = useState(false);

  return (
    <ElementBlock name="toggle-switch" title="Toggle Switch" output={enabled ? 'On' : 'Off'}>
      <label className="switch">
        <input
          id="ui-toggle-switch"
          data-testid="ui-toggle-switch"
          type="checkbox"
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />
        <span className="slider"></span>
      </label>
    </ElementBlock>
  );
}
