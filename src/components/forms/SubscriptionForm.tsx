import { useState } from 'react';

const PLANS = [
  { id: 'basic', label: 'Basic', price: 9 },
  { id: 'pro', label: 'Pro', price: 29 },
  { id: 'enterprise', label: 'Enterprise', price: 99 },
] as const;

const CYCLES = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'yearly', label: 'Yearly (save 20%)' },
] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function SubscriptionForm() {
  const [plan, setPlan] = useState<string>(PLANS[1].id);
  const [cycle, setCycle] = useState<string>(CYCLES[0].id);
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setResult({ kind: 'error', message: 'Enter a valid email address.' });
      return;
    }
    const selectedPlan = PLANS.find((entry) => entry.id === plan);
    if (!selectedPlan) {
      setResult({ kind: 'error', message: 'Choose a plan.' });
      return;
    }
    const pricePerMonth = cycle === 'yearly' ? selectedPlan.price * 0.8 : selectedPlan.price;
    setResult({
      kind: 'success',
      message: `Subscribed to ${selectedPlan.label} (${cycle}) at $${pricePerMonth.toFixed(2)}/month.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Choose a plan</h3>
      <p className="hint">Pick a plan and billing cycle, then confirm with your email.</p>
      <form data-testid="subscription-form" onSubmit={handleSubmit} noValidate>
        <div className="field field-wide" style={{ marginBottom: '12px' }}>
          <label id="sub-plan-label">Plan</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="sub-plan-label" data-testid="subscription-plan-group">
            {PLANS.map((entry) => (
              <label key={entry.id} className="checkbox-label">
                <input
                  type="radio"
                  name="subscription-plan"
                  value={entry.id}
                  checked={plan === entry.id}
                  onChange={() => setPlan(entry.id)}
                  data-testid={`subscription-plan-${entry.id}`}
                />
                {entry.label} — ${entry.price}/mo
              </label>
            ))}
          </div>
        </div>
        <div className="field field-wide" style={{ marginBottom: '12px' }}>
          <label id="sub-cycle-label">Billing cycle</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="sub-cycle-label" data-testid="subscription-cycle-group">
            {CYCLES.map((entry) => (
              <label key={entry.id} className="checkbox-label">
                <input
                  type="radio"
                  name="subscription-cycle"
                  value={entry.id}
                  checked={cycle === entry.id}
                  onChange={() => setCycle(entry.id)}
                  data-testid={`subscription-cycle-${entry.id}`}
                />
                {entry.label}
              </label>
            ))}
          </div>
        </div>
        <div className="field field-wide">
          <label htmlFor="sub-email">Email</label>
          <input
            id="sub-email"
            data-testid="subscription-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="subscribe-button" className="btn-primary">Subscribe</button>
        </div>
      </form>
      {result && (
        <div data-testid="subscription-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
