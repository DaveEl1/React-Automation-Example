import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function DateInputElement() {
  const [value, setValue] = useState('');

  return (
    <ElementBlock name="date-input" title="Date Input" output={value || 'No date selected'}>
      <input
        id="ui-date-input"
        data-testid="ui-date-input"
        type="date"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </ElementBlock>
  );
}
