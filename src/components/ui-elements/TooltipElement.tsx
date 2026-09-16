import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function TooltipElement() {
  const [show, setShow] = useState(false);

  return (
    <ElementBlock name="tooltip" title="Tooltip" output={show ? 'Tooltip visible' : 'Hover over the button'}>
      <button
        type="button"
        data-testid="ui-tooltip-button"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        Hover Me
      </button>
      {show && (
        <span className="tooltip">This is a tooltip</span>
      )}
    </ElementBlock>
  );
}
