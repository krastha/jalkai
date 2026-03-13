// pages/contact.js
import Head from 'next/head';
import Layout from '../components/Layout';
import { Instagram, MapPin, Clock, MessageCircle } from 'lucide-react';
import { INSTAGRAM_URL, INSTAGRAM_DM } from '../lib/products';

export default function Contact() {
  return (
    <Layout>
      <Head>
        <title>Contact — Jalkai</title>
        <meta name="description" content="Get in touch with Jalkai. Shop, inquire, or collaborate via Instagram." />
      </Head>

      {/* Hero */}
      <section className="pt-36 pb-20 text-center">
        <p className="text-warm-tan text-xs tracking-widest uppercase mb-5 font-sans">
          Get in Touch
        </p>
        <h1 className="font-serif text-5xl md:text-6xl font-light text-charcoal">
          Let&apos;s talk craft.
        </h1>
        <div className="w-12 h-px bg-warm-tan mx-auto mt-8" />
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-24 grid md:grid-cols-2 gap-12">
        {/* Primary contact */}
        <div className="reveal bg-sand/40 p-10 border border-sand">
          <div className="w-12 h-12 bg-cream border border-warm-tan/40 flex items-center justify-center mb-6">
            <Instagram size={20} strokeWidth={1.5} className="text-soft-brown" />
          </div>
          <h2 className="font-serif text-2xl font-light text-charcoal mb-4">
            Shop via Instagram
          </h2>
          <p className="text-sm text-earth/70 font-light leading-relaxed mb-8">
            The easiest way to shop Jalkai, ask about availability, request a custom piece, or discuss sizing is through Instagram DM. We respond within 24 hours.
          </p>
          <a
            href={INSTAGRAM_DM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-charcoal text-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-soft-brown transition-all duration-300 font-sans w-full justify-center"
          >
            <MessageCircle size={15} strokeWidth={1.5} />
            Message us on Instagram
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center mt-4 text-xs text-earth/50 hover:text-soft-brown transition-colors font-sans"
          >
            @jalkai.in
          </a>
        </div>

        {/* Info */}
        <div className="reveal space-y-8 pt-4">
          <div className="flex gap-4">
            <Clock size={16} strokeWidth={1.5} className="text-warm-tan mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] tracking-widest uppercase text-earth/50 mb-1 font-sans">Response Time</p>
              <p className="text-sm text-charcoal font-light">We typically respond within 24 hours on Instagram.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <MapPin size={16} strokeWidth={1.5} className="text-warm-tan mt-0.5 shrink-0" />
            <div>
              <p className="text-[11px] tracking-widest uppercase text-earth/50 mb-1 font-sans">Based in</p>
              <p className="text-sm text-charcoal font-light">India · Shipping pan-India and internationally.</p>
            </div>
          </div>

          <div className="border-t border-sand pt-8">
            <h3 className="font-serif text-xl font-light text-charcoal mb-4">You can ask us about:</h3>
            <ul className="space-y-2 text-sm text-earth/70 font-light">
              {[
                'Product availability and sizing',
                'Custom orders or fabric choices',
                'Wholesale and collaboration inquiries',
                'Care instructions for your garments',
                'Our artisan partners and craft processes',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-warm-tan mt-1.5 block w-1 h-1 rounded-full bg-warm-tan shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pull quote */}
      <section className="bg-sand/40 border-y border-sand py-16 text-center">
        <blockquote className="font-serif text-2xl md:text-3xl italic font-light text-charcoal max-w-2xl mx-auto px-6 leading-relaxed">
          "We don&apos;t believe in a cart checkout. We believe in a conversation."
        </blockquote>
        <p className="mt-4 text-xs text-earth/50 tracking-widest uppercase font-sans">— Jalkai</p>
      </section>
    </Layout>
  );
}
