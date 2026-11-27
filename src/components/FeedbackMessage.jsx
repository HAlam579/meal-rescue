import { useEffect } from 'react';
import '../styles/components/feedback-message.css';

export default function FeedbackMessage({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(onClose, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className={`feedback-message feedback-message--${type}`}
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <span className="feedback-message__icon" aria-hidden="true">
        {type === 'error' ? '⚠️' : '✓'}
      </span>

      <span className="feedback-message__text">{message}</span>

      <button
        type="button"
        className="feedback-message__close"
        onClick={onClose}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}