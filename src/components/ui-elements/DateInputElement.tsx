import { useState } from 'react';

export function DateInputElement() {
  const [value, setValue] = useState('');

  return (
    <section className="ui-element-block">
      <h3>Date input</h3>
      <div className="ui-element-controls">
        <input data-testid="ui-date-input" type="date" value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
      <p data-testid="ui-date-output" className="output-box">{value ? `Selected date: ${value}` : 'No date selected'}</p>
    </section>
  );
}
