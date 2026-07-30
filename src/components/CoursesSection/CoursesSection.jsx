import CourseCard from '../CourseCard/CourseCard';
import styles from './CoursesSection.module.css';
import familyImage from '../../assets/images/family.png';

const courses = [
  {
    image: familyImage,
    category: 'Parenting Guidance',
    duration: '3 Month',
    title: 'Step-by-Step Parenting and Children Guidance',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    image: familyImage,
    category: 'Parenting Guidance',
    duration: '3 Month',
    title: 'Step-by-Step Parenting and Children Guidance',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    image: familyImage,
    category: 'Parenting Guidance',
    duration: '3 Month',
    title: 'Step-by-Step Parenting and Children Guidance',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    image: familyImage,
    category: 'Parenting Guidance',
    duration: '3 Month',
    title: 'Step-by-Step Parenting and Children Guidance',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
];

function CoursesSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        Comprehensive <span className={styles.highlight}>Parent &amp; Child Courses</span>
      </h2>

      <div className={styles.headerRow}>
        <p className={styles.subheading}>Courses For You</p>
        <a href="#" className={styles.seeAll}>See all</a>
      </div>

      <div className={styles.grid}>
        {courses.map((course, index) => (
          <CourseCard key={index} {...course} />
        ))}
      </div>
    </section>
  );
}

export default CoursesSection;