import styles from './CommunitySection.module.css';

function CommunitySection() {
  return (
    <section className={styles.section}>
      <div className={styles.textWrapper}>
        <h2 className={styles.heading}>
          <span className={styles.highlight}>Community Support Solutions</span> For Every Problem
        </h2>
        <p className={styles.description}>
          Creating a supportive community where parents, children, and trainers can share experiences, find solutions, and grow together.
        </p>
      </div>

      <div className={styles.graphicWrapper}>
        {/* Background second card (peeking out from behind) */}
        <div className={styles.backCard}></div>

        {/* Decorative dots */}
        <span className={styles.dot} style={{ width: 12, height: 12, top: 30, right: 90, backgroundColor: 'var(--color-primary)' }}></span>
        <span className={styles.dot} style={{ width: 20, height: 20, top: 40, right: 40, backgroundColor: '#a8c1f0' }}></span>
        <span className={styles.dot} style={{ width: 10, height: 10, top: 65, right: 20, backgroundColor: '#a8c1f0' }}></span>

        {/* Wavy lines decoration bottom-left */}
        <svg className={styles.wave} width="60" height="40" viewBox="0 0 60 40">
          <path d="M0 10 Q15 0 30 10 T60 10" stroke="var(--color-primary)" strokeWidth="2" fill="none" opacity="0.3"/>
          <path d="M0 20 Q15 10 30 20 T60 20" stroke="var(--color-primary)" strokeWidth="2" fill="none" opacity="0.3"/>
          <path d="M0 30 Q15 20 30 30 T60 30" stroke="var(--color-primary)" strokeWidth="2" fill="none" opacity="0.3"/>
        </svg>

        {/* Star badge circle, top-left */}
        <div className={styles.starBadge}>⭐</div>

        {/* Green banner */}
        <div className={styles.greenBanner}>
          Community Solutions
        </div>

        {/* Book icon circle, top-right */}
        <div className={styles.bookBadge}>📗</div>

        {/* Main review card */}
        <div className={styles.reviewCard}>
          <div className={styles.reviewHeader}>
            <span className={styles.avatar}>👤</span>
            <span className={styles.tag}>Sleep &amp; Routines</span>
          </div>

          <div className={styles.reviewMeta}>
            <span className={styles.reviewerName}>CatLover92 · 22 Jul</span>
            <span className={styles.stars}>★★★★★ <span className={styles.reviewCount}>(30)</span></span>
          </div>

          <p className={styles.reviewText}>
            KaiB was amazing with our cats!! 🐱🐱 This was our first time using a pet-sitting service, so we were naturally quite anxious. We took a chance on Kai and completely lucked out! We booked Kai to come twic...
          </p>
          <a href="#" className={styles.readMore}>Read More</a>
        </div>
      </div>
    </section>
  );
}

export default CommunitySection;