import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const ITEMS = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6'];
const PAGE_SIZE = 2;

export function PaginationElement() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(ITEMS.length / PAGE_SIZE);
  const pageItems = ITEMS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ElementBlock name="pagination" title="Pagination" output={`Page ${page} of ${totalPages}: ${pageItems.join(', ')}`}>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          data-testid={`ui-page-${pageNumber}`}
          className={pageNumber === page ? 'btn btn-primary' : 'btn'}
          onClick={() => setPage(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}
    </ElementBlock>
  );
}
