import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function TextAreaElement() {
  const [value, setValue] = useState('');

  return (
    <ElementBlock name="textarea" title="Text Area" output={value}>
      <textarea
        id="textArea"
        data-testid="ui-textarea"
        rows={3}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Type multiple lines here"
      />
    </ElementBlock>
  );
}
