import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout, cartCount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); };
  const isActive = (path) => location.pathname === path;

  const links = [
    { to: '/', label: 'Home' },
    { to: '/catalogue', label: 'Catalogue' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>✦</span> LuxeStore
        </Link>

        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={`${styles.link} ${isActive(l.to) ? styles.active : ''}`} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            </li>
          ))}
          {user ? (
            <>
              <li>
                <span className={styles.userGreet}><User size={14} /> {user.name}</span>
              </li>
              <li>
                <button className={styles.logoutBtn} onClick={handleLogout}>
                  <LogOut size={14} /> Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className={styles.link} onClick={() => setOpen(false)}>Login</Link></li>
              <li><Link to="/register" className={`${styles.link} ${styles.registerBtn}`} onClick={() => setOpen(false)}>Register</Link></li>
            </>
          )}
        </ul>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cartBtn}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          <button className={styles.menuBtn} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
