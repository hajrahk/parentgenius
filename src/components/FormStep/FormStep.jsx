import { useState } from 'react';
import styles from './FormStep.module.css';

function FormStep({ onNext, onBack }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
  });
  const [showWarning, setShowWarning] = useState(false);
  const [warningText, setWarningText] = useState('');

 const isValidEmail = (email) => {
  return /^[^\s@.]+(\.[^\s@.]+)*@[^\s@.]+(\.[^\s@.]+)+$/.test(email);
};

  const handleChange = (field, value) => {
    if (field === 'phone') {
      // Only allow digits
      value = value.replace(/[^0-9]/g, '');
    }
    setFormData({ ...formData, [field]: value });
    setShowWarning(false);
  };

  const handleNextClick = () => {
    if (!formData.fullName || !formData.email || !formData.phone || !formData.location) {
      setWarningText('Please fill in all fields to continue.');
      setShowWarning(true);
      return;
    }

    if (!isValidEmail(formData.email)) {
      setWarningText('Please enter a valid email address.');
      setShowWarning(true);
      return;
    }

    if (formData.phone.length < 7) {
      setWarningText('Please enter a valid phone number.');
      setShowWarning(true);
      return;
    }

    onNext(formData);
  };

  return (
    <div>
      <h3 className={styles.question}>Profile Setup</h3>

      <div className={styles.avatarWrapper}>
        <span className={styles.avatar}>👤</span>
      </div>

      <div className={styles.field}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="abc@gmail.com"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="0000000"
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Country &amp; Time Zone</label>
        <input
          type="text"
          placeholder="city, state"
          value={formData.location}
          onChange={(e) => handleChange('location', e.target.value)}
        />
      </div>

      {showWarning && <p className={styles.warning}>{warningText}</p>}

      <div className={styles.buttonRow}>
        {onBack && (
          <button className={styles.backBtn} onClick={onBack}>
            Back
          </button>
        )}
        <button className={styles.nextBtn} onClick={handleNextClick}>
          Save &amp; Next
        </button>
      </div>
    </div>
  );
}

export default FormStep;