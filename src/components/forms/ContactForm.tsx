import { useState } from 'react';

const SUBJECTS = ['General', 'Billing', 'Support', 'Feedback'] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<string>(SUBJECTS[0]);
  const [message, setMessage] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setResult({ kind: 'error', message: 'Name is required.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setResult({ kind: 'error', message: 'Enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setResult({ kind: 'error', message: 'Message must be at least 10 characters.' });
      return;
    }
    setResult({ kind: 'success', message: `Message sent to ${subject.toLowerCase()} team.` });
  };

  return (
    <section className="ui-element-block">
      <h3>Contact us</h3>
      <p className="hint">We usually reply within one business day.</p>
      <form data-testid="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              data-testid="contact-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              data-testid="contact-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="field field-wide">
            <label htmlFor="contact-subject">Subject</label>
            <select
              id="contact-subject"
              data-testid="contact-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            >
              {SUBJECTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="field field-wide">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              data-testid="contact-message"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="How can we help?"
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="send-message-button" className="btn-primary">Send message</button>
        </div>
      </form>
      {result && (
        <div data-testid="contact-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
