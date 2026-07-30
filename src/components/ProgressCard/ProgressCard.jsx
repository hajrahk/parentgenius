import styles from './ProgressCard.module.css';

function ProgressCard() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.badge}>📊</div>

      <div className={styles.card}>
        <p className={styles.date}>3 APRIL, 2025</p>
        <h4 className={styles.title}>30-Day Challenges</h4>
        <button className={styles.button}>Continue Challenge</button>
      </div>

      <div className={styles.ringWrapper}>
        <svg viewBox="0 0 120 120" className={styles.ring}>
          <circle cx="60" cy="60" r="52" className={styles.ringBg} />
          <circle
            cx="60" cy="60" r="52"
            className={styles.ringProgress}
            style={{ strokeDasharray: 326.7, strokeDashoffset: 326.7 * (1 - 0.65) }}
          />
        </svg>
        <span className={styles.percentage}>65%</span>
      </div>

      <span className={`${styles.dot} ${styles.dotBlue}`} style={{ width: 10, height: 10, top: -30, right: 60 }} />
      <span className={`${styles.dot} ${styles.dotGreen}`} style={{ width: 14, height: 14, bottom: -20, left: -10 }} />
      <span className={`${styles.dot} ${styles.dotGray}`} style={{ width: 8, height: 8, bottom: 10, right: -20 }} />
    </div>
  );
}

export default ProgressCard;