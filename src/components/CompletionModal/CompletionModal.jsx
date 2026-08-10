import styles from './CompletionModal.module.css';

function CompletionModal({ onClose, points = 10, streakDays = 12 }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <span>🎓</span>
          <span>ParentGenius</span>
        </div>

        <div className={styles.body}>
          <div className={styles.icon}>🦖</div>

          <p className={styles.points}>✨ {points} points received</p>
          <h3 className={styles.title}>You learned {streakDays} days in a row!</h3>
          <p className={styles.subtext}>
            Come back tomorrow again to learn more and to protect your streak
          </p>

          <button className={styles.continueBtn} onClick={onClose}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompletionModal;