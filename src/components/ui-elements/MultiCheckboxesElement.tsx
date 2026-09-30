import { useState } from 'react';

const options = ['Email', 'SMS', 'Push notifications'];

export function MultiCheckboxesElement() {
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (option: string) =>
    setChecked(checked.includes(option) ? checked.filter((o) => o !== option) : [...checked, option]);

  return (
    <section className="ui-element-block">
      <h3>Multi checkboxes</h3>
      {options.map((option) => (
        <label key={option} className="checkbox-label">
          <input
            data-testid={`ui-multi-checkbox-${option.toLowerCase().replace(/\s+/g, '-')}`}
            type="checkbox"
            checked={checked.includes(option)}
            onChange={() => toggle(option)}
          />
          {option}
        </label>
      ))}
      <p data-testid="ui-multi-checkboxes-output" className="output-box">
        {checked.length ? `Selected: ${checked.join(', ')}` : 'Nothing selected'}
      </p>
    </section>
  );
}
