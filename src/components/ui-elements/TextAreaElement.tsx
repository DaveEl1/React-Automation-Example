import { useState } from 'react';

export function TextAreaElement() {
  const [value, setValue] = useState('');

  return (
    <section className="ui-element-block">
      <h3>Text area</h3>
      <div className="ui-element-controls">
        <textarea data-testid="ui-text-area" rows={4} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Write a message..." />
      </div>
      <p data-testid="ui-text-area-output" className="output-box">{value.length} characters</p>
    </section>
  );
}
