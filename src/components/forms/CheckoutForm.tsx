import { useState } from 'react';

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function CheckoutForm() {
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setResult({ kind: 'error', message: 'Full name is required.' });
      return;
    }
    if (!address.trim()) {
      setResult({ kind: 'error', message: 'Street address is required.' });
      return;
    }
    if (!city.trim()) {
      setResult({ kind: 'error', message: 'City is required.' });
      return;
    }
    if (postalCode.trim().length < 3) {
      setResult({ kind: 'error', message: 'Enter a valid postal code.' });
      return;
    }
    setResult({
      kind: 'success',
      message: `Order placed — shipping to ${address.trim()}, ${city.trim()} (${postalCode.trim()}).`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Shipping details</h3>
      <p className="hint">Complete the address to place your order.</p>
      <form data-testid="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="checkout-name">Full name</label>
            <input
              id="checkout-name"
              data-testid="checkout-name"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Jane Doe"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="checkout-address">Street address</label>
            <input
              id="checkout-address"
              data-testid="checkout-address"
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="123 Main Street"
            />
          </div>
          <div className="field">
            <label htmlFor="checkout-city">City</label>
            <input
              id="checkout-city"
              data-testid="checkout-city"
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Springfield"
            />
          </div>
          <div className="field">
            <label htmlFor="checkout-postal">Postal code</label>
            <input
              id="checkout-postal"
              data-testid="checkout-postal"
              type="text"
              value={postalCode}
              onChange={(event) => setPostalCode(event.target.value)}
              placeholder="12345"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="place-order-button" className="btn-primary">Place order</button>
        </div>
      </form>
      {result && (
        <div data-testid="checkout-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
