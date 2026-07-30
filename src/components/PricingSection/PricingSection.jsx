import PricingCard from '../PricingCard/PricingCard';
import styles from './PricingSection.module.css';

const plans = [
  {
    label: 'Free',
    price: 'Free',
    period: 'forever',
    features: ['Components-driven system', 'Sales-boosting landing pages', 'Awesome Feather icons pack'],
    buttonText: 'Try for free',
    highlighted: false,
  },
  {
    label: 'Individual',
    price: '$24',
    period: 'month',
    features: [
      'Components-driven system',
      'Sales-boosting landing pages',
      'Awesome Feather icons pack',
      'Themed into 3 different styles',
      'Will help to learn Figma',
    ],
    buttonText: 'Regular license',
    highlighted: true,
    badge: 'BEST!',
  },
  {
    label: 'Corporate',
    price: '$12',
    period: 'editor',
    features: ['Components-driven system', 'Sales-boosting landing pages', 'Awesome Feather icons pack', 'Themed into 3 different styles'],
    buttonText: 'Extended license',
    highlighted: false,
  },
];

function PricingSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>
        Pricing <span className={styles.highlight}>And Subscription</span>
      </h2>

      <div className={styles.grid}>
        {plans.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </section>
  );
}

export default PricingSection;