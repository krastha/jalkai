// pages/about.js
import Head from 'next/head';
import Layout from '../components/Layout';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const sections = [
  {
    label: 'Our Story',
    title: 'Born from the\nloom and the land',
    body: `Jalkai was born from a simple belief: that clothing can be a form of remembrance. A way to carry the hands of an artisan, the soil of a region, the wisdom of an ancient tradition — into the everyday moments of modern life.\n\nFounded by a small collective of designers and craft lovers, Jalkai began with visits to weaver communities across Bengal, Gujarat, Madhya Pradesh, and Rajasthan — listening to stories that were in danger of being forgotten.\n\nThe name "Jalkai" draws from the Sanskrit root meaning "water woven" — a nod to the flowing, fluid nature of India's finest textile traditions. Just as water takes the shape of whatever holds it, our garments take the shape of the life you live in them.`,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
    reverse: false,
  },
  {
    label: 'Sustainability',
    title: 'Slow fashion is\nnot a trend',
    body: `We produce in small, intentional runs. There is no overstock at Jalkai — because we believe every garment that goes unmade is one fewer loom running, one fewer artisan working.\n\nAll our fabrics are natural — cotton, silk, linen — sourced from certified organic farms and traditional cooperatives. Our dyes are extracted from indigo plants, pomegranate rinds, madder root, turmeric, and iron-rich soil.\n\nOur packaging is compostable. Our supply chain is short, transparent, and rooted in fair-trade relationships. We believe that knowing who made your clothes — and how — is not a luxury. It is the new minimum.`,
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80',
    reverse: true,
  },
  {
    label: 'Craftsmanship',
    title: 'Every stitch\nis a story',
    body: `We collaborate with master craftspeople who have inherited their skills across generations — Kantha embroiderers in Bolpur, Ajrakh printers in Kutch, Chanderi weavers in Madhya Pradesh, Bandhani tyers in Jamnagar.\n\nEach technique takes years — sometimes decades — to master. A single Kantha-embroidered kurta might carry over 10,000 stitches, placed by hand over three or four days. A Bandhani dupatta might have 50,000 individually hand-tied knots.\n\nAt Jalkai, we believe these hands deserve to be celebrated, fairly compensated, and given creative freedom. Every piece comes with a card telling you exactly who made it, and where.`,
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=900&q=80',
    reverse: false,
  },
];

export default function About() {
  return (
    <Layout>
      <Head>
        <title>Our Story — Jalkai</title>
        <meta
          name="description"
          content="Jalkai's story — handcrafted Indian fashion rooted in artisan traditions, sustainable materials, and slow design."
        />
      </Head>

      {/* Hero */}
      <section
        className="pt-32 pb-24 relative text-center overflow-hidden"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-cream/85" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-5 font-sans">
            About Jalkai
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-charcoal leading-none">
            Woven with
            <br />
            <em className="italic text-soft-brown">purpose</em>
          </h1>
          <p className="mt-6 text-earth/70 font-light leading-relaxed text-sm max-w-md mx-auto">
            We are not a fast-fashion brand. We are a slow movement — honouring the hands that weave, the land that gives, and the wearers who choose intentionally.
          </p>
        </div>
      </section>

      {/* Alternating sections */}
      {sections.map(({ label, title, body, img, reverse }) => (
        <section
          key={label}
          className={`max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center ${
            reverse ? 'md:[&>div:first-child]:order-2' : ''
          }`}
        >
          <div className="reveal">
            <p className="text-warm-tan text-xs tracking-widest uppercase mb-5 font-sans">
              {label}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-charcoal leading-tight mb-6 whitespace-pre-line">
              {title}
            </h2>
            <div className="space-y-4">
              {body.split('\n\n').map((para, i) => (
                <p key={i} className="text-sm text-earth/80 font-light leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
          <div className={`reveal aspect-[4/5] bg-sand overflow-hidden ${reverse ? 'md:order-1' : ''}`}>
            <img
              src={img}
              alt={label}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </section>
      ))}

      {/* Values grid */}
      <section className="bg-charcoal py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 text-center mb-14 reveal">
          <p className="text-warm-tan text-xs tracking-widest uppercase mb-4 font-sans">
            What we stand for
          </p>
          <h2 className="font-serif text-4xl font-light text-cream">Our Values</h2>
        </div>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ['Tradition', 'We preserve, not replicate. Every technique we use has centuries of knowledge behind it.'],
            ['Fairness', 'Every artisan is paid above market rates. We believe in transparent, equitable partnerships.'],
            ['Longevity', 'We design for decades. Every Jalkai garment is made to outlast trends and seasons.'],
            ['Mindfulness', 'We are intentional about what we make, how much we make, and who we make it for.'],
          ].map(([title, desc]) => (
            <div key={title} className="reveal text-center">
              <div className="w-px h-8 bg-warm-tan/40 mx-auto mb-5" />
              <h3 className="font-serif text-lg font-light text-cream mb-3">{title}</h3>
              <p className="text-xs text-sand/60 font-light leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-cream">
        <p className="text-warm-tan text-xs tracking-widest uppercase mb-4 font-sans">
          Ready to explore?
        </p>
        <h2 className="font-serif text-4xl font-light text-charcoal mb-8">
          Find your piece of tradition.
        </h2>
        <Link
          href="/collections"
          className="inline-flex items-center gap-3 bg-charcoal text-cream text-xs tracking-widest uppercase px-10 py-4 hover:bg-soft-brown transition-all duration-300 font-sans"
        >
          Browse Collections
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </section>
    </Layout>
  );
}
