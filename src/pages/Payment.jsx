import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, MapPin, CheckCircle, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import styles from './Payment.module.css';

export default function Payment() {
  const { cart, cartTotal, placeOrder, user } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: user?.name || '', line1: '', city: '', state: '', pin: '', phone: '' });
  const [payment, setPayment] = useState({ method: 'card', cardNo: '', expiry: '', cvv: '', upi: '' });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 999 ? 0 : 99;
  const grand = cartTotal + tax + shipping;

  const setAddr = (f) => (e) => { setAddress(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: '' })); };
  const setPay = (f) => (e) => { setPayment(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: '' })); };

  const validateAddress = () => {
    const e = {};
    if (!address.name.trim()) e.name = 'Required';
    if (!address.line1.trim()) e.line1 = 'Required';
    if (!address.city.trim()) e.city = 'Required';
    if (!address.state.trim()) e.state = 'Required';
    if (!/^\d{6}$/.test(address.pin)) e.pin = '6-digit PIN required';
    if (!/^\d{10}$/.test(address.phone)) e.phone = '10-digit phone required';
    return e;
  };

  const validatePayment = () => {
    const e = {};
    if (payment.method === 'card') {
      if (!/^\d{16}$/.test(payment.cardNo.replace(/\s/g, ''))) e.cardNo = 'Valid 16-digit card number required';
      if (!/^\d{2}\/\d{2}$/.test(payment.expiry)) e.expiry = 'MM/YY format required';
      if (!/^\d{3}$/.test(payment.cvv)) e.cvv = '3-digit CVV required';
    }
    if (payment.method === 'upi') {
      if (!payment.upi.includes('@')) e.upi = 'Valid UPI ID required';
    }
    return e;
  };

  const handleAddressNext = (e) => {
    e.preventDefault();
    const errs = validateAddress();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep(2);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const errs = validatePayment();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setProcessing(true);
    setTimeout(() => {
      const order = placeOrder({ address, paymentMethod: payment.method, subtotal: cartTotal, tax, shipping, grand });
      navigate('/invoice', { state: { order } });
    }, 2000);
  };

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Checkout</h1>
        <div className={styles.steps}>
          <div className={`${styles.step} ${step >= 1 ? styles.stepActive : ''}`}>
            <span>1</span> Delivery
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.step} ${step >= 2 ? styles.stepActive : ''}`}>
            <span>2</span> Payment
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.formSection}>
          {step === 1 && (
            <form onSubmit={handleAddressNext} className={styles.form}>
              <div className={styles.formHeader}>
                <MapPin size={20} className={styles.formIcon} />
                <h2>Delivery Address</h2>
              </div>
              <div className={styles.grid2}>
                <Field label="Full Name" value={address.name} onChange={setAddr('name')} error={errors.name} placeholder="John Doe" />
                <Field label="Phone" value={address.phone} onChange={setAddr('phone')} error={errors.phone} placeholder="9876543210" />
              </div>
              <Field label="Address Line" value={address.line1} onChange={setAddr('line1')} error={errors.line1} placeholder="House No, Street, Area" />
              <div className={styles.grid3}>
                <Field label="City" value={address.city} onChange={setAddr('city')} error={errors.city} placeholder="Mumbai" />
                <Field label="State" value={address.state} onChange={setAddr('state')} error={errors.state} placeholder="Maharashtra" />
                <Field label="PIN Code" value={address.pin} onChange={setAddr('pin')} error={errors.pin} placeholder="400001" />
              </div>
              <button type="submit" className={styles.nextBtn}>Continue to Payment →</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handlePlaceOrder} className={styles.form}>
              <div className={styles.formHeader}>
                <CreditCard size={20} className={styles.formIcon} />
                <h2>Payment Details</h2>
              </div>

              <div className={styles.methodTabs}>
                {['card', 'upi', 'cod'].map(m => (
                  <button key={m} type="button"
                    className={`${styles.methodTab} ${payment.method === m ? styles.methodActive : ''}`}
                    onClick={() => setPayment(p => ({ ...p, method: m }))}>
                    {m === 'card' ? '💳 Card' : m === 'upi' ? '📱 UPI' : '💵 Cash on Delivery'}
                  </button>
                ))}
              </div>

              {payment.method === 'card' && (
                <>
                  <div className={styles.field}>
                    <label>Card Number</label>
                    <input value={formatCard(payment.cardNo)} onChange={e => setPayment(p => ({ ...p, cardNo: e.target.value.replace(/\s/g, '') }))} placeholder="1234 5678 9012 3456" className={errors.cardNo ? styles.inputError : ''} />
                    {errors.cardNo && <span className={styles.error}>{errors.cardNo}</span>}
                  </div>
                  <div className={styles.grid2}>
                    <div className={styles.field}>
                      <label>Expiry (MM/YY)</label>
                      <input value={payment.expiry} onChange={setPay('expiry')} placeholder="12/27" maxLength={5} className={errors.expiry ? styles.inputError : ''} />
                      {errors.expiry && <span className={styles.error}>{errors.expiry}</span>}
                    </div>
                    <div className={styles.field}>
                      <label>CVV</label>
                      <input type="password" value={payment.cvv} onChange={setPay('cvv')} placeholder="•••" maxLength={3} className={errors.cvv ? styles.inputError : ''} />
                      {errors.cvv && <span className={styles.error}>{errors.cvv}</span>}
                    </div>
                  </div>
                </>
              )}

              {payment.method === 'upi' && (
                <div className={styles.field}>
                  <label>UPI ID</label>
                  <input value={payment.upi} onChange={setPay('upi')} placeholder="yourname@upi" className={errors.upi ? styles.inputError : ''} />
                  {errors.upi && <span className={styles.error}>{errors.upi}</span>}
                </div>
              )}

              {payment.method === 'cod' && (
                <div className={styles.codNote}>
                  <CheckCircle size={18} /> Pay ₹{grand.toLocaleString('en-IN')} when your order arrives.
                </div>
              )}

              <div className={styles.secureNote}><Lock size={13} /> Secured with 256-bit SSL encryption</div>

              <div className={styles.btnRow}>
                <button type="button" className={styles.backBtn} onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className={styles.payBtn} disabled={processing}>
                  {processing ? 'Processing…' : `Pay ₹${grand.toLocaleString('en-IN')}`}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className={styles.orderSummary}>
          <h3>Order Summary</h3>
          <div className={styles.orderItems}>
            {cart.map(i => (
              <div key={i.id} className={styles.orderItem}>
                <img src={i.img} alt={i.name} onError={e => e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=80'} />
                <div>
                  <p>{i.name}</p>
                  <span>Qty: {i.qty}</span>
                </div>
                <span>₹{(i.price * i.qty).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className={styles.orderTotals}>
            <div className={styles.totalRow}><span>Subtotal</span><span>₹{cartTotal.toLocaleString('en-IN')}</span></div>
            <div className={styles.totalRow}><span>GST (18%)</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
            <div className={styles.totalRow}><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
            <div className={`${styles.totalRow} ${styles.grandRow}`}><span>Grand Total</span><span>₹{grand.toLocaleString('en-IN')}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div className={styles.field}>
      <label>{label}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} className={error ? styles.inputError : ''} />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
