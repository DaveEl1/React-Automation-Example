import { useEffect, useState } from 'react';

export function ProgressBarElement() {
  const [progress, setProgress] = useState(0);
  const running = progress > 0 && progress < 100;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setProgress((p) => Math.min(p + 5, 100)), 200);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <section className="ui-element-block">
      <h3>Progress bar</h3>
      <div data-testid="ui-progress-bar" className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p data-testid="ui-progress-value" className="progress-value">{progress}%</p>
      <button data-testid="ui-progress-start-button" type="button" className="btn btn-primary" disabled={running} onClick={() => setProgress(5)}>
        {progress === 100 ? 'Restart' : 'Start'}
      </button>
    </section>
  );
}
