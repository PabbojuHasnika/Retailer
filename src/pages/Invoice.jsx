import { useLocation, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CheckCircle, Download, ShoppingBag, FileText } from 'lucide-react';
import styles from './Invoice.module.css';

export default function Invoice() {
  const { state } = useLocation();
  const { orders } = useApp();

  const order = state?.order || orders[0];

  const handlePrint = () => window.print();

  if (!order && orders.length === 0) return (
    <div className={styles.empty}>
      <FileText size={64} strokeWidth={1} />
      <h2>No Orders Yet</h2>
      <p>Place an order to see your invoices here.</p>
      <Link to="/catalogue" className={styles.shopBtn}>Start Shopping</Link>
    </div>
  );

  const displayOrder = order || orders[0];

  return (
    <div className={styles.page}>
      {/* Success Banner */}
      {state?.order && (
        <div className={styles.successBanner}>
          <CheckCircle size={22} />
          <span>Order placed successfully! Your invoice is ready.</span>
        </div>
      )}

      {/* All Orders List */}
      {orders.length > 1 && !state?.order && (
        <div className={styles.ordersList}>
          <h2>Your Orders</h2>
          {orders.map(o => (
            <Link key={o.id} to="/invoice" state={{ order: o }} className={styles.orderCard}>
              <span className={styles.orderId}>{o.id}</span>
              <span>{o.date}</span>
              <span>{o.items.length} item{o.items.length > 1 ? 's' : ''}</span>
              <span className={styles.orderAmt}>₹{o.grand?.toLocaleString('en-IN')}</span>
            </Link>
          ))}
        </div>
      )}

      {/* Invoice */}
      <div className={styles.invoiceWrap} id="invoice">
        <div className={styles.invoice}>
          <div className={styles.invoiceHeader}>
            <div className={styles.brandInfo}>
              <h1>✦ LuxeStore</h1>
              <p>hello@luxestore.com · +91 98765 43210</p>
              <p>Mumbai, Maharashtra, India</p>
            </div>
            <div className={styles.invoiceMeta}>
              <h2>INVOICE</h2>
              <table>
                <tbody>
                  <tr><td>Invoice No</td><td><strong>{displayOrder.id}</strong></td></tr>
                  <tr><td>Date</td><td>{displayOrder.date}</td></tr>
                  <tr><td>Payment</td><td className={styles.payBadge}>{displayOrder.paymentMethod?.toUpperCase()}</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.addresses}>
            <div>
              <h4>Bill To</h4>
              <p><strong>{displayOrder.address?.name}</strong></p>
              <p>{displayOrder.address?.line1}</p>
              <p>{displayOrder.address?.city}, {displayOrder.address?.state} – {displayOrder.address?.pin}</p>
              <p>📞 {displayOrder.address?.phone}</p>
            </div>
          </div>

          <table className={styles.itemsTable}>
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Category</th>
                <th>Unit Price</th>
                <th>Qty</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {displayOrder.items.map((item, i) => (
                <tr key={item.id}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>₹{item.price.toLocaleString('en-IN')}</td>
                  <td>{item.qty}</td>
                  <td>₹{(item.price * item.qty).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.totalsSection}>
            <div className={styles.totals}>
              <div className={styles.totalRow}><span>Subtotal</span><span>₹{displayOrder.subtotal?.toLocaleString('en-IN')}</span></div>
              <div className={styles.totalRow}><span>GST (18%)</span><span>₹{displayOrder.tax?.toLocaleString('en-IN')}</span></div>
              <div className={styles.totalRow}><span>Shipping</span><span>{displayOrder.shipping === 0 ? 'FREE' : `₹${displayOrder.shipping}`}</span></div>
              <div className={`${styles.totalRow} ${styles.grandRow}`}>
                <span>Grand Total</span>
                <span>₹{displayOrder.grand?.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className={styles.invoiceFooter}>
            <p>Thank you for shopping with LuxeStore. For queries, contact hello@luxestore.com</p>
            <p className={styles.terms}>This is a computer-generated invoice and does not require a signature.</p>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.printBtn} onClick={handlePrint}>
          <Download size={16} /> Download / Print Invoice
        </button>
        <Link to="/catalogue" className={styles.shopAgainBtn}>
          <ShoppingBag size={16} /> Continue Shopping
        </Link>
      </div>
    </div>
  );
}
