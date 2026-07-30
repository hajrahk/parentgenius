import styles from './TutorialsGuidance.module.css';
import familyImage from '../../assets/images/family.png';

const steps = [
  { title: 'Start a daily Parenting Plan', description: 'Begin your journey by selecting one of our structured daily plans designed to create lasting positive changes in your family dynamics.' },
  { title: 'Focus on One Challenge', description: 'Choose just one specific parenting challenge to work on. Success comes from focused effort rather than trying to fix everything at once.' },
  { title: 'Complete the 7-Day Training', description: 'Follow our proven 7-day interactive training program specifically designed for your chosen challenge. Consistency is key to building new habits.' },
  { title: 'Explore Community Solutions', description: 'If you need additional support, browse our community-tested solutions and learn from other parents who face similar challenges.' },
  { title: 'Consider Expert Courses', description: 'For deeper transformation, explore our expert-led courses that provide comprehensive strategies and guidance.' },
  { title: 'Seek Professional Support', description: 'For more complex family dynamics, consider connecting with professional therapists who can provide personalized, one-on-one guidance.' },
];

const recommended = Array.from({ length: 3 }).map(() => ({
  image: familyImage,
  title: 'Age-appropriate character building activities',
  description: 'Age-appropriate character building activities',
  readTime: '3 min read',
}));

function TutorialsGuidance() {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Tutorials Guidance</h2>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.videoBox}>
            <button className={styles.playButton}>▶</button>
            <div className={styles.videoText}>
              <h3>Getting Started with Your Parenting Journey</h3>
              <p>Watch this 5-minute overview to understand our proven approach</p>
            </div>
          </div>

          <div className={styles.stepsList}>
            {steps.map((step, index) => (
              <div key={index} className={styles.stepItem}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <div>
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <h3 className={styles.sidebarHeading}>Recommended</h3>
          {recommended.map((item, index) => (
            <div key={index} className={styles.recommendedCard}>
              <img src={item.image} alt={item.title} />
              <div>
                <p className={styles.recommendedTitle}>{item.title}</p>
                <p className={styles.recommendedMeta}>{item.readTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TutorialsGuidance;