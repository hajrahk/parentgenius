import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from './Therapy.module.css';
import familyImage from '../../assets/images/family.png';
import coupleImage from '../../assets/images/couple.png';
import guidedSessionImage from '../../assets/images/guidedsession.jpg';
import smilingWomanImage from '../../assets/images/smilingwomen.jpg';

const therapyTypes = [
  { id: 'individual', label: 'Individual', image: smilingWomanImage },
  { id: 'couples', label: 'Couples', image: coupleImage },
  { id: 'family', label: 'Family', image: guidedSessionImage },
];

function Therapy() {
  const [selectedType, setSelectedType] = useState('individual');
  const [confirmed, setConfirmed] = useState(false);

  const handleConsultation = () => {
    setConfirmed(true);
  };

  return (
    <div>
      <Navbar />

      <div className={styles.hero}>
        <h1 className={styles.heading}>Professional Support</h1>
        <p className={styles.text}>
          Some challenges need more than tips. Whether you need marriage or family support, ParentGenius connects you with licensed therapists online—affordable, private, and convenient. Get the support you need from a qualified expert for more personalized solutions.
        </p>
      </div>

      <div className={styles.wrapper}>
        <h2 className={styles.sectionHeading}>Select Therapy Type</h2>

        <div className={styles.typeGrid}>
          {therapyTypes.map((type) => (
            <button
              key={type.id}
              className={`${styles.typeCard} ${selectedType === type.id ? styles.selected : ''}`}
              onClick={() => { setSelectedType(type.id); setConfirmed(false); }}
            >
              <img src={type.image} alt={type.label} />
              <span className={styles.typeLabel}>{type.label}</span>
            </button>
          ))}
        </div>

        <div className={styles.ctaWrapper}>
          <button className={styles.consultBtn} onClick={handleConsultation}>
            Free Consultation
          </button>
          {confirmed && (
            <p className={styles.confirmText}>
              Great! Your {therapyTypes.find((t) => t.id === selectedType).label.toLowerCase()} consultation request has been noted. We'll be in touch soon.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Therapy;