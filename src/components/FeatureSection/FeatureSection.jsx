import FeatureCard from '../FeatureCard/FeatureCard';
import styles from './FeatureSection.module.css';

function FeatureSection() {
  return (
    <section className={styles.featureSection}>
     <FeatureCard
  icon="📄"
  iconColor="#4caf50"
  title="Parent Training"
  titleColor="#4caf50"
  description="Guiding parents with the skills, tools, and confidence they need to support their child's growth and development."
  linkTo="/parent-training?tab=parent"
/>
<FeatureCard
  icon="📅"
  iconColor="#2f5fdb"
  title="Child Training"
  titleColor="#1a1a2e"
  description="Empowering children with essential skills, confidence, and guidance to learn, grow, and succeed in every stage of life."
  linkTo="/parent-training?tab=child"
/>
<FeatureCard
  icon="👥"
  iconColor="#2f5fdb"
  title="Guided Tutorials"
  titleColor="#1a1a2e"
  description="Easy-to-follow tutorials designed to simplify learning for both parents and children, making every step clear and practical."
  linkTo="/parent-training?tab=tutorials"
/>
    </section>
  );
}

export default FeatureSection;