import { useState } from 'react';

type Row = { id: number; name: string; category: string; price: number };

const rows: Row[] = [
  { id: 1, name: 'Standing desk', category: 'Furniture', price: 499 },
  { id: 2, name: 'Mechanical keyboard', category: 'Accessories', price: 129 },
  { id: 3, name: 'Monitor arm', category: 'Accessories', price: 89 },
  { id: 4, name: 'Office chair', category: 'Furniture', price: 349 },
  { id: 5, name: 'USB-C hub', category: 'Electronics', price: 59 },
];

type SortKey = 'name' | 'price';

export function DataTableElement() {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [ascending, setAscending] = useState(true);

  const sorted = [...rows].sort((a, b) => {
    const result = sortKey === 'price' ? a.price - b.price : a.name.localeCompare(b.name);
    return ascending ? result : -result;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setAscending(!ascending);
    } else {
      setSortKey(key);
      setAscending(true);
    }
  };

  return (
    <section className="ui-element-block">
      <h3>Data table</h3>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th aria-sort={sortKey === 'name' ? (ascending ? 'ascending' : 'descending') : 'none'}>
                <button
                  type="button"
                  className="th-sort"
                  data-testid="ui-data-table-sort-name"
                  onClick={() => toggleSort('name')}
                >
                  Name {sortKey === 'name' ? (ascending ? '↑' : '↓') : ''}
                </button>
              </th>
              <th>Category</th>
              <th className="num" aria-sort={sortKey === 'price' ? (ascending ? 'ascending' : 'descending') : 'none'}>
                <button
                  type="button"
                  className="th-sort"
                  data-testid="ui-data-table-sort-price"
                  onClick={() => toggleSort('price')}
                >
                  Price {sortKey === 'price' ? (ascending ? '↑' : '↓') : ''}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id} data-testid={`ui-data-table-row-${row.id}`}>
                <td>{row.name}</td>
                <td>{row.category}</td>
                <td className="num">${row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
