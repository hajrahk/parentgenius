import styles from './TestimonialSection.module.css';
import smilingWomanImage from '../../assets/images/smilingwomen.jpg';

function TestimonialSection() {
  return (
    <section className={styles.section}>
      <div className={styles.textWrapper}>
        <p className={styles.label}>— TESTIMONIAL</p>
        <h2 className={styles.heading}>What They Say?</h2>
        <p className={styles.description}>
          TOTC has got more than 100k positive ratings from our users around the world.
        </p>
        <p className={styles.description}>
          Some of the students and teachers were greatly helped by the Skilline.
        </p>
        <p className={styles.description}>
          Are you too? Please give your assessment
        </p>
        <button className={styles.button}>
          Write your assessment <span>→</span>
        </button>
      </div>

      <div className={styles.imageWrapper}>
       <img src={smilingWomanImage} alt="Happy customer" />

        <div className={styles.quoteCard}>
          <p className={styles.quoteText}>
            "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking."
          </p>
          <div className={styles.quoteFooter}>
            <div>
              <p className={styles.reviewerName}>Gloria Rose</p>
              <p className={styles.reviewSource}>12 reviews at Yelp</p>
            </div>
            <span className={styles.stars}>★★★★★</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;