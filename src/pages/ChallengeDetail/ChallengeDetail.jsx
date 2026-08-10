import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CompletionModal from '../../components/CompletionModal/CompletionModal';
import styles from './ChallengeDetail.module.css';

function ChallengeDetail() {
  const [journalEntry, setJournalEntry] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleComplete = () => {
    setShowModal(true);
  };

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <p className={styles.dayLabel}>Day 2</p>
        <h1 className={styles.title}>Calm is Contagious</h1>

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
        <div className={styles.whyBox}>
          <h3>Why It Matters</h3>
          <p>
            KaiB was amazing with our cats!! This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twice a day for three days. Kai spent a considerable amount of time playing and engaging with our cats.
          </p>
        </div>

        <div className={styles.strategyBox}>
          <span className={styles.strategyIcon}>🎯</span>
          <div>
            <h4>Quick Strategy</h4>
            <p>Try whispering when you feel like yelling.</p>
          </div>
        </div>

        <div className={styles.journalBox}>
          <span className={styles.journalIcon}>📔</span>
          <div className={styles.journalContent}>
            <h4>Your Journal</h4>
            <textarea
              placeholder="When did I last model calm?"
              value={journalEntry}
              onChange={(e) => setJournalEntry(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.completeWrapper}>
          <button className={styles.completeBtn} onClick={handleComplete}>
            Mark as Complete
          </button>
        </div>
      </div>

      {showModal && (
        <CompletionModal onClose={() => setShowModal(false)} />
      )}

      <Footer />
    </div>
  );
}

export default ChallengeDetail;