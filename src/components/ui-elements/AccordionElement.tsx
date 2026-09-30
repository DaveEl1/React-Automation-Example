import { useState } from 'react';

const items = [
  { title: 'Shipping information', content: 'Orders ship within 2 business days. Tracking numbers are emailed once dispatched.' },
  { title: 'Returns and refunds', content: 'Items can be returned within 30 days for a full refund to the original payment method.' },
  { title: 'Warranty coverage', content: 'All products include a 12-month warranty covering manufacturing defects.' },
];

export function AccordionElement() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="ui-element-block">
      <h3>Accordion</h3>
      {items.map((item, index) => (
        <div key={item.title} className="accordion-item">
          <button data-testid={`ui-accordion-header-${index}`} type="button" aria-expanded={openIndex === index} onClick={() => setOpenIndex(openIndex === index ? null : index)}>
            {item.title}
          </button>
          {openIndex === index && (
            <div data-testid={`ui-accordion-content-${index}`} className="accordion-content">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
