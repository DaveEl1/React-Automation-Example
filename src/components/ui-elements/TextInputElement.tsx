import { useState } from 'react';

export function TextInputElement() {
  const [value, setValue] = useState('');

  return (
    <section className="ui-element-block">
      <h3>Text input</h3>
      <div className="ui-element-controls">
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Enter your name" />
      </div>
      {value && <p className="output-box">Hello, {value}</p>}
    </section>
  );
}
