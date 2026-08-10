import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from './Challenges.module.css';
import familyImage from '../../assets/images/family.png';

const weekDays = [
  { day: 'Mo', date: 22 },
  { day: 'Tu', date: 23 },
  { day: 'We', date: 24 },
  { day: 'Th', date: 25 },
  { day: 'Fr', date: 26 },
  { day: 'Sa', date: 27 },
  { day: 'Su', date: 28 },
];

const dailyChallenges = Array.from({ length: 4 }).map((_, i) => ({
  id: i + 1,
  day: `Day ${i + 1}`,
  title: 'Calm is Contagious',
  tag: '18 Points',
  image: familyImage,
}));

function Challenges() {
  const [completedDays, setCompletedDays] = useState(0);
  const totalDays = 30;
  const progressPercent = Math.round((completedDays / totalDays) * 100);
  const [selectedDate, setSelectedDate] = useState(25);
  const [streakDays] = useState(5);

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1 className={styles.heading}>Challenges</h1>
      </div>

      <div className={styles.progressBanner}>
        <div className={styles.progressText}>
          <h2>30-Day Parenting Challenge</h2>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className={styles.progressRow}>
            <span>Day {completedDays} of {totalDays}</span>
            <span>{progressPercent}% Complete</span>
          </div>
        </div>
        <div className={styles.badge}>
          🛡️ <span>NEW<br />YOUR BADGE</span>
        </div>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.mainCol}>
          <div className={styles.calendarRow}>
            <div className={styles.weekDays}>
              {weekDays.map((d) => (
                <button
                  key={d.date}
                  className={selectedDate === d.date ? styles.dayActive : styles.day}
                  onClick={() => setSelectedDate(d.date)}
                >
                  <span className={styles.dayLabel}>{d.day}</span>
                  <span className={styles.dayNumber}>{d.date}</span>
                </button>
              ))}
            </div>
            <span className={styles.monthLabel}>📅 May</span>
          </div>

          <div className={styles.challengeList}>
            {dailyChallenges.map((challenge) => (
              <div key={challenge.id} className={styles.challengeItem}>
                <img src={challenge.image} alt={challenge.title} />
                <div className={styles.challengeInfo}>
                  <p className={styles.challengeDay}>{challenge.day}: {challenge.title}</p>
                  <span className={styles.challengeTag}>{challenge.tag}</span>
                </div>
                <Link to="/challenge-detail" className={styles.startBtn}>
                  Start Challenge
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <p className={styles.streakNumber}>{String(streakDays).padStart(2, '0')}</p>
          <p className={styles.streakLabel}>Streak Days ! 🔥</p>
          <p className={styles.streakText}>This is the longest Streak you've ever had</p>

          <div className={styles.streakBarWrapper}>
            <div className={styles.streakBar}>
              <div className={styles.streakBarFill} style={{ width: `${(streakDays / 14) * 100}%` }}></div>
            </div>
            <div className={styles.streakMarkers}>
              <span>7</span>
              <span>14</span>
            </div>
          </div>

          <div className={styles.weekFlames}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
              <span key={day} className={i < streakDays ? styles.flameActive : styles.flame}>
                🔥
              </span>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Challenges;