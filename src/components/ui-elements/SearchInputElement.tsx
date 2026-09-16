import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const PRODUCTS = ['Laptop', 'Phone', 'Tablet', 'Monitor', 'Keyboard'];

export function SearchInputElement() {
  const [query, setQuery] = useState('');

  const results = query ? PRODUCTS.filter((product) => product.toLowerCase().includes(query.toLowerCase())) : [];

  return (
    <ElementBlock name="search-input" title="Search Input" output={results.length > 0 ? `Results: ${results.join(', ')}` : 'Type to search'}>
      <input
        id="ui-search-input"
        data-testid="ui-search-input"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products..."
      />
    </ElementBlock>
  );
}
