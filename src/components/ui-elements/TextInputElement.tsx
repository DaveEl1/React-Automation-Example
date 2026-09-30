import { useState } from 'react';

export function TextInputElement() {
  const [value, setValue] = useState('');

  return (
    <section className="ui-element-block">
      <h3>Text input</h3>
      <div className="ui-element-controls">
        <input data-testid="ui-text-input" type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter your name" />
      </div>
      {value && <p data-testid="ui-text-input-output" className="output-box">Hello, {value}</p>}
    </section>
  );
}
