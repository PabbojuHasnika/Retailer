import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import styles from './Contact.module.css';

const info = [
  { icon: <Mail size={22} />, title: 'Email Us', detail: 'hello@luxestore.com', sub: 'We reply within 24 hours' },
  { icon: <Phone size={22} />, title: 'Call Us', detail: '+91 98765 43210', sub: 'Mon–Sat, 10am–7pm IST' },
  { icon: <MapPin size={22} />, title: 'Visit Us', detail: 'Bandra West, Mumbai', sub: 'Maharashtra, India 400050' },
  { icon: <Clock size={22} />, title: 'Store Hours', detail: 'Mon–Sat: 10am–8pm', sub: 'Sunday: 11am–6pm' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (f) => (e) => { setForm(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (form.message.trim().length < 10) e.message = 'Message too short';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you. Our team is always here to help.</p>
      </div>

      <div className={styles.container}>
        <div className={styles.infoGrid}>
          {info.map((item, i) => (
            <div key={i} className={styles.infoCard}>
              <span className={styles.infoIcon}>{item.icon}</span>
              <div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
                <span>{item.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.formCard}>
          <h2>Send a Message</h2>

          {sent ? (
            <div className={styles.successState}>
              <CheckCircle size={48} />
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button className={styles.resetBtn} onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Your Name</label>
                  <input type="text" value={form.name} onChange={set('name')} placeholder="John Doe" className={errors.name ? styles.inputError : ''} />
                  {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>
                <div className={styles.field}>
                  <label>Email Address</label>
                  <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={errors.email ? styles.inputError : ''} />
                  {errors.email && <span className={styles.error}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.field}>
                <label>Subject</label>
                <input type="text" value={form.subject} onChange={set('subject')} placeholder="How can we help?" className={errors.subject ? styles.inputError : ''} />
                {errors.subject && <span className={styles.error}>{errors.subject}</span>}
              </div>

              <div className={styles.field}>
                <label>Message</label>
                <textarea value={form.message} onChange={set('message')} placeholder="Tell us more…" rows={5} className={errors.message ? styles.inputError : ''} />
                {errors.message && <span className={styles.error}>{errors.message}</span>}
              </div>

              <button type="submit" className={styles.submitBtn}>
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
