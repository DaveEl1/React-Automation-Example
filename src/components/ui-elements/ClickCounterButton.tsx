import { useState } from 'react';

export function ClickCounterButton() {
  const [count, setCount] = useState(0);

  return (
    <section className="ui-element-block">
      <h3>Click counter button</h3>
      <div className="ui-element-controls">
        <button data-testid="ui-click-counter-button" type="button" className="btn btn-primary" onClick={() => setCount(count + 1)}>
          Click me
        </button>
      </div>
      <p data-testid="ui-click-counter-output" className="output-box">Clicked {count} time{count === 1 ? '' : 's'}</p>
    </section>
  );
}
