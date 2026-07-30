import { useState } from 'react';
import styles from './DashboardHero.module.css';
import ProgressCard from '../ProgressCard/ProgressCard';

function DashboardHero() {
  const [searchText, setSearchText] = useState('');

  return (
    <div className={styles.hero}>
      <div className={styles.left}>
        <h1 className={styles.heading}>
          Even a 10-minute play break can brighten your child's day.
        </h1>
        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="What do you want to fix today?"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button>Submit</button>
        </div>
      </div>

      <div className={styles.right}>
        <ProgressCard />
      </div>
    </div>
  );
}

export default DashboardHero;