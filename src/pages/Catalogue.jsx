import { useState } from 'react';
import { ShoppingBag, Star, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { products, categories } from '../data/products';
import styles from './Catalogue.module.css';

export default function Catalogue() {
  const { addToCart, user } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [added, setAdded] = useState({});

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(p => ({ ...p, [product.id]: true }));
    setTimeout(() => setAdded(p => ({ ...p, [product.id]: false })), 1500);
  };

  let filtered = products.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Our Collection</h1>
          <p>{filtered.length} premium products</p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.filters}>
            <div className={styles.cats}>
              {categories.map(c => (
                <button key={c} className={`${styles.catBtn} ${category === c ? styles.catActive : ''}`} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>

            <div className={styles.sortWrap}>
              <SlidersHorizontal size={15} />
              <select value={sort} onChange={e => setSort(e.target.value)} className={styles.sortSelect}>
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <p>No products found. Try a different search.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map(p => (
              <div key={p.id} className={styles.card}>
                <div className={styles.imgWrap}>
                  <img src={p.img} alt={p.name} onError={e => e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&q=80'} />
                  <span className={styles.catTag}>{p.category}</span>
                </div>
                <div className={styles.info}>
                  <h3>{p.name}</h3>
                  <p className={styles.desc}>{p.desc}</p>
                  <div className={styles.rating}>
                    <Star size={13} fill="#c9a84c" color="#c9a84c" />
                    <span>{p.rating}</span>
                    <span className={styles.reviews}>({p.reviews})</span>
                  </div>
                  <div className={styles.bottom}>
                    <span className={styles.price}>₹{p.price.toLocaleString('en-IN')}</span>
                    <button
                      className={`${styles.addBtn} ${added[p.id] ? styles.addedBtn : ''}`}
                      onClick={() => handleAdd(p)}
                      disabled={!user}
                      title={!user ? 'Login to add to cart' : ''}
                    >
                      <ShoppingBag size={15} />
                      {added[p.id] ? 'Added!' : 'Add to Cart'}
                    </button>
                  </div>
                  {!user && <p className={styles.loginHint}>Login to add items to cart</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
