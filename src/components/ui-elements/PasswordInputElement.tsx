import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function PasswordInputElement() {
  const [value, setValue] = useState('');

  return (
    <ElementBlock name="password-input" title="Password Input" output={value ? `••••• (${value.length} characters)` : 'No password entered'}>
      <input
        id="ui-password-input"
        data-testid="ui-password-input"
        type="password"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Enter password"
      />
    </ElementBlock>
  );
}
