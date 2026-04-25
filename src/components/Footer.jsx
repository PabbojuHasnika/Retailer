import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <h3>✦ LuxeStore</h3>
          <p>Curated luxury for the discerning shopper. Quality, elegance, and trust — delivered to your door.</p>
        </div>
        <div className={styles.col}>
          <h4>Navigate</h4>
          <Link to="/">Home</Link>
          <Link to="/catalogue">Catalogue</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className={styles.col}>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/invoice">My Orders</Link>
        </div>
        <div className={styles.col}>
          <h4>Contact</h4>
          <span>hello@luxestore.com</span>
          <span>+91 98765 43210</span>
          <span>Mumbai, India</span>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} LuxeStore. All rights reserved.</p>
      </div>
    </footer>
  );
}
