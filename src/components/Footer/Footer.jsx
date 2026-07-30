import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topRow}>
        <div className={styles.logoBlock}>
          <div className={styles.logo}>
            <span>🎓</span>
            <span>ParentGenius</span>
          </div>
          <p className={styles.tagline}>Virtual Class for Zoom</p>
        </div>

        <div className={styles.newsletter}>
          <p className={styles.newsletterLabel}>Subscribe to get our Newsletter</p>
          <div className={styles.subscribeForm}>
            <input
              type="email"
              placeholder="Your Email"
              className={styles.emailInput}
            />
            <button className={styles.subscribeBtn}>Subscribe</button>
          </div>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.links}>
          <a href="#">Careers</a>
          <span>|</span>
          <a href="#">Privacy Policy</a>
          <span>|</span>
          <a href="#">Terms &amp; Conditions</a>
        </div>
        <p className={styles.copyright}>© 2025 ParentGenius</p>
      </div>
    </footer>
  );
}

export default Footer;