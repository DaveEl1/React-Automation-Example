import { useState } from 'react';

const THEMES = ['Light', 'Dark', 'System default'] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function SettingsForm() {
  const [username, setUsername] = useState('');
  const [theme, setTheme] = useState<string>(THEMES[0]);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [smsNotifs, setSmsNotifs] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!username.trim()) {
      setResult({ kind: 'error', message: 'Username is required.' });
      return;
    }
    const channels = [
      emailNotifs && 'email',
      smsNotifs && 'SMS',
      pushNotifs && 'push',
    ].filter(Boolean);
    setResult({
      kind: 'success',
      message: `Settings saved for ${username.trim()} — theme: ${theme}, notifications via ${
        channels.length > 0 ? channels.join(', ') : 'none'
      }.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Account settings</h3>
      <p className="hint">Update your username, theme and notification preferences.</p>
      <form data-testid="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="settings-username">Username</label>
            <input
              id="settings-username"
              data-testid="settings-username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="yourname"
            />
          </div>
          <div className="field">
            <label htmlFor="settings-theme">Theme</label>
            <select
              id="settings-theme"
              data-testid="settings-theme"
              value={theme}
              onChange={(event) => setTheme(event.target.value)}
            >
              {THEMES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <label className="checkbox-label">
          <input
            id="settings-notif-email"
            data-testid="settings-notif-email"
            type="checkbox"
            checked={emailNotifs}
            onChange={(event) => setEmailNotifs(event.target.checked)}
          />
          Email notifications
        </label>
        <label className="checkbox-label">
          <input
            id="settings-notif-sms"
            data-testid="settings-notif-sms"
            type="checkbox"
            checked={smsNotifs}
            onChange={(event) => setSmsNotifs(event.target.checked)}
          />
          SMS notifications
        </label>
        <label className="checkbox-label">
          <input
            id="settings-notif-push"
            data-testid="settings-notif-push"
            type="checkbox"
            checked={pushNotifs}
            onChange={(event) => setPushNotifs(event.target.checked)}
          />
          Push notifications
        </label>
        <div className="form-actions">
          <button type="submit" data-testid="save-settings-button" className="btn-primary">Save settings</button>
        </div>
      </form>
      {result && (
        <div data-testid="settings-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
