import { useState } from 'react';
import styles from './Modal.module.css';

function Modal({ title, icon, description, buttonText, onButtonClick, showStars, onRate }) {
  const [selectedRating, setSelectedRating] = useState(0);

  const handleStarClick = (star) => {
    setSelectedRating(star);
    if (onRate) onRate(star);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <span>🎓</span>
          <span>ParentGenius</span>
        </div>

        <div className={styles.body}>
          <h3 className={styles.title}>{title}</h3>

          {icon && <div className={styles.icon}>{icon}</div>}

          {showStars && (
            <div className={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={styles.star}
                  onClick={() => handleStarClick(star)}
                  style={{ opacity: star <= selectedRating ? 1 : 0.4, cursor: 'pointer' }}
                >
                  ⭐
                </span>
              ))}
            </div>
          )}

          {description && <p className={styles.description}>{description}</p>}

          <button className={styles.button} onClick={onButtonClick}>
            {selectedRating > 0 ? 'Submit Rating' : buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;