import { useState } from 'react';

export function PasswordInputElement() {
  const [value, setValue] = useState('');
  const [visible, setVisible] = useState(false);

  return (
    <section className="ui-element-block">
      <h3>Password input</h3>
      <div className="ui-element-controls">
        <input
          data-testid="ui-password-input"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter a password"
        />
        <button data-testid="ui-password-toggle-visibility" type="button" className="btn btn-secondary" onClick={() => setVisible(!visible)}>
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
    </section>
  );
}
