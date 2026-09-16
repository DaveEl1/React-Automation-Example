import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function StarRatingElement() {
  const [rating, setRating] = useState(0);

  return (
    <ElementBlock name="star-rating" title="Star Rating" output={rating > 0 ? `${rating} star${rating === 1 ? '' : 's'}` : 'No rating'}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          data-testid={`ui-star-${star}`}
          className={star <= rating ? 'star active' : 'star'}
          onClick={() => setRating(star)}
        >
          ★
        </button>
      ))}
    </ElementBlock>
  );
}
