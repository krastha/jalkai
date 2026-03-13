// pages/product/[slug].js
import Head from 'next/head';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { DEFAULT_PRODUCTS, formatPrice, INSTAGRAM_DM } from '../../lib/products';
import { Instagram, ArrowLeft, Leaf, Package } from 'lucide-react';

export default function ProductPage() {
  const router = useRouter();
  const { slug } = router.query;
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (!slug) return;
    const { getProducts } = require('../../lib/products');
    const all = getProducts();
    const found = all.find((p) => p.slug === slug);
    if (!found) {
      router.push('/collections');
      return;
    }
    setProduct(found);
    setRelated(all.filter((p) => p.id !== found.id).slice(0, 3));
    setActiveImg(0);
  }, [slug]);

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-6 h-6 border border-warm-tan border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];

  return (
    <Layout>
      <Head>
        <title>{product.name} — Jalkai</title>
        <meta name="description" content={product.shortDesc} />
      </Head>

      {/* Breadcrumb */}
      <div className="pt-28 pb-6 max-w-7xl mx-auto px-6">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-earth/60 hover:text-charcoal transition-colors font-sans"
        >
          <ArrowLeft size={12} strokeWidth={1.5} />
          Back to Collections
        </Link>
      </div>

      {/* Product layout */}
      <section className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Gallery */}
        <div>
          {/* Main image */}
          <div className="aspect-[3/4] bg-sand overflow-hidden mb-3">
            <img
              src={gallery[activeImg]}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
          {/* Thumbnails */}
          {gallery.length > 1 && (
            <div className="flex gap-3">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square w-20 bg-sand overflow-hidden border-2 transition-all ${
                    i === activeImg ? 'border-soft-brown' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-start pt-4">
          {product.collection && (
            <p className="text-warm-tan text-xs tracking-widest uppercase mb-3 font-sans">
              {product.collection}
            </p>
          )}
          <h1 className="font-serif text-4xl md:text-5xl font-light text-charcoal leading-tight">
            {product.name}
          </h1>
          <p className="font-serif text-2xl text-soft-brown mt-4">
            {formatPrice(product.price)}
          </p>

          <div className="w-12 h-px bg-warm-tan my-7" />

          <p className="text-sm text-earth/80 font-light leading-relaxed whitespace-pre-line">
            {product.description}
          </p>

          {/* Details */}
          <div className="mt-8 space-y-4">
            {product.fabric && (
              <div className="flex gap-4 items-start">
                <Package size={15} strokeWidth={1.5} className="text-warm-tan mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] tracking-widest uppercase text-earth/50 mb-1 font-sans">Fabric</p>
                  <p className="text-sm text-charcoal font-light">{product.fabric}</p>
                </div>
              </div>
            )}
            {product.sustainability && (
              <div className="flex gap-4 items-start">
                <Leaf size={15} strokeWidth={1.5} className="text-muted-green mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] tracking-widest uppercase text-earth/50 mb-1 font-sans">Sustainability</p>
                  <p className="text-sm text-charcoal font-light">{product.sustainability}</p>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 flex items-center justify-center gap-3 bg-charcoal text-cream text-xs tracking-widest uppercase px-8 py-5 hover:bg-soft-brown transition-all duration-300 font-sans"
          >
            <Instagram size={16} strokeWidth={1.5} />
            Contact to Shop on Instagram
          </a>
          <p className="text-[11px] text-earth/50 text-center mt-3 font-light">
            Made to order · Limited availability
          </p>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-sand py-16 bg-sand/20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-serif text-2xl font-light text-charcoal mb-10 text-center">
              You May Also Love
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {related.map((p) => (
                <Link key={p.id} href={`/product/${p.slug}`} className="group">
                  <div className="product-img-wrap aspect-[3/4] bg-sand overflow-hidden mb-3">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-serif text-base font-light text-charcoal group-hover:text-soft-brown transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-soft-brown mt-1">{formatPrice(p.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
