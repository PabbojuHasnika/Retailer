import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import styles from './Auth.module.css';

export default function Register() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(form.phone)) e.phone = '10-digit phone required';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSuccess(true);
    setTimeout(() => {
      login({ name: form.name, email: form.email });
      navigate('/catalogue');
    }, 1200);
  };

  const set = (field) => (e) => { setForm(p => ({ ...p, [field]: e.target.value })); setErrors(p => ({ ...p, [field]: '' })); };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h1>Create Account</h1>
          <p>Join LuxeStore and start shopping</p>
        </div>

        {success && <div className={styles.successMsg}>Account created! Redirecting…</div>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label>Full Name</label>
            <div className={styles.inputWrap}>
              <User size={16} className={styles.inputIcon} />
              <input type="text" placeholder="John Doe" value={form.name} onChange={set('name')} className={errors.name ? styles.inputError : ''} />
            </div>
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>

          <div className={styles.field}>
            <label>Email Address</label>
            <div className={styles.inputWrap}>
              <Mail size={16} className={styles.inputIcon} />
              <input type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className={errors.email ? styles.inputError : ''} />
            </div>
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label>Phone Number</label>
            <div className={styles.inputWrap}>
              <Phone size={16} className={styles.inputIcon} />
              <input type="tel" placeholder="9876543210" value={form.phone} onChange={set('phone')} className={errors.phone ? styles.inputError : ''} />
            </div>
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input type={showPwd ? 'text' : 'password'} placeholder="Min 6 chars" value={form.password} onChange={set('password')} className={errors.password ? styles.inputError : ''} />
                <button type="button" className={styles.eyeBtn} onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <span className={styles.error}>{errors.password}</span>}
            </div>

            <div className={styles.field}>
              <label>Confirm Password</label>
              <div className={styles.inputWrap}>
                <Lock size={16} className={styles.inputIcon} />
                <input type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} className={errors.confirm ? styles.inputError : ''} />
              </div>
              {errors.confirm && <span className={styles.error}>{errors.confirm}</span>}
            </div>
          </div>

          <button type="submit" className={styles.submitBtn}>Create Account</button>
        </form>

        <p className={styles.switchText}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
