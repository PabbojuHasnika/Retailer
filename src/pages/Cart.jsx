import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, cartTotal } = useApp();
  const navigate = useNavigate();

  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 999 ? 0 : 99;
  const grand = cartTotal + tax + shipping;

  if (cart.length === 0) return (
    <div className={styles.empty}>
      <ShoppingBag size={64} strokeWidth={1} />
      <h2>Your cart is empty</h2>
      <p>Looks like you haven't added anything yet.</p>
      <Link to="/catalogue" className={styles.shopBtn}>Browse Catalogue</Link>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Shopping Cart</h1>
        <p>{cart.length} item{cart.length > 1 ? 's' : ''}</p>
      </div>

      <div className={styles.container}>
        <div className={styles.items}>
          {cart.map(item => (
            <div key={item.id} className={styles.item}>
              <img src={item.img} alt={item.name} onError={e => e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&q=80'} />
              <div className={styles.itemInfo}>
                <span className={styles.itemCat}>{item.category}</span>
                <h3>{item.name}</h3>
                <span className={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</span>
              </div>
              <div className={styles.qtyControl}>
                <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={14} /></button>
              </div>
              <div className={styles.itemTotal}>
                ₹{(item.price * item.qty).toLocaleString('en-IN')}
              </div>
              <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <div className={styles.summary}>
          <h2>Order Summary</h2>
          <div className={styles.summaryRows}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>GST (18%)</span>
              <span>₹{tax.toLocaleString('en-IN')}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className={styles.free}>FREE</span> : `₹${shipping}`}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.grandTotal}`}>
              <span>Total</span>
              <span>₹{grand.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <button className={styles.checkoutBtn} onClick={() => navigate('/payment')}>
            Proceed to Checkout <ArrowRight size={16} />
          </button>
          <Link to="/catalogue" className={styles.continueLink}>← Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
