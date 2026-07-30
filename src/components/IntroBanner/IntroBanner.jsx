import styles from './IntroBanner.module.css';

function IntroBanner() {
  return (
    <section className={styles.introBanner}>
      <h2 className={styles.heading}>
        All-in-One <span className={styles.highlight}>Training Center</span>
      </h2>
      <p className={styles.text}>
        ParentGenius is a powerful online platform that brings together all the essential tools to run a successful training center for children and parents.
      </p>
    </section>
  );
}

export default IntroBanner;