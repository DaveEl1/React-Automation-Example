import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function SingleCheckboxElement() {
  const [checked, setChecked] = useState(false);

  return (
    <ElementBlock name="single-checkbox" title="Checkbox (Single)" output={checked ? 'Checked' : 'Unchecked'}>
      <label className="checkbox-label">
        <input
          id="ui-single-checkbox"
          data-testid="ui-single-checkbox"
          type="checkbox"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        Single Option
      </label>
    </ElementBlock>
  );
}
