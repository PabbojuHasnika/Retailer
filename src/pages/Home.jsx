import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import styles from './Home.module.css';

const features = [
  { icon: <Truck size={28} />, title: 'Free Shipping', desc: 'On all orders above ₹999' },
  { icon: <Shield size={28} />, title: 'Secure Payments', desc: '100% safe & encrypted' },
  { icon: <RefreshCw size={28} />, title: 'Easy Returns', desc: '30-day hassle-free returns' },
  { icon: <Star size={28} />, title: 'Premium Quality', desc: 'Curated luxury products' },
];

const featured = [
  { id: 1, name: 'Silk Evening Gown', price: 8999, category: 'Fashion', img: 'https://images.unsplash.com/photo-1566479179817-c0b5b4b4b4b4?w=400&q=80' },
  { id: 2, name: 'Gold Chronograph', price: 24999, category: 'Watches', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { id: 3, name: 'Leather Handbag', price: 12499, category: 'Accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>New Collection 2026</span>
          <h1>Elevate Your <br /><em>Everyday Luxury</em></h1>
          <p>Discover handpicked premium products crafted for those who appreciate the finer things in life.</p>
          <div className={styles.heroBtns}>
            <Link to="/catalogue" className={styles.btnPrimary}>
              Shop Now <ArrowRight size={16} />
            </Link>
            <Link to="/register" className={styles.btnOutline}>
              Join LuxeStore
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80" alt="Luxury Store" />
            <div className={styles.heroCardBadge}>
              <Star size={14} fill="currentColor" /> 4.9 · 2,400+ Reviews
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        {features.map((f, i) => (
          <div key={i} className={styles.featureCard}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Featured Picks</h2>
          <Link to="/catalogue" className={styles.seeAll}>View All <ArrowRight size={14} /></Link>
        </div>
        <div className={styles.productGrid}>
          {featured.map(p => (
            <div key={p.id} className={styles.productCard}>
              <div className={styles.productImg}>
                <img src={p.img} alt={p.name} onError={e => e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80'} />
                <span className={styles.productCat}>{p.category}</span>
              </div>
              <div className={styles.productInfo}>
                <h3>{p.name}</h3>
                <div className={styles.productBottom}>
                  <span className={styles.price}>₹{p.price.toLocaleString('en-IN')}</span>
                  <Link to="/catalogue" className={styles.shopBtn}>Shop</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>Ready to Experience Luxury?</h2>
          <p>Join thousands of satisfied customers and explore our exclusive collection.</p>
          <Link to="/register" className={styles.btnPrimary}>
            Create Account <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
