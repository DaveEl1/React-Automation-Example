import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

interface Row {
  id: number;
  name: string;
  email: string;
}

const INITIAL_ROWS: Row[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Carol', email: 'carol@example.com' },
];

export function DataTableElement() {
  const [rows, setRows] = useState<Row[]>(INITIAL_ROWS);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const addRow = (): void => {
    if (!name || !email) return;
    setRows((current) => [...current, { id: current.length + 1, name, email }]);
    setName('');
    setEmail('');
  };

  const deleteRow = (id: number): void => {
    setRows((current) => current.filter((row) => row.id !== id));
  };

  return (
    <ElementBlock name="data-table" title="Data Table" output={`${rows.length} rows`}>
      <div className="table-controls">
        <input data-testid="ui-table-name" type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" />
        <input data-testid="ui-table-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" />
        <button type="button" className="btn btn-primary" onClick={addRow}>Add Row</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.email}</td>
              <td>
                <button type="button" data-testid={`ui-table-delete-${row.id}`} onClick={() => deleteRow(row.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ElementBlock>
  );
}
