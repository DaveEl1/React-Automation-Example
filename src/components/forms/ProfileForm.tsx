import { useState } from 'react';

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function ProfileForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [bio, setBio] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!firstName.trim()) {
      setResult({ kind: 'error', message: 'First name is required.' });
      return;
    }
    if (!lastName.trim()) {
      setResult({ kind: 'error', message: 'Last name is required.' });
      return;
    }
    setResult({
      kind: 'success',
      message: `Profile updated for ${firstName.trim()} ${lastName.trim()}.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Public profile</h3>
      <p className="hint">This information is visible to other members.</p>
      <form data-testid="profile-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="profile-first-name">First name</label>
            <input
              id="profile-first-name"
              data-testid="profile-first-name"
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder="Jane"
            />
          </div>
          <div className="field">
            <label htmlFor="profile-last-name">Last name</label>
            <input
              id="profile-last-name"
              data-testid="profile-last-name"
              type="text"
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
              placeholder="Doe"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="profile-bio">Bio (optional)</label>
            <textarea
              id="profile-bio"
              data-testid="profile-bio"
              rows={3}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder="A short introduction about you…"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="update-profile-button" className="btn-primary">Update profile</button>
        </div>
      </form>
      {result && (
        <div data-testid="profile-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
