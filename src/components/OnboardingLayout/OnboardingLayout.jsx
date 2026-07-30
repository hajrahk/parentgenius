
import styles from './OnboardingLayout.module.css';

function OnboardingLayout({ currentStep, totalSteps, children }) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <span>🎓</span>
          <span>ParentGenius</span>
        </div>

        <div className={styles.progressBar}>
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className={`${styles.segment} ${index < currentStep ? styles.filled : ''}`}
            ></div>
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}

export default OnboardingLayout;