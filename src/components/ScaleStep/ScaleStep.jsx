import { useState } from 'react';
import styles from './ScaleStep.module.css';

function ScaleStep({ question, min = 1, max = 5, onNext, onBack }) {
  const [selectedValue, setSelectedValue] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const levels = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  const handleSelect = (value) => {
    setSelectedValue(value);
    setShowWarning(false);
  };

  const handleNextClick = () => {
    if (selectedValue === null) {
      setShowWarning(true);
      return;
    }
    onNext(selectedValue);
  };

  return (
    <div>
      <h3 className={styles.question}>{question}</h3>

      <div className={styles.scaleRow}>
        {levels.map((level) => (
          <button
            key={level}
            className={level <= (selectedValue || 0) ? styles.filledBar : styles.emptyBar}
            onClick={() => handleSelect(level)}
          >
            {level === selectedValue && <span>»</span>}
          </button>
        ))}
      </div>

      {selectedValue && <p className={styles.scaleLabel}>Scale {selectedValue}</p>}

      {showWarning && (
        <p className={styles.warning}>Please select a value on the scale.</p>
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

export default ScaleStep;