// components/Footer.js
import Link from 'next/link';
import { Instagram, Heart } from 'lucide-react';
import { INSTAGRAM_URL, INSTAGRAM_DM } from '../lib/products';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <h3 className="font-serif text-2xl tracking-[0.25em] uppercase text-cream mb-4 font-light">
            Jalkai
          </h3>
          <p className="text-sm leading-relaxed font-light text-sand/80 max-w-xs">
            Handcrafted Indian fashion rooted in tradition, conscious craftsmanship, and timeless design. Slow fashion for the mindful wardrobe.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs tracking-widest uppercase mb-6 text-warm-tan">Navigate</p>
          <ul className="space-y-3">
            {[
              { href: '/', label: 'Home' },
              { href: '/collections', label: 'Collections' },
              { href: '/about', label: 'Our Story' },
              { href: '/contact', label: 'Contact' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm font-light text-sand/70 hover:text-cream transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs tracking-widest uppercase mb-6 text-warm-tan">Connect</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm font-light text-sand/70 hover:text-cream transition-colors mb-4"
          >
            <Instagram size={16} strokeWidth={1.5} />
            @jalkai.in
          </a>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 border border-warm-tan/40 text-cream text-xs tracking-widest uppercase px-6 py-3 hover:bg-warm-tan/20 transition-colors duration-300"
          >
            Shop via Instagram
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-sand/10 px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-sand/40 font-light">
          <span>© {new Date().getFullYear()} Jalkai. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made with <Heart size={11} className="text-warm-tan mx-1" /> in India
          </span>
        </div>
      </div>
    </footer>
  );
}
