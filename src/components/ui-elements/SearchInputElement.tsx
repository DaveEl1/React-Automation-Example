import { useState } from 'react';

const items = ['Apple', 'Apricot', 'Avocado', 'Banana', 'Blueberry', 'Cherry', 'Grape'];

export function SearchInputElement() {
  const [query, setQuery] = useState('');
  const results = query ? items.filter((item) => item.toLowerCase().includes(query.toLowerCase())) : [];

  return (
    <section className="ui-element-block">
      <h3>Search input</h3>
      <div className="ui-element-controls">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search fruits..." />
      </div>
      {results.length > 0 && (
        <ul className="output-box list-output">
          {results.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
