import { useState } from 'react';

const options = ['United States', 'Canada', 'United Kingdom', 'Germany', 'Japan'];

export function SelectDropdownElement() {
  const [selected, setSelected] = useState('');

  return (
    <section className="ui-element-block">
      <h3>Select dropdown</h3>
      <div className="ui-element-controls">
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">Choose a country...</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <p className="output-box">{selected ? `Selected: ${selected}` : 'Nothing selected'}</p>
    </section>
  );
}
