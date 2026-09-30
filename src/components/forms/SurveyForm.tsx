import { useState } from 'react';

const RATING_OPTIONS = [1, 2, 3, 4, 5] as const;
const RECOMMEND_OPTIONS = [
  { id: 'yes', label: 'Yes' },
  { id: 'no', label: 'No' },
] as const;

interface Result {
  kind: 'success' | 'error';
  message: string;
}

export function SurveyForm() {
  const [rating, setRating] = useState<number | null>(null);
  const [recommend, setRecommend] = useState<string>('');
  const [comments, setComments] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (rating === null) {
      setResult({ kind: 'error', message: 'Please select a rating.' });
      return;
    }
    if (!recommend) {
      setResult({ kind: 'error', message: 'Please answer the recommendation question.' });
      return;
    }
    const parts = [`rated ${rating}/5`, `would recommend: ${recommend}`];
    if (comments.trim()) parts.push('with comments');
    setResult({ kind: 'success', message: `Thanks! Your survey was submitted (${parts.join(', ')}).` });
  };

  return (
    <section className="ui-element-block">
      <h3>Quick feedback</h3>
      <p className="hint">Tell us how the experience felt.</p>
      <form data-testid="survey-form" onSubmit={handleSubmit} noValidate>
        <div className="field field-wide">
          <label id="survey-rating-label">How would you rate your experience?</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="survey-rating-label" data-testid="survey-rating-group">
            {RATING_OPTIONS.map((value) => (
              <label key={value} className="checkbox-label">
                <input
                  type="radio"
                  name="survey-rating"
                  value={String(value)}
                  checked={rating === value}
                  onChange={() => setRating(value)}
                  data-testid={`survey-rating-${value}`}
                />
                {value}
              </label>
            ))}
          </div>
        </div>
        <div className="field field-wide">
          <label id="survey-recommend-label">Would you recommend us to a friend?</label>
          <div className="radio-group" role="radiogroup" aria-labelledby="survey-recommend-label" data-testid="survey-recommend-group">
            {RECOMMEND_OPTIONS.map((entry) => (
              <label key={entry.id} className="checkbox-label">
                <input
                  type="radio"
                  name="survey-recommend"
                  value={entry.id}
                  checked={recommend === entry.id}
                  onChange={() => setRecommend(entry.id)}
                  data-testid={`survey-recommend-${entry.id}`}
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
            data-testid="survey-comments"
            rows={3}
            value={comments}
            onChange={(event) => setComments(event.target.value)}
            placeholder="Anything else you'd like to share?"
          />
        </div>
        <div className="form-actions">
          <button type="submit" data-testid="submit-survey-button" className="btn-primary">Submit survey</button>
        </div>
      </form>
      {result && (
        <div data-testid="survey-result" className={`output-box ${result.kind}`} role="status">
          {result.message}
        </div>
      )}
    </section>
  );
}
