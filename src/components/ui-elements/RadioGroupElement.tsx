import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const OPTIONS = ['Option 1', 'Option 2', 'Option 3'];

export function RadioGroupElement() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ElementBlock name="radio-group" title="Radio Buttons" output={selected ?? 'No option selected'}>
      {OPTIONS.map((option) => (
        <label key={option} className="checkbox-label">
          <input
            id={`ui-radio-${option}`}
            data-testid={`ui-radio-${option}`}
            type="radio"
            name="uiRadioGroup"
            value={option}
            checked={selected === option}
            onChange={() => setSelected(option)}
          />
          Radio {option.split(' ')[1]}
        </label>
      ))}
    </ElementBlock>
  );
}
