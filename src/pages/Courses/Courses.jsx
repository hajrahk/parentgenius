import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import CoursesSidebar from '../../components/CoursesSidebar/CoursesSidebar';
import InProgressCard from '../../components/InProgressCard/InProgressCard';
import CourseCard from '../../components/CourseCard/CourseCard';
import Footer from '../../components/Footer/Footer';
import styles from './Courses.module.css';
import familyImage from '../../assets/images/family.png';

const inProgressData = {
  image: familyImage,
  title: 'AWS Certified Solutions Architect',
  instructor: 'Lina',
  progress: 70,
  lessonInfo: 'Lesson 5 of 7',
};

const recommendedData = {
  category: 'Parenting Guidance',
  duration: '3 Month',
  title: 'Step-by-Step Parenting and Children Guidance',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  image: familyImage,
};

function Courses() {
  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [searchText, setSearchText] = useState('');

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1 className={styles.heroHeading}>Short Lessons: Powerful Results</h1>
        <p className={styles.heroText}>
          Explore short, expert-led courses for real parenting challenges—on your time. Start by choosing your child's age, then browse or filter to find the right challenge.
        </p>
      </div>

      <div className={styles.layout}>
        <CoursesSidebar
          selectedAge={selectedAge}
          setSelectedAge={setSelectedAge}
          selectedTopics={selectedTopics}
          setSelectedTopics={setSelectedTopics}
        />

        <div className={styles.main}>
          <div className={styles.searchRow}>
            <h2 className={styles.welcomeHeading}>Welcome back, ready for your next lesson?</h2>
            <div className={styles.searchBox}>
              <input
                type="text"
                placeholder="Search for Courses"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.inProgressGrid}>
            {[1, 2, 3].map((i) => (
              <InProgressCard key={i} {...inProgressData} />
            ))}
          </div>

          <h2 className={styles.sectionHeading}>Recommended for you</h2>
          <div className={styles.recommendedGrid}>
            {[1, 2, 3, 4].map((i) => (
              <CourseCard key={i} {...recommendedData} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Courses;