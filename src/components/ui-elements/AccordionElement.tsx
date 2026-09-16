import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const ITEMS = [
  { id: 1, title: 'Section One', content: 'This is the first accordion section.' },
  { id: 2, title: 'Section Two', content: 'This is the second accordion section.' },
  { id: 3, title: 'Section Three', content: 'This is the third accordion section.' },
];

export function AccordionElement() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <ElementBlock name="accordion" title="Accordion" output={openId ? `Open: ${ITEMS.find((item) => item.id === openId)?.title}` : 'All sections closed'}>
      {ITEMS.map((item) => (
        <div key={item.id} className="accordion-item">
          <button
            type="button"
            data-testid={`ui-accordion-header-${item.id}`}
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
            aria-expanded={openId === item.id}
          >
            {item.title}
          </button>
          {openId === item.id && <div className="accordion-content">{item.content}</div>}
        </div>
      ))}
    </ElementBlock>
  );
}
