import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import LockedCourseCard from '../../components/LockedCourseCard/LockedCourseCard';
import ResourceCard from '../../components/ResourceCard/ResourceCard';
import FeedbackModal from '../../components/FeedbackModal/FeedbackModal';
import styles from './TopicResults.module.css';
import familyImage from '../../assets/images/family.png';

const lockedCardData = {
  image: familyImage,
  badge: 'Chores',
  rating: '4.2',
  title: 'Fun Chores for Kids',
  description: 'Teaching kids to do chores builds responsibility, confidence...',
};

const communityData = {
  avatar: '👤',
  name: 'CatLover92 · 22 Jul',
  rating: 5,
  count: 30,
  text: 'KaiB was amazing with our cats!! 🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious.',
};

const resourceData = {
  image: familyImage,
  title: 'The Time Has Come',
  description: "Lindbergh's Pharmacy is an Athens, Georgia institution...",
  price: '27.89',
  oldPrice: '39.99',
};

function TopicResults() {
  const [showModal, setShowModal] = useState(false);
  const [helpedChoice, setHelpedChoice] = useState(null);

  const handleHelpedClick = (choice) => {
    setHelpedChoice(choice);
    setShowModal(true);
  };

  const [searchParams] = useSearchParams();
const topicName = searchParams.get('topic') || 'Chores';

  const handleFeedbackSubmit = (data) => {
    console.log('Feedback submitted:', data);
  };

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <p className={styles.topicLabel}>Topic</p>
       <h1 className={styles.topicTitle}>{topicName}</h1>

        <div className={styles.tipCard}>
          <span className={styles.tipIcon}>💡</span>
          <p>
            Start with the first solution. If it doesn't work, just move down the list. Each step offers deeper support—simple and effective!
            <br /><br />
            Turn chores into a game—set a timer and race to beat the clock!
          </p>
        </div>
      </div>

      <div className={styles.wrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Courses by Topic</h2>
          <div className={styles.grid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <LockedCourseCard key={i} {...lockedCardData} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.headerRow}>
            <h2 className={styles.sectionHeading}>Community Solutions</h2>
            <button className={styles.unlockPill}>Upgrade to Unlock</button>
          </div>
          <div className={styles.communityGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={styles.communityCard}>
                <div className={styles.communityHeader}>
                  <span>{communityData.avatar}</span>
                  <span>{communityData.name}</span>
                </div>
                <p className={styles.communityStars}>{'★'.repeat(communityData.rating)} ({communityData.count})</p>
                <p className={styles.communityText}>{communityData.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.headerRow}>
            <h2 className={styles.sectionHeading}>Expert Courses</h2>
            <button className={styles.unlockPill}>Upgrade to Unlock</button>
          </div>
          <div className={styles.grid}>
            {[1, 2, 3].map((i) => (
              <LockedCourseCard key={i} {...lockedCardData} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Resources</h2>
          <div className={styles.resourceGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ResourceCard key={i} {...resourceData} />
            ))}
          </div>
        </section>

        <div className={styles.bottomRow}>
          <div className={styles.helpBanner}>
            <img src={familyImage} alt="1-on-1 help" />
            <div className={styles.helpOverlay}>
              <p>Turning everyday tasks into powerful moments of growth and self-worth.</p>
              <a href="#">Learn More</a>
            </div>
          </div>

          <div className={styles.feedbackBox}>
            <h3>Did this solution help?</h3>
            <button
              className={helpedChoice === 'Yes' ? styles.helpedActive : styles.helpedOption}
              onClick={() => handleHelpedClick('Yes')}
            >
              Yes
            </button>
            <button
              className={helpedChoice === 'No' ? styles.helpedActive : styles.helpedOption}
              onClick={() => handleHelpedClick('No')}
            >
              No
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <FeedbackModal
          onClose={() => setShowModal(false)}
          onSubmit={handleFeedbackSubmit}
        />
      )}

      <Footer />
    </div>
  );
}

export default TopicResults;