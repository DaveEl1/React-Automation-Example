import { useState } from 'react';

const tabs = [
  { id: 'overview', label: 'Overview', content: 'A high-level summary of the dashboard.' },
  { id: 'activity', label: 'Activity', content: 'Recent activity: login, file upload, settings change.' },
  { id: 'settings', label: 'Settings', content: 'Configure your preferences here.' },
];

export function TabsElement() {
  const [active, setActive] = useState('overview');

  return (
    <section className="ui-element-block">
      <h3>Tabs</h3>
      <div role="tablist" className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={active === tab.id ? 'active' : ''}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <p className="output-box">{tabs.find((t) => t.id === active)?.content}</p>
    </section>
  );
}
