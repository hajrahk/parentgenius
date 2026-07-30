import { Link } from 'react-router-dom';
import styles from './CourseCard.module.css';

function CourseCard({ image, category, duration, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{category}</span>
          <span>{duration}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <Link to="/course-details" className={styles.button}>View Detail</Link>
      </div>
    </div>
  );
}

export default CourseCard;