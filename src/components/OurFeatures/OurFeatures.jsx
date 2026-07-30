import FeatureBlock from '../FeatureBlock/FeatureBlock';
import ProgressCard from '../ProgressCard/ProgressCard';
import styles from './OurFeatures.module.css';
import guidedSessionImage from '../../assets/images/guidedsession.jpg';

function OurFeatures() {
  return (
    <section className={styles.ourFeatures}>
      <h2 className={styles.heading}>
        Our <span className={styles.highlight}>Features</span>
      </h2>
      <p className={styles.subheading}>
        This very extraordinary feature can make learning activities more efficient
      </p>

      <div className={styles.block}>
        <div className={styles.textWrapper}>
          <h3 className={styles.blockTitle}>
            <span className={styles.highlight}>Guided Progress Path</span> For Parents and Childrens
          </h3>
          <p className={styles.blockDescription}>
            Track and support every stage of your child's learning journey with clear guidance for parents and structured training for children.
          </p>
        </div>
        <div className={styles.imageWrapper}>
          <ProgressCard />
        </div>
      </div>

  <FeatureBlock
  image={guidedSessionImage}
  title="Guided"
  highlight="Therapy Sessions"
  description="Professional therapy sessions designed to support children's emotional well-being and provide parents with guidance to nurture growth at home"
  reverse={false}
  decorated={true}
  badgeText="Expert Therapist Guidance"
/>
    </section>
  );
}

export default OurFeatures;