import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const COUNTRIES = ['US', 'Canada', 'UK', 'India', 'Australia'];

export function SingleSelectDropdown() {
  const [value, setValue] = useState('');

  return (
    <ElementBlock name="single-dropdown" title="Dropdown (Single Select)" output={value || 'No option selected'}>
      <select
        id="singleDropdown"
        data-testid="ui-single-dropdown"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      >
        <option value="">Select a country</option>
        {COUNTRIES.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>
    </ElementBlock>
  );
}
