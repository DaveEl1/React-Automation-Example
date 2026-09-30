import { useState } from 'react';

const totalPages = 7;

export function PaginationElement() {
  const [page, setPage] = useState(1);

  return (
    <section className="ui-element-block">
      <h3>Pagination</h3>
      <nav className="pagination" aria-label="Pagination">
        <button data-testid="ui-pagination-prev-button" type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button key={n} data-testid={`ui-pagination-page-${n}`} type="button" className={n === page ? 'active' : ''} onClick={() => setPage(n)}>
            {n}
          </button>
        ))}
        <button data-testid="ui-pagination-next-button" type="button" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </nav>
      <p data-testid="ui-pagination-output" className="output-box">Page {page} of {totalPages}</p>
    </section>
  );
}
