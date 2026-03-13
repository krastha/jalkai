// components/ProductCard.js
import Link from 'next/link';
import { formatPrice, INSTAGRAM_DM } from '../lib/products';

export default function ProductCard({ product }) {
  return (
    <div className="group">
      {/* Image */}
      <Link href={`/product/${product.slug}`}>
        <div className="product-img-wrap aspect-[3/4] bg-sand relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Collection badge */}
          {product.collection && (
            <span className="absolute top-4 left-4 bg-cream/90 text-charcoal text-[10px] tracking-widest uppercase px-3 py-1 font-sans">
              {product.collection}
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="pt-4 pb-2">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-lg font-light text-charcoal hover:text-soft-brown transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-earth/70 mt-1 font-light line-clamp-2 leading-relaxed">
          {product.shortDesc}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-serif text-base text-soft-brown">
            {formatPrice(product.price)}
          </span>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-widest uppercase border-b border-warm-tan pb-0.5 text-charcoal hover:text-soft-brown hover:border-soft-brown transition-colors"
          >
            Contact to Shop
          </a>
        </div>
      </div>
    </div>
  );
}
