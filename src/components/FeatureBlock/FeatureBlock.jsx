import styles from './FeatureBlock.module.css';

function FeatureBlock({ image, title, highlight, description, reverse, decorated, badgeText }) {
  return (
    <div className={`${styles.block} ${reverse ? styles.reverse : ''}`}>
      <div className={styles.imageWrapper}>
        {decorated && <div className={styles.circleDecor}></div>}
        <img src={image} alt={title} />
        {decorated && (
          <div className={styles.badge}>
          <span className={styles.badgeIcon}>🧭</span>
            <span>{badgeText}</span>
          </div>
        )}
      </div>
      <div className={styles.textWrapper}>
        <h3 className={styles.title}>
          {title} <span className={styles.highlight}>{highlight}</span>
        </h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}

export default FeatureBlock;