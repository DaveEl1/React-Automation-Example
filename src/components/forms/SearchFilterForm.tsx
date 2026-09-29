import { useState } from 'react';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Apparel', 'Home'] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function SearchFilterForm() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setResult({ kind: 'error', message: 'Minimum price cannot be greater than maximum price.' });
      return;
    }
    const parts: string[] = [];
    if (query.trim()) parts.push(`matching "${query.trim()}"`);
    if (category !== 'All') parts.push(`in ${category}`);
    if (minPrice) parts.push(`from $${minPrice}`);
    if (maxPrice) parts.push(`up to $${maxPrice}`);
    if (inStockOnly) parts.push('in stock only');
    setResult({
      kind: 'success',
      message: parts.length > 0 ? `Showing products ${parts.join(', ')}.` : 'Showing all products.',
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Search &amp; filter</h3>
      <p className="hint">Combine text, category, price range and stock filters.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="search-query">Search</label>
            <input
              id="search-query"
              data-testid="search-query"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. keyboard"
            />
          </div>
          <div className="field">
            <label htmlFor="search-category">Category</label>
            <select
              id="search-category"
              data-testid="search-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="search-min-price">Min price ($)</label>
            <input
              id="search-min-price"
              data-testid="search-min-price"
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="0"
            />
          </div>
          <div className="field">
            <label htmlFor="search-max-price">Max price ($)</label>
            <input
              id="search-max-price"
              data-testid="search-max-price"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="1000"
            />
          </div>
        </div>
        <label className="checkbox-label">
          <input
            id="search-instock"
            data-testid="search-in-stock"
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => setInStockOnly(event.target.checked)}
          />
          In stock only
        </label>
        <div className="form-actions">
          <button type="submit" data-testid="apply-filters-button" className="btn-primary">Apply filters</button>
        </div>
      </form>
      {result && (
        <div data-testid="search-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
