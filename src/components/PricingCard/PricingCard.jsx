import styles from './PricingCard.module.css';

function PricingCard({ label, price, period, features, buttonText, highlighted, badge }) {
  return (
    <div className={`${styles.card} ${highlighted ? styles.highlighted : ''}`}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <p className={styles.label}>{label}</p>
      <p className={styles.price}>
        {price} <span className={styles.period}>/ {period}</span>
      </p>

      <ul className={styles.features}>
        {features.map((feature, index) => (
          <li key={index}>✅ {feature}</li>
        ))}
      </ul>

      <button className={styles.button}>{buttonText}</button>
    </div>
  );
}

export default PricingCard;