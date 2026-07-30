import { useState } from 'react';
import styles from './ChecklistStep.module.css';

function ChecklistStep({ question, options, allowOther, singleSelect, maxSelect, buttonText = 'Save & Next', onNext, onBack }) {
  const [selected, setSelected] = useState([]);
  const [otherText, setOtherText] = useState('');
  const [showWarning, setShowWarning] = useState(false);
  const [warningText, setWarningText] = useState('');

  const toggleOption = (option) => {
    setShowWarning(false);

    if (singleSelect) {
      setSelected([option]);
      return;
    }

    if (selected.includes(option)) {
      setSelected(selected.filter((item) => item !== option));
    } else {
      if (maxSelect && selected.length >= maxSelect) {
        setWarningText(`You can only select up to ${maxSelect} options.`);
        setShowWarning(true);
        return;
      }
      setSelected([...selected, option]);
    }
  };

  const handleNextClick = () => {
    if (selected.length === 0) {
      setWarningText('Please select at least one option to continue.');
      setShowWarning(true);
      return;
    }
    onNext({ selected, otherText });
  };

  return (
    <div>
      <h3 className={styles.question}>{question}</h3>

      <div className={styles.options}>
        {options.map((option) => (
          <label
            key={option}
            className={`${styles.option} ${selected.includes(option) ? styles.selected : ''}`}
          >
            {option}
            <input
              type={singleSelect ? 'radio' : 'checkbox'}
              checked={selected.includes(option)}
              onChange={() => toggleOption(option)}
              className={styles.hiddenCheckbox}
            />
          </label>
        ))}
      </div>

      {allowOther && (
        <textarea
          className={styles.otherInput}
          placeholder="Other..."
          value={otherText}
          onChange={(e) => setOtherText(e.target.value)}
          maxLength={100}
        />
      )}

      {showWarning && <p className={styles.warning}>{warningText}</p>}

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

export default ChecklistStep;