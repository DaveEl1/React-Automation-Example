interface HomePageProps {
  onNavigateToProducts: () => void;
}

const features = [
  {
    title: 'Read',
    description: 'Load a list of products from the mock API, with loading and error states plus retry.',
  },
  {
    title: 'Create',
    description: 'Add new products through a validated form that checks required fields, price, stock, and duplicate SKUs.',
  },
  {
    title: 'Update',
    description: 'Edit any product from the table. The same form is reused with its values pre-filled.',
  },
  {
    title: 'Delete',
    description: 'Remove a product after confirming in a dialog, with error handling if the request fails.',
  },
];

export function HomePage({ onNavigateToProducts }: HomePageProps) {
  return (
    <main>
      <section className="home-hero">
        <h1 className="hero-title">Reach Catalog</h1>
        <p className="hero-subtitle">
          A small React + TypeScript example showing the CRUD operations a typical business site relies on, backed by a mock API with simulated latency and failures.
        </p>
        <div className="cta-row">
          <button type="button" data-testid="home-browse-products" className="btn btn-primary" onClick={onNavigateToProducts}>
            Open product manager
          </button>
        </div>
      </section>

      <section className="feature-grid" aria-label="CRUD features">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
