import { useState } from 'react';

const options = ['Accounting', 'Engineering', 'Marketing', 'Sales', 'Support'];

export function MultiSelectDropdown() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <section className="ui-element-block">
      <h3>Multi select dropdown</h3>
      <div className="ui-element-controls">
        <select
          multiple
          value={selected}
          onChange={(e) => setSelected(Array.from(e.target.selectedOptions, (o) => o.value))}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <p className="output-box">{selected.length ? `Selected: ${selected.join(', ')}` : 'Nothing selected'}</p>
    </section>
  );
}
