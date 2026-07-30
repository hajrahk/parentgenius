import { useState } from 'react';
import styles from './NumberStep.module.css';
import kidsImage from '../../assets/images/family.png';

function NumberStep({ question, onNext, onBack }) {
  const [count, setCount] = useState('');
  const [showWarning, setShowWarning] = useState(false);

  const handleChange = (value) => {
    const digitsOnly = value.replace(/[^0-9]/g, '');
    setCount(digitsOnly);
    setShowWarning(false);
  };

  const handleNextClick = () => {
    if (!count || Number(count) < 1) {
      setShowWarning(true);
      return;
    }
    onNext(Number(count));
  };

  return (
    <div>
      <h3 className={styles.question}>{question}</h3>

      <div className={styles.imageWrapper}>
        <img src={kidsImage} alt="Children" />
      </div>

      <div className={styles.field}>
        <label>Number of Children</label>
        <input
          type="text"
          inputMode="numeric"
          placeholder="e.g. 2"
          value={count}
          onChange={(e) => handleChange(e.target.value)}
        />
      </div>

      {showWarning && (
        <p className={styles.warning}>Please enter a valid number of children.</p>
      )}

      <div className={styles.buttonRow}>
        {onBack && (
          <button className={styles.backBtn} onClick={onBack}>
            Back
          </button>
        )}
        <button className={styles.nextBtn} onClick={handleNextClick}>
          Save &amp; Next
        </button>
      </div>
    </div>
  );
}

export default NumberStep;