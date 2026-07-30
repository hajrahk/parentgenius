import { useState } from 'react';
import styles from './YesNoStep.module.css';

function YesNoStep({ question, buttonText = 'Save & Next', onNext, onBack }) {
  const [selected, setSelected] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const handleSelect = (value) => {
    setSelected(value);
    setShowWarning(false);
  };

  const handleNextClick = () => {
    if (selected === null) {
      setShowWarning(true);
      return;
    }
    onNext(selected);
  };

  return (
    <div>
      <h3 className={styles.question}>{question}</h3>

      <div className={styles.options}>
        <label className={`${styles.option} ${selected === 'Yes' ? styles.selected : ''}`}>
          Yes
          <input
            type="radio"
            checked={selected === 'Yes'}
            onChange={() => handleSelect('Yes')}
            className={styles.hiddenRadio}
          />
        </label>

        <label className={`${styles.option} ${selected === 'No' ? styles.selected : ''}`}>
          No
          <input
            type="radio"
            checked={selected === 'No'}
            onChange={() => handleSelect('No')}
            className={styles.hiddenRadio}
          />
        </label>
      </div>

      {showWarning && (
        <p className={styles.warning}>Please select Yes or No to continue.</p>
      )}

      <div className={styles.buttonRow}>
        {onBack && (
          <button className={styles.backBtn} onClick={onBack}>
            Back
          </button>
        )}
        <button className={styles.nextBtn} onClick={handleNextClick}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default YesNoStep;