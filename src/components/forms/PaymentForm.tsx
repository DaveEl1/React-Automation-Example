import { useState } from 'react';
import { isCardExpired } from '../../utils/cardExpiry';

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function PaymentForm() {
  const [cardholder, setCardholder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!cardholder.trim()) {
      setResult({ kind: 'error', message: 'Cardholder name is required.' });
      return;
    }
    const digits = cardNumber.replace(/[\s-]/g, '');
    if (!/^\d{16}$/.test(digits)) {
      setResult({ kind: 'error', message: 'Card number must be 16 digits.' });
      return;
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      setResult({ kind: 'error', message: 'Expiry must be in MM/YY format.' });
      return;
    }
    if (isCardExpired(expiry)) {
      setResult({ kind: 'error', message: 'Card has expired.' });
      return;
    }
    if (!/^\d{3,4}$/.test(cvc)) {
      setResult({ kind: 'error', message: 'CVC must be 3 or 4 digits.' });
      return;
    }
    setResult({
      kind: 'success',
      message: `Payment authorized for card ending ${digits.slice(-4)}.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Card payment</h3>
      <p className="hint">Demo only — no real charge is made. Try 4242 4242 4242 4242.</p>
      <form data-testid="payment-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="pay-cardholder">Cardholder name</label>
            <input
              id="pay-cardholder"
              data-testid="pay-cardholder"
              type="text"
              value={cardholder}
              onChange={(event) => setCardholder(event.target.value)}
              placeholder="Name on card"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="pay-card-number">Card number</label>
            <input
              id="pay-card-number"
              data-testid="pay-card-number"
              type="text"
              inputMode="numeric"
              value={cardNumber}
              onChange={(event) => setCardNumber(event.target.value)}
              placeholder="1234 5678 9012 3456"
            />
          </div>
          <div className="field">
            <label htmlFor="pay-expiry">Expiry (MM/YY)</label>
            <input
              id="pay-expiry"
              data-testid="pay-expiry"
              type="text"
              value={expiry}
              onChange={(event) => setExpiry(event.target.value)}
              placeholder="12/29"
            />
          </div>
          <div className="field">
            <label htmlFor="pay-cvc">CVC</label>
            <input
              id="pay-cvc"
              data-testid="pay-cvc"
              type="text"
              inputMode="numeric"
              value={cvc}
              onChange={(event) => setCvc(event.target.value)}
              placeholder="123"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="pay-button" className="btn-primary">Pay $49.00</button>
        </div>
      </form>
      {result && (
        <div data-testid="payment-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
