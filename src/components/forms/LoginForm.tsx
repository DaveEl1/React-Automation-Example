import { useState } from 'react';

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) {
      setResult({ kind: 'error', message: 'Email is required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setResult({ kind: 'error', message: 'Enter a valid email address.' });
      return;
    }
    if (password.length < 8) {
      setResult({ kind: 'error', message: 'Password must be at least 8 characters.' });
      return;
    }
    setResult({
      kind: 'success',
      message: `Signed in as ${email}${rememberMe ? ' (session will persist)' : ''}.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Sign in</h3>
      <p className="hint">Use any email and a password of at least 8 characters.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              data-testid="ui-text-field"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              data-testid="ui-text-field"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
            />
          </div>
        </div>
        <label className="checkbox-label">
          <input
            id="login-remember"
            data-testid="ui-checkbox"
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
          />
          Remember me on this device
        </label>
        <div className="form-actions">
          <button type="submit" data-testid="ui-button" className="btn-primary">Sign in</button>
        </div>
      </form>
      {result && (
        <div data-testid="ui-alert" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
