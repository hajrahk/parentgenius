import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CoursesSidebar from '../../components/CoursesSidebar/CoursesSidebar';
import styles from './Community.module.css';

const solutions = Array.from({ length: 6 }).map(() => ({
  avatar: '👤',
  name: 'CatLover92 · 22 Jul',
  rating: 5,
  count: 30,
  text: 'KaiB was amazing with our cats!! 🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious.',
}));

function Community() {
  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [searchText, setSearchText] = useState('Single Parenting');
  const [newSolution, setNewSolution] = useState('');
  const [submittedSolutions, setSubmittedSolutions] = useState([]);

  const handleSubmit = () => {
    if (!newSolution.trim()) return;
    setSubmittedSolutions([...submittedSolutions, newSolution]);
    setNewSolution('');
  };

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1 className={styles.heading}>Community Solutions</h1>
        <p className={styles.text}>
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
          <div className={styles.topRow}>
            <h2 className={styles.sectionHeading}>Community Solutions</h2>
            <input
              type="text"
              className={styles.searchInput}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div className={styles.grid}>
            {solutions.map((sol, index) => (
              <div key={index} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span>{sol.avatar}</span>
                  <span>{sol.name}</span>
                </div>
                <p className={styles.stars}>{'★'.repeat(sol.rating)} ({sol.count})</p>
                <p className={styles.cardText}>{sol.text}</p>
                <a href="#" className={styles.readMore}>Read More</a>
              </div>
            ))}

            {submittedSolutions.map((text, index) => (
              <div key={`new-${index}`} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span>👤</span>
                  <span>You · Just now</span>
                </div>
                <p className={styles.cardText}>{text}</p>
              </div>
            ))}
          </div>

          <div className={styles.submitRow}>
            <input
              type="text"
              placeholder="Type your solution"
              value={newSolution}
              onChange={(e) => setNewSolution(e.target.value)}
              className={styles.submitInput}
            />
            <button className={styles.submitBtn} onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Community;