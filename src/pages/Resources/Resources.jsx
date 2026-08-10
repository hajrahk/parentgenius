import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import ResourceCard from '../../components/ResourceCard/ResourceCard';
import styles from './Resources.module.css';
import resourceImage from '../../assets/images/resource.png';

const bookData = {
  image: resourceImage,
  title: 'The Time Has Come',
  description: "Lindbergh's Pharmacy is an Athens, Georgia institution...",
  price: '27.89',
  oldPrice: '39.99',
};

function Resources() {
  const [searchText, setSearchText] = useState('');

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1 className={styles.heading}>Resources</h1>
        <p className={styles.text}>
          A collection of carefully selected resources, including books and guides, to support parents in effective parenting and help children in their learning and development journey.
        </p>
      </div>

      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Search resources"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.wrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Books (Order fro Amazon )</h2>
          <div className={styles.grid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ResourceCard key={i} {...bookData} />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>Books (Affiliate links)</h2>
          <div className={styles.grid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <ResourceCard key={i} {...bookData} />
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default Resources;