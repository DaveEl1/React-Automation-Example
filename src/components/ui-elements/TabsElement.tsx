import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

const TABS = [
  { id: 'tab1', label: 'Tab 1', content: 'Content for Tab 1' },
  { id: 'tab2', label: 'Tab 2', content: 'Content for Tab 2' },
  { id: 'tab3', label: 'Tab 3', content: 'Content for Tab 3' },
];

export function TabsElement() {
  const [activeId, setActiveId] = useState('tab1');

  return (
    <ElementBlock name="tabs" title="Tabs" output={`Active tab: ${TABS.find((tab) => tab.id === activeId)?.label}`}>
      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-testid={`ui-tab-${tab.id}`}
            className={activeId === tab.id ? 'tab active' : 'tab'}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p>{TABS.find((tab) => tab.id === activeId)?.content}</p>
    </ElementBlock>
  );
}
