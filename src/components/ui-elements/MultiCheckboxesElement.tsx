import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const OPTIONS = ['option1', 'option2', 'option3'];

export function MultiCheckboxesElement() {
  const [checkedOptions, setCheckedOptions] = useState<string[]>([]);

  const toggleOption = (option: string): void => {
    setCheckedOptions((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    );
  };

  return (
    <ElementBlock name="multi-checkboxes" title="Checkboxes (Multiple)" output={checkedOptions.join(', ') || 'None checked'}>
      {OPTIONS.map((option) => (
        <label key={option} className="checkbox-label">
          <input
            id={`ui-multi-checkbox-${option}`}
            data-testid={`ui-multi-checkbox-${option}`}
            type="checkbox"
            checked={checkedOptions.includes(option)}
            onChange={() => toggleOption(option)}
          />
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </label>
      ))}
    </ElementBlock>
  );
}
