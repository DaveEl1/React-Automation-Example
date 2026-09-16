import { useState } from 'react';
import { ElementBlock } from './ElementBlock';

export function ToastNotificationElement() {
  const [message, setMessage] = useState('');

  return (
    <ElementBlock name="toast" title="Toast Notification" output={message || 'No toast shown'}>
      <button type="button" data-testid="ui-toast-button" onClick={() => setMessage('Success! Action completed.')}>
        Show Toast
      </button>
      {message && (
        <div className="toast" role="alert">
          {message}
        </div>
      )}
    </ElementBlock>
  );
}
