import styles from './ChildTrainingGrid.module.css';
import familyImage from '../../assets/images/family.png';

const activities = Array.from({ length: 9 }).map(() => ({
  image: familyImage,
  title: 'Age-appropriate character building activities',
  description: 'Age-appropriate character building activities',
  readTime: '3 min read',
  likes: '351,232',
}));

function ChildTrainingGrid() {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Child Training</h2>

      <div className={styles.grid}>
        {activities.map((activity, index) => (
          <div key={index} className={styles.card}>
            <img src={activity.image} alt={activity.title} className={styles.image} />
            <div className={styles.content}>
              <p className={styles.dotTitle}>
                <span className={styles.dot}></span> {activity.title}
              </p>
              <p className={styles.description}>{activity.description}</p>
              <div className={styles.meta}>
                <a href="#" className={styles.readMore}>Read more</a>
                <span>{activity.readTime}</span>
                <span>❤ {activity.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChildTrainingGrid;