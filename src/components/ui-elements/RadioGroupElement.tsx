import { useState } from 'react';

const options = ['Monthly', 'Quarterly', 'Annual'];

export function RadioGroupElement() {
  const [selected, setSelected] = useState('Monthly');

  return (
    <section className="ui-element-block">
      <h3>Radio group</h3>
      <fieldset className="radio-group">
        <legend>Billing period</legend>
        {options.map((option) => (
          <label key={option} className="checkbox-label">
            <input
              data-testid={`ui-radio-${option.toLowerCase()}`}
              type="radio"
              name="billing-period"
              value={option}
              checked={selected === option}
              onChange={() => setSelected(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <p data-testid="ui-radio-group-output" className="output-box">Selected: {selected}</p>
    </section>
  );
}
