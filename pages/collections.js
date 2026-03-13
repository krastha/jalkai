// pages/collections.js
import Head from 'next/head';
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { DEFAULT_PRODUCTS } from '../lib/products';

export default function Collections() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const { getProducts } = require('../lib/products');
    setProducts(getProducts());
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = filter === 'All' ? products : products.filter((p) => p.category === filter);

  return (
    <Layout>
      <Head>
        <title>Collections — Jalkai</title>
        <meta
          name="description"
          content="Browse Jalkai's handcrafted Indian fashion collections — Kantha, Ajrakh, Chanderi and more."
        />
      </Head>

      {/* Hero */}
      <section
        className="pt-40 pb-20 text-center relative"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      >
        <div className="absolute inset-0 bg-cream/80" />
        <div className="relative z-10">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-4 font-sans">
            Our Work
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-light text-charcoal">
            Collections
          </h1>
          <p className="text-earth/70 font-light mt-5 max-w-sm mx-auto text-sm leading-relaxed">
            Every piece is made in limited quantities. Once they&apos;re gone, they&apos;re gone.
          </p>
          <div className="w-12 h-px bg-warm-tan mx-auto mt-8" />
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-[60px] z-40 bg-cream/95 backdrop-blur-sm border-b border-sand">
        <div className="max-w-7xl mx-auto px-6 py-4 flex gap-6 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs tracking-widest uppercase whitespace-nowrap pb-1 font-sans transition-all duration-200 ${
                filter === cat
                  ? 'text-soft-brown border-b border-soft-brown'
                  : 'text-earth/60 hover:text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filtered.length === 0 ? (
          <p className="text-center text-earth/60 py-20 font-light">No products found.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-10">
            {filtered.map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Info bar */}
      <section className="bg-sand/40 border-t border-sand py-12 text-center">
        <p className="text-sm font-light text-earth/70 max-w-xl mx-auto px-6 leading-relaxed">
          All Jalkai pieces are made to order or in very limited runs. To inquire about availability, sizing, or custom orders, reach out via Instagram.
        </p>
        <a
          href="https://ig.me/m/jalkai.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 border border-charcoal text-charcoal text-xs tracking-widest uppercase px-8 py-3 hover:bg-charcoal hover:text-cream transition-all duration-300 font-sans"
        >
          Contact to Shop
        </a>
      </section>
    </Layout>
  );
}
