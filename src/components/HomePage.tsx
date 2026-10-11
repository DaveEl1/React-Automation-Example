interface HomePageProps {
  onNavigateToProducts: () => void;
}

const SAMPLE_PRODUCT = {
  name: 'Wireless Mouse',
  sku: 'WM-001',
  category: 'Accessories',
  price: 24.99,
  stock: '120 in stock',
};

const COVERAGE = [
  {
    letter: 'C',
    title: 'Create',
    description:
      'Add products through a form that checks required fields, price, stock, and duplicate SKUs before anything is sent.',
  },
  {
    letter: 'R',
    title: 'Read',
    description: 'Load the catalog with loading and error states, plus a retry path when a request fails.',
  },
  {
    letter: 'U',
    title: 'Update',
    description: "Edit any row in place — the same form comes back pre-filled with that product's values.",
  },
  {
    letter: 'D',
    title: 'Delete',
    description: 'Remove a product after confirming in a dialog that names exactly what will be deleted.',
  },
];

const HERO_FACTS = ['4 seed products', '400 ms simulated latency', 'Failure toggle included'];

const PRICE_FORMAT = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

function barcodeWidths(sku: string): number[] {
  return sku.split('').flatMap((char) => {
    const code = char.charCodeAt(0);
    return [1 + (code % 3), 1 + ((code >> 2) % 2)];
  });
}

export function HomePage({ onNavigateToProducts }: HomePageProps) {
  return (
    <main className="page page-home">
      <section className="hero">
        <div>
          <p className="eyebrow">React + TypeScript CRUD demo</p>
          <h1 className="hero-title">React Automation Example</h1>
          <p className="hero-lede">
            A working demo of the four operations every product catalog runs on — backed by a mock API that loads,
            fails, and retries like the real thing.
          </p>
          <div className="cta-row">
            <button
              type="button"
              data-testid="home-browse-products"
              className="btn btn-primary"
              onClick={onNavigateToProducts}
            >
              Open product manager
            </button>
          </div>
          <ul className="hero-facts">
            {HERO_FACTS.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="specimen" aria-label="Sample catalog record">
          <div className="specimen-strip">
            <span>Shelf label</span>
            <span>Sample record</span>
          </div>
          <div className="specimen-body">
            <p className="specimen-name">{SAMPLE_PRODUCT.name}</p>
            <p className="specimen-sku">{SAMPLE_PRODUCT.sku}</p>
            <div className="barcode" aria-hidden="true">
              {barcodeWidths(SAMPLE_PRODUCT.sku).map((width, index) => (
                <span key={index} style={{ width: `${width}px`, animationDelay: `${index * 45}ms` }} />
              ))}
            </div>
            <div className="specimen-foot">
              <div>
                <span className="specimen-label">Category</span>
                <span className="specimen-value">{SAMPLE_PRODUCT.category}</span>
              </div>
              <span className="specimen-price">{PRICE_FORMAT.format(SAMPLE_PRODUCT.price)}</span>
            </div>
            <div className="specimen-stock">
              <span className="stock-badge in-stock">{SAMPLE_PRODUCT.stock}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="crud-list" aria-label="What the demo covers">
        {COVERAGE.map((item) => (
          <div key={item.letter} className="crud-row">
            <span className="crud-letter" aria-hidden="true">
              {item.letter}
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
