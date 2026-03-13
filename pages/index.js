// pages/index.js
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { DEFAULT_PRODUCTS, INSTAGRAM_URL, INSTAGRAM_DM } from '../lib/products';
import { useState, useEffect } from 'react';
import { Instagram, ArrowRight, Leaf, Scissors, HandMetal } from 'lucide-react';

const HERO_IMG =
  'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1600&q=85';

const PHILOSOPHY_IMG =
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80';

const IG_POSTS = [
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=600&q=80',
    caption: 'Earth tones, always.',
  },
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=600&q=80',
    caption: 'Crafted with intention.',
  },
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80',
    caption: 'Woven stories.',
  },
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
    caption: 'Slow, intentional fashion.',
  },
];

export default function Home() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS.slice(0, 6));

  useEffect(() => {
    const { getProducts } = require('../lib/products');
    setProducts(getProducts().slice(0, 6));
  }, []);

  return (
    <Layout>
      <Head>
        <title>Jalkai — Tradition Woven Sustainably</title>
        <meta
          name="description"
          content="Jalkai is a luxury Indian slow-fashion label celebrating handcrafted garments, traditional textiles, and sustainable design."
        />
      </Head>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Jalkai hero"
            className="w-full h-full object-cover"
            priority="true"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 md:pb-28 w-full">
          {/* Kicker */}
          <p className="text-warm-tan text-xs tracking-[0.4em] uppercase mb-5 font-sans font-light">
            Handcrafted in India
          </p>

          <h1 className="font-serif text-cream text-5xl md:text-7xl lg:text-8xl font-light leading-none max-w-3xl">
            Tradition<br />
            <em className="italic">Woven</em><br />
            Sustainably.
          </h1>

          <p className="text-cream/70 font-sans font-light text-base mt-6 max-w-md leading-relaxed">
            Garments born from ancient Indian craft traditions —<br className="hidden md:block" />
            made for a mindful, modern life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 bg-cream text-charcoal text-xs tracking-widest uppercase px-8 py-4 hover:bg-warm-tan hover:text-cream transition-all duration-300 font-sans"
            >
              Explore Collections
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
            <a
              href={INSTAGRAM_DM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-cream/50 text-cream text-xs tracking-widest uppercase px-8 py-4 hover:border-cream hover:bg-cream/10 transition-all duration-300 font-sans"
            >
              Contact to Shop
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 text-cream/40 text-[10px] tracking-widest uppercase writing-mode-vertical hidden md:flex flex-col items-center gap-2">
          <span className="block w-px h-12 bg-cream/30" />
          Scroll
        </div>
      </section>

      {/* ── MARQUEE ─────────────────────────────────────── */}
      <div className="bg-warm-tan/20 border-y border-sand overflow-hidden py-3">
        <div className="flex animate-[marquee_25s_linear_infinite] whitespace-nowrap">
          {Array(4)
            .fill('Handwoven · Natural Dyes · Slow Fashion · Artisan Made · Sustainable · Timeless · ')
            .map((t, i) => (
              <span key={i} className="text-[11px] tracking-widest uppercase text-earth/60 mx-8 font-sans">
                {t}
              </span>
            ))}
        </div>
      </div>

      {/* ── PHILOSOPHY ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-16 items-center">
        <div className="reveal">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-6 font-sans">
            Our Philosophy
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal leading-tight mb-6">
            Clothes that carry<br />
            <em className="italic text-soft-brown">memory</em>
          </h2>
          <p className="text-earth/80 font-light leading-relaxed mb-5 text-sm">
            At Jalkai, every garment begins with a conversation — between our artisans and the land, between ancient techniques and contemporary sensibility. We believe fashion should be made to last, not to be discarded.
          </p>
          <p className="text-earth/80 font-light leading-relaxed text-sm">
            We work exclusively with master craftspeople across India, preserving heritage textiles like Kantha, Ajrakh, Chanderi, and Bandhani for a world that is finally beginning to slow down.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 mt-8 text-xs tracking-widest uppercase text-charcoal border-b border-warm-tan pb-1 hover:text-soft-brown hover:border-soft-brown transition-colors"
          >
            Our Story <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="reveal aspect-[4/5] bg-sand overflow-hidden">
          <img
            src={PHILOSOPHY_IMG}
            alt="Artisan at work"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* ── PILLARS ─────────────────────────────────────── */}
      <section className="bg-sand/40 border-y border-sand py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            {
              icon: <HandMetal size={22} strokeWidth={1.2} className="text-soft-brown" />,
              title: 'Handcrafted',
              desc: 'Every garment is made by hand, one stitch at a time, by skilled artisans across India.',
            },
            {
              icon: <Leaf size={22} strokeWidth={1.2} className="text-soft-brown" />,
              title: 'Sustainable',
              desc: 'Natural dyes, organic fabrics, zero synthetic chemicals. Kind to the earth, always.',
            },
            {
              icon: <Scissors size={22} strokeWidth={1.2} className="text-soft-brown" />,
              title: 'Slow Fashion',
              desc: 'We produce in limited quantities. No overstock. No excess. Each piece is intentional.',
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="reveal flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-cream border border-warm-tan/40 flex items-center justify-center mb-5">
                {icon}
              </div>
              <h3 className="font-serif text-xl font-light text-charcoal mb-3">{title}</h3>
              <p className="text-sm text-earth/70 font-light leading-relaxed max-w-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED COLLECTION ─────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center mb-14 reveal">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-4 font-sans">
            Handpicked
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Featured Collection
          </h2>
          <div className="w-16 h-px bg-warm-tan mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {products.map((p, i) => (
            <div key={p.id} className={`reveal`} style={{ transitionDelay: `${i * 80}ms` }}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/collections"
            className="inline-flex items-center gap-3 border border-charcoal text-charcoal text-xs tracking-widest uppercase px-10 py-4 hover:bg-charcoal hover:text-cream transition-all duration-300 font-sans"
          >
            View All Pieces
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* ── INSTAGRAM ───────────────────────────────────── */}
      <section className="bg-sand/30 border-t border-sand py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 reveal">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-charcoal hover:text-soft-brown transition-colors"
            >
              <Instagram size={20} strokeWidth={1.5} />
              <span className="font-serif text-3xl md:text-4xl font-light">@jalkai.in</span>
            </a>
            <div className="w-16 h-px bg-warm-tan mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {IG_POSTS.map((post) => (
              <a
                key={post.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block aspect-square bg-sand overflow-hidden relative"
              >
                <img
                  src={post.img}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                  <Instagram
                    size={28}
                    strokeWidth={1.2}
                    className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-charcoal border-b border-warm-tan pb-1 hover:text-soft-brown hover:border-soft-brown transition-colors font-sans"
            >
              Follow our journey
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────── */}
      <section
        className="relative py-28 md:py-40 overflow-hidden"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      >
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="relative z-10 text-center px-6">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-5 font-sans">
            Ready to wear a story?
          </p>
          <h2 className="font-serif text-cream text-4xl md:text-6xl font-light mb-8">
            Each piece is made for you.
          </h2>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-warm-tan text-charcoal text-xs tracking-widest uppercase px-10 py-4 hover:bg-cream transition-all duration-300 font-sans"
          >
            <Instagram size={16} strokeWidth={1.5} />
            Contact to Shop
          </a>
        </div>
      </section>

      {/* Marquee keyframes */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </Layout>
  );
}
