import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('parentgenius_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('parentgenius_user');
    setUser(null);
    setProfileMenuOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        <span>🎓</span>
        <span>ParentGenius</span>
      </div>

      <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/courses" onClick={() => setMenuOpen(false)}>Courses</Link></li>
        <li><Link to="/resources" onClick={() => setMenuOpen(false)}>Resources</Link></li>
        <li><Link to="/therapy" onClick={() => setMenuOpen(false)}>Therapy</Link></li>
        <li><Link to="/community" onClick={() => setMenuOpen(false)}>Community</Link></li>
        <li><Link to="/challenges" onClick={() => setMenuOpen(false)}>Challenges</Link></li>

        {!user && (
          <>
            <li className={styles.mobileOnly}>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            </li>
            <li className={styles.mobileOnly}>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </li>
          </>
        )}
        {user && (
          <li className={styles.mobileOnly}>
            <a href="#" onClick={handleLogout}>Logout</a>
          </li>
        )}
      </ul>

      <div className={styles.navActions}>
        <span className={styles.iconCircle}>🎓</span>

        {!user && (
          <>
            <Link to="/login" className={styles.loginBtn}>Login</Link>
            <Link to="/login" className={styles.signupBtn}>Sign Up</Link>
          </>
        )}

        {user && (
          <div className={styles.profileWrapper} onClick={() => setProfileMenuOpen(!profileMenuOpen)}>
            <span className={styles.profileAvatar}>👤</span>
            <span className={styles.profileName}>{user.username || user.email}</span>
            <span className={styles.dropdownArrow}>▾</span>

            {profileMenuOpen && (
              <div className={styles.profileDropdown}>
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </div>

      <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}

export default Navbar;