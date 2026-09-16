import type { ReactNode } from 'react';

interface ElementBlockProps {
  name: string;
  title: string;
  output: string;
  children: ReactNode;
}

export function ElementBlock({ name, title, output, children }: ElementBlockProps) {
  return (
    <section className="ui-element-block">
      <h3>{title}</h3>
      <div className="ui-element-controls">{children}</div>
      <p className="output-box" data-testid={`ui-output-${name}`}>
        Output: {output}
      </p>
    </section>
  );
}
