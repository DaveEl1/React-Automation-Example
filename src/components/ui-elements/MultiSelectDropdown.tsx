import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { ElementBlock } from './ElementBlock';

const OPTIONS = ['Option A', 'Option B', 'Option C', 'Option D'];

export function MultiSelectDropdown() {
  const [selected, setSelected] = useState<string[]>([]);

  const handleChange = (event: ChangeEvent<HTMLSelectElement>): void => {
    setSelected(Array.from(event.target.selectedOptions).map((option) => option.value));
  };

  return (
    <ElementBlock name="multi-dropdown" title="Dropdown (Multi-Select)" output={selected.join(', ') || 'No options selected'}>
      <select
        id="multiDropdown"
        data-testid="ui-multi-dropdown"
        multiple
        size={4}
        value={selected}
        onChange={handleChange}
      >
        {OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </ElementBlock>
  );
}
