export const products = [
  { id: 1, name: 'Silk Evening Gown', price: 8999, category: 'Fashion', rating: 4.8, reviews: 124, img: 'https://images.unsplash.com/photo-1566479179817-c0b5b4b4b4b4?w=500&q=80', desc: 'Luxurious silk evening gown with intricate embroidery.' },
  { id: 2, name: 'Gold Chronograph Watch', price: 24999, category: 'Watches', rating: 4.9, reviews: 89, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', desc: 'Swiss-movement chronograph with sapphire crystal glass.' },
  { id: 3, name: 'Italian Leather Handbag', price: 12499, category: 'Accessories', rating: 4.7, reviews: 203, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80', desc: 'Hand-stitched full-grain Italian leather handbag.' },
  { id: 4, name: 'Cashmere Overcoat', price: 18999, category: 'Fashion', rating: 4.6, reviews: 67, img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&q=80', desc: 'Premium cashmere blend overcoat for the modern gentleman.' },
  { id: 5, name: 'Diamond Stud Earrings', price: 34999, category: 'Jewellery', rating: 5.0, reviews: 45, img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80', desc: 'Certified 0.5ct diamond studs in 18k white gold.' },
  { id: 6, name: 'Silk Pocket Square Set', price: 2499, category: 'Accessories', rating: 4.5, reviews: 312, img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=500&q=80', desc: 'Set of 5 hand-rolled silk pocket squares.' },
  { id: 7, name: 'Leather Oxford Shoes', price: 9499, category: 'Footwear', rating: 4.8, reviews: 156, img: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80', desc: 'Goodyear-welted full-brogue Oxford in tan calf leather.' },
  { id: 8, name: 'Perfume Collection Box', price: 6999, category: 'Beauty', rating: 4.7, reviews: 278, img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=500&q=80', desc: 'Curated set of 5 niche fragrances, 10ml each.' },
  { id: 9, name: 'Merino Wool Blazer', price: 14999, category: 'Fashion', rating: 4.6, reviews: 91, img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80', desc: 'Super 120s merino wool blazer, fully canvassed.' },
  { id: 10, name: 'Rose Gold Bracelet', price: 7499, category: 'Jewellery', rating: 4.9, reviews: 134, img: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=500&q=80', desc: '18k rose gold chain bracelet with diamond clasp.' },
  { id: 11, name: 'Sunglasses – Aviator', price: 4999, category: 'Accessories', rating: 4.5, reviews: 445, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80', desc: 'Polarised titanium frame aviator sunglasses.' },
  { id: 12, name: 'Velvet Loafers', price: 7999, category: 'Footwear', rating: 4.7, reviews: 88, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', desc: 'Midnight blue velvet loafers with gold bit detail.' },
];

export const categories = ['All', ...new Set(products.map(p => p.category))];
