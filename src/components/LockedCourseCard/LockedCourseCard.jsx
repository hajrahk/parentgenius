import styles from './LockedCourseCard.module.css';

function LockedCourseCard({ image, badge, rating, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} />
        <div className={styles.overlay}>
          <div className={styles.topRow}>
            <span className={styles.badge}>{badge}</span>
            <span className={styles.rating}>⭐ {rating}</span>
          </div>
          <span className={styles.bookmark}>🔖</span>
          <div className={styles.bottomContent}>
            <h4 className={styles.title}>{title}</h4>
            <p className={styles.description}>{description}</p>
            <button className={styles.unlockBtn}>Upgrade to Unlock</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LockedCourseCard;