import styles from './Hero.module.css';
import familyImage from '../../assets/images/family.png';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroHeading}>
          Even a 10-minute play break can brighten your child's day.
        </h1>
        <p className={styles.heroText}>
          ParentGenius is an interesting platform that will teach you in more an interactive way
        </p>
        <div className={styles.heroActions}>
          <button className={styles.joinBtn}>Join for free</button>
          <div className={styles.watchWrapper}>
            <span className={styles.playBtn}>▶</span>
            <span>Watch how it works</span>
          </div>
        </div>
      </div>

      <div className={styles.heroImage}>
        <img src={familyImage} alt="Family" />
      </div>
    </section>
  );
}

export default Hero;