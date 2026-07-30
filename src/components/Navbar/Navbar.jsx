import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        <span>🎓</span>
        <span>ParentGenius</span>
      </div>

      <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
       <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/courses" onClick={() => setMenuOpen(false)}>Courses</Link></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Resources</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Therapy</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Community</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Challenges</a></li>
       
        {/* Mobile-only: show auth actions inside the menu too */}
        <li className={styles.mobileOnly}>
          <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
        </li>
        <li className={styles.mobileOnly}>
          <Link to="/login" onClick={() => setMenuOpen(false)}>Sign Up</Link>
        </li>
      </ul>

      <div className={styles.navActions}>
        <span className={styles.iconCircle}>🎓</span>
        <Link to="/login" className={styles.loginBtn}>Login</Link>
        <Link to="/login" className={styles.signupBtn}>Sign Up</Link>
      </div>

      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Navbar;