import { useState } from 'react';

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function RegistrationForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!fullName.trim()) {
      setResult({ kind: 'error', message: 'Full name is required.' });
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
    if (confirmPassword !== password) {
      setResult({ kind: 'error', message: 'Passwords do not match.' });
      return;
    }
    setResult({ kind: 'success', message: `Account created for ${fullName}.` });
  };

  return (
    <section className="ui-element-block">
      <h3>Create an account</h3>
      <p className="hint">All fields are required and validated on submit.</p>
      <form data-testid="registration-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="reg-name">Full name</label>
            <input
              id="reg-name"
              data-testid="reg-name"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Jane Doe"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="reg-email">Email</label>
            <input
              id="reg-email"
              data-testid="reg-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label htmlFor="reg-password">Password</label>
            <input
              id="reg-password"
              data-testid="reg-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
            />
          </div>
          <div className="field">
            <label htmlFor="reg-confirm">Confirm password</label>
            <input
              id="reg-confirm"
              data-testid="reg-confirm"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Repeat your password"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="create-account-button" className="btn-primary">Create account</button>
        </div>
      </form>
      {result && (
        <div data-testid="registration-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
