import { useState } from 'react';
import styles from './FeedbackModal.module.css';

function FeedbackModal({ onClose, onSubmit }) {
  const [helped, setHelped] = useState(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    onSubmit({ helped, rating, feedback });
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <span>🎓</span>
          <span>ParentGenius</span>
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>Did this solution help?</h3>

          <div className={styles.helpedOptions}>
            <label className={`${styles.option} ${helped === 'Yes' ? styles.selected : ''}`}>
              Yes
              <input type="radio" checked={helped === 'Yes'} onChange={() => setHelped('Yes')} className={styles.hiddenInput} />
            </label>
            <label className={`${styles.option} ${helped === 'No' ? styles.selected : ''}`}>
              No
              <input type="radio" checked={helped === 'No'} onChange={() => setHelped('No')} className={styles.hiddenInput} />
            </label>
          </div>

          {helped === 'No' && (
            <p className={styles.hint}>
              If no, browse our community solutions or mini-courses, or additional resources.
            </p>
          )}

          <p className={styles.feedbackLabel}>Provide your feedback</p>
          <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={styles.star}
                onClick={() => setRating(star)}
                style={{ opacity: star <= rating ? 1 : 0.35 }}
              >
                ⭐
              </span>
            ))}
          </div>

          <textarea
            className={styles.textarea}
            placeholder="Type here..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            maxLength={150}
          />
          <p className={styles.charCount}>{150 - feedback.length} Characters Remaining</p>

          <button className={styles.submitBtn} onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default FeedbackModal;