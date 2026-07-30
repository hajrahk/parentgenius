import { useState } from 'react';
import styles from './SliderStep.module.css';

function SliderStep({ childrenCount, onNext, onBack }) {
  const initialAges = Array.from({ length: childrenCount }).map(() => 10);
  const [ages, setAges] = useState(initialAges);

  const updateAge = (index, newAge) => {
    const updated = [...ages];
    updated[index] = newAge;
    setAges(updated);
  };

  return (
    <div>
      <h3 className={styles.question}>List the ages of your children</h3>

      {ages.map((age, index) => (
        <div key={index} className={styles.sliderBlock}>
          <p className={styles.childLabel}>Child {index + 1}</p>

          <div className={styles.numberRow}>
            {[age - 2, age - 1, age, age + 1, age + 2].map((num, i) => (
              <span
                key={i}
                className={num === age ? styles.activeNumber : styles.number}
              >
                {num}
              </span>
            ))}
          </div>

          <input
            type="range"
            min="0"
            max="25"
            value={age}
            onChange={(e) => updateAge(index, Number(e.target.value))}
            className={styles.slider}
          />
        </div>
      ))}

      <div className={styles.buttonRow}>
        {onBack && (
          <button className={styles.backBtn} onClick={onBack}>
            Back
          </button>
        )}
        <button className={styles.nextBtn} onClick={() => onNext(ages)}>
          Save &amp; Next
        </button>
      </div>
    </div>
  );
}

export default SliderStep;