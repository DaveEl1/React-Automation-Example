import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function ClickCounterButton() {
  const [count, setCount] = useState(0);

  return (
    <ElementBlock name="click-button" title="Button" output={`Clicked ${count} times`}>
      <button
        type="button"
        id="ui-click-button"
        data-testid="ui-click-button"
        className="btn btn-primary"
        onClick={() => setCount((current) => current + 1)}
      >
        Click Me
      </button>
    </ElementBlock>
  );
}
