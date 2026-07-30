import { Link } from 'react-router-dom';
import styles from './FeatureCard.module.css';

function FeatureCard({ icon, iconColor, title, titleColor, description, linkTo }) {
  return (
    <Link to={linkTo || '#'} className={styles.card}>
      <div className={styles.iconCircle} style={{ backgroundColor: iconColor }}>
        {icon}
      </div>
      <h3 className={styles.title} style={{ color: titleColor }}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </Link>
  );
}

export default FeatureCard;