import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.css';
import Footer from '../../components/Footer/Footer';
import authImage from '../../assets/images/auth-family.jpg';

function Login() {
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    rememberMe: false,
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setError('');
  };

  const isValidEmail = (email) => {
    return /^[^\s@.]+(\.[^\s@.]+)*@[^\s@.]+(\.[^\s@.]+)+$/.test(email);
  };

  const handleSubmit = () => {
    if (mode === 'register') {
      if (!formData.email || !formData.username || !formData.password) {
        setError('Please fill in all fields.');
        return;
      }
      if (!isValidEmail(formData.email)) {
        setError('Please enter a valid email address.');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }

      // Mock "create account" — store user locally
      localStorage.setItem('parentgenius_user', JSON.stringify({
        email: formData.email,
        username: formData.username,
      }));
      navigate('/onboarding');
    } else {
      if (!formData.username || !formData.password) {
        setError('Please enter your username and password.');
        return;
      }

      // Mock "login" — in a real app this would call a backend
      localStorage.setItem('parentgenius_user', JSON.stringify({
        username: formData.username,
      }));
      navigate('/');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.authBox}>
        <div className={styles.imageSide}>
          <img src={authImage} alt="Family playing" />
          <div className={styles.imageCaption}>
            <h3>Lorem Ipsum is simply</h3>
            <p>Lorem Ipsum is simply</p>
          </div>
        </div>

        <div className={styles.formSide}>
          <div className={styles.logo}>
            <span>🎓</span>
            <span>ParentGenius</span>
          </div>
          <p className={styles.welcome}>Welcome to ParentGenius</p>

          <div className={styles.toggle}>
            <button
              className={mode === 'login' ? styles.activeTab : styles.tab}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Login
            </button>
            <button
              className={mode === 'register' ? styles.activeTab : styles.tab}
              onClick={() => { setMode('register'); setError(''); }}
            >
              Register
            </button>
          </div>

          <p className={styles.description}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>

          {mode === 'register' && (
            <div className={styles.field}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your Email Address"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
          )}

          <div className={styles.field}>
            <label>User name</label>
            <input
              type="text"
              placeholder="Enter your User name"
              value={formData.username}
              onChange={(e) => handleChange('username', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your Password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
            />
          </div>

          {mode === 'login' && (
            <div className={styles.rowBetween}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => handleChange('rememberMe', e.target.checked)}
                />
                Remember me
              </label>
              <a href="#" className={styles.forgotLink}>Forgot Password?</a>
            </div>
          )}

          {error && <p className={styles.error}>{error}</p>}

          <button className={styles.submitBtn} onClick={handleSubmit}>
            {mode === 'login' ? 'Login' : 'Register'}
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Login;