// lib/products.js
// Central product data store — used by all pages + admin

export const DEFAULT_PRODUCTS = [
  {
    id: '1',
    name: 'Indigo Kantha Dress',
    slug: 'indigo-kantha-dress',
    price: 4500,
    category: 'Dresses',
    collection: 'Roots Collection',
    shortDesc: 'Hand-stitched kantha work on organic indigo cotton.',
    description: `A meditative creation born from the hands of artisans in rural Bengal. Each stitch of the kantha embroidery tells a story — of patience, of heritage, and of a slower, more intentional way of making.\n\nThe indigo dye is extracted using natural fermentation methods passed down through generations. The fabric breathes with you through India's warm seasons.`,
    fabric: '100% Handspun Organic Cotton, Natural Indigo Dye',
    sustainability: 'Zero chemical dyes. Woven on handlooms powered by solar energy at our partner workshop in Bolpur.',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=800&q=80',
    ],
  },
  {
    id: '2',
    name: 'Cream Chanderi Kurta Set',
    slug: 'cream-chanderi-kurta',
    price: 6800,
    category: 'Sets',
    collection: 'Roots Collection',
    shortDesc: 'Gossamer Chanderi silk with hand-block printed borders.',
    description: `Chanderi has been woven in the historic town of the same name for over 2,500 years. This kurta set honours that legacy — featuring a weightless Chanderi silk kurta with hand-block printed borders in turmeric and pomegranate dyes.\n\nPaired with wide palazzo pants in matching fabric. The set falls with effortless grace, transitioning from festive gathering to quiet afternoon ritual.`,
    fabric: 'Pure Chanderi Silk, Natural Block-Print Dyes',
    sustainability: 'Woven by master weavers in Chanderi, Madhya Pradesh. Every purchase directly supports the weaver collective.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    ],
  },
  {
    id: '3',
    name: 'Rust Ajrakh Wrap Dress',
    slug: 'rust-ajrakh-wrap',
    price: 5200,
    category: 'Dresses',
    collection: 'Earth Archive',
    shortDesc: 'Traditional Ajrakh block-print on breathable khadi.',
    description: `Ajrakh is one of India's oldest textile arts, originating from the Kutch region of Gujarat. This wrap dress features geometric Ajrakh motifs in earthy rust and indigo — each block carefully carved in teak wood and hand-printed by master craftsmen.\n\nThe khadi base lends structure without stiffness, making it as comfortable for long afternoons as for evening gatherings.`,
    fabric: 'Handspun Khadi Cotton, Natural Ajrakh Block Print',
    sustainability: 'Printed using natural dyes derived from pomegranate rind, madder root, and indigo. No synthetic chemicals.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    ],
  },
  {
    id: '4',
    name: 'Ivory Mul-Mul Maxi',
    slug: 'ivory-mul-mul-maxi',
    price: 3800,
    category: 'Dresses',
    collection: 'Roots Collection',
    shortDesc: 'Featherlight mul-mul cotton with hand-smocked bodice.',
    description: `Mul-mul — the finest handwoven cotton ever created on the Indian subcontinent — forms the foundation of this ethereal maxi dress. The bodice is hand-smocked by skilled artisans, creating a living texture that catches light softly.\n\nWear it to coastal mornings, temple festivals, or summer garden dinners. It belongs everywhere and nowhere in particular.`,
    fabric: '100% Handwoven Mul-Mul Cotton',
    sustainability: 'Sourced from our weaver partners in Dhaka. Shipped in compostable packaging.',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    ],
  },
  {
    id: '5',
    name: 'Terracotta Bandhani Set',
    slug: 'terracotta-bandhani-set',
    price: 7500,
    category: 'Sets',
    collection: 'Earth Archive',
    shortDesc: 'Hand-tied Bandhani on Gajji silk — a Gujarati heirloom.',
    description: `Bandhani — the ancient art of resist-dyeing through intricate hand-tying — transforms this Gajji silk into a living mandala of terracotta and cream. Thousands of tiny knots, tied one by one, create patterns that have adorned Indian royalty for centuries.\n\nThis set — a flowy top and dhoti pants — brings that grandeur into modern, everyday wear.`,
    fabric: 'Pure Gajji Silk, Vegetable Dyes',
    sustainability: 'Crafted in a family-run workshop in Jamnagar that has practiced Bandhani for four generations.',
    image: 'https://images.unsplash.com/photo-1566479179817-c0c5e27ab357?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566479179817-c0c5e27ab357?w=800&q=80',
    ],
  },
  {
    id: '6',
    name: 'Sand Linen Anarkali',
    slug: 'sand-linen-anarkali',
    price: 5900,
    category: 'Dresses',
    collection: 'Roots Collection',
    shortDesc: 'Structured linen Anarkali with hand-embroidered hem.',
    description: `The Anarkali silhouette — named after the legendary court dancer of the Mughal era — is reinterpreted here in breathable Belgian linen. The hem carries subtle hand-embroidery in gold-tone thread, referencing the architectural motifs of Fatehpur Sikri.\n\nA dress that moves with intention. Made to last decades, not seasons.`,
    fabric: 'Belgian Linen, Gold-tone Hand Embroidery',
    sustainability: 'Cut-and-sew in our Jaipur atelier. Zero fabric waste through zero-waste pattern cutting.',
    image: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=800&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    ],
  },
];

export function getProducts() {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  try {
    const stored = localStorage.getItem('jalkai_products');
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return DEFAULT_PRODUCTS;
}

export function saveProducts(products) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('jalkai_products', JSON.stringify(products));
}

export function getProductBySlug(slug) {
  return getProducts().find(p => p.slug === slug);
}

export function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export const INSTAGRAM_URL = 'https://www.instagram.com/jalkai.in/';
export const INSTAGRAM_DM = 'https://ig.me/m/jalkai.in';
