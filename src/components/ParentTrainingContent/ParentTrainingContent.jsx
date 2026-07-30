import CourseCard from '../CourseCard/CourseCard';
import ResourceCard from '../ResourceCard/ResourceCard';
import styles from './ParentTrainingContent.module.css';
import courseSpotlight1 from '../../assets/images/course-spotlight.png';
import courseSpotlight2 from '../../assets/images/auth-family.jpg';
import resourceImage from '../../assets/images/resource.png';

const courseData = {
  category: 'Parenting Guidance',
  duration: '3 Month',
  title: 'Step-by-Step Parenting and Children Guidance',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  image: courseSpotlight1,
};

const resourceData = {
  image: resourceImage,
  title: 'The Time Has Come',
  description: 'Lindbergh\'s Pharmacy is an Athens, Georgia institution...',
  price: '27.89',
  oldPrice: '39.99',
};

function ParentTrainingContent() {
  return (
    <div className={styles.wrapper}>
      <section className={styles.section}>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>Resources</h2>
          <a href="#" className={styles.seeAll}>See all</a>
        </div>
        <div className={styles.scrollRow}>
          {[1, 2, 3, 4].map((i) => (
            <ResourceCard key={i} {...resourceData} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>Course Spotlight</h2>
          <a href="#" className={styles.seeAll}>See all</a>
        </div>
        <div className={styles.grid}>
          {[1, 2, 3, 4].map((i) => (
            <CourseCard
              key={i}
              {...courseData}
              image={i % 2 === 0 ? courseSpotlight2 : courseSpotlight1}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>Software Solutions</h2>
          <a href="#" className={styles.seeAll}>See all</a>
        </div>
        <div className={styles.scrollRow}>
          {[1, 2, 3, 4].map((i) => (
            <ResourceCard key={i} {...resourceData} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ParentTrainingContent;