import styles from './InProgressCard.module.css';

function InProgressCard({ image, title, instructor, avatar, progress, lessonInfo }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.instructorRow}>
        <span className={styles.avatar}>{avatar || '👤'}</span>
        <span className={styles.instructor}>{instructor}</span>
      </div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }}></div>
      </div>
      <p className={styles.lessonInfo}>{lessonInfo}</p>
    </div>
  );
}

export default InProgressCard;