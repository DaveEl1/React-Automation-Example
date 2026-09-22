import { useState } from 'react';

const RATINGS = ['1', '2', '3', '4', '5'] as const;
const RECOMMENDATIONS = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function SurveyForm() {
  const [rating, setRating] = useState('');
  const [recommend, setRecommend] = useState('');
  const [comments, setComments] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!rating) {
      setResult({ kind: 'error', message: 'Please select a rating.' });
      return;
    }
    if (!recommend) {
      setResult({ kind: 'error', message: 'Please answer the recommendation question.' });
      return;
    }
    setResult({
      kind: 'success',
      message: `Thanks for your feedback! Rating: ${rating}/5.`,
    });
  };

  return (
    <section className="ui-element-block">
      <h3>Quick survey</h3>
      <p className="hint">Two required questions and optional comments.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field field-wide" style={{ marginBottom: '12px' }}>
          <label id="survey-rating-label">Overall rating (1–5)</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="survey-rating-label">
            {RATINGS.map((value) => (
              <label key={value} className="checkbox-label">
                <input
                  type="radio"
                  name="survey-rating"
                  value={value}
                  checked={rating === value}
                  onChange={() => setRating(value)}
                />
                {value}
              </label>
            ))}
          </div>
        </div>
        <div className="field field-wide" style={{ marginBottom: '12px' }}>
          <label id="survey-recommend-label">Would you recommend us?</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="survey-recommend-label">
            {RECOMMENDATIONS.map((entry) => (
              <label key={entry.id} className="checkbox-label">
                <input
                  type="radio"
                  name="survey-recommend"
                  value={entry.id}
                  checked={recommend === entry.id}
                  onChange={() => setRecommend(entry.id)}
                />
                {entry.label}
              </label>
            ))}
          </div>
        </div>
        <div className="field field-wide">
          <label htmlFor="survey-comments">Comments (optional)</label>
          <textarea
            id="survey-comments"
            rows={3}
            value={comments}
            onChange={(event) => setComments(event.target.value)}
            placeholder="Tell us more…"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">Submit survey</button>
        </div>
      </form>
      {result && (
        <div className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
