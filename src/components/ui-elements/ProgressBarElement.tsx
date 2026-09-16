import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function ProgressBarElement() {
  const [progress, setProgress] = useState(0);

  return (
    <ElementBlock name="progress-bar" title="Progress Bar" output={`${progress}%`}>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <button type="button" data-testid="ui-progress-increase" onClick={() => setProgress((current) => Math.min(100, current + 25))}>
        Increase
      </button>
    </ElementBlock>
  );
}
