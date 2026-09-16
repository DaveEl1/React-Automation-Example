import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function TextFieldElement() {
  const [value, setValue] = useState('');

  return (
    <ElementBlock name="text-field" title="Text Field (Input Box)" output={value}>
      <input
        id="textField"
        data-testid="ui-text-field"
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Type here"
      />
    </ElementBlock>
  );
}
