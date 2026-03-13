// pages/404.js
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <Layout>
      <Head><title>Page Not Found — Jalkai</title></Head>
      <section className="min-h-screen flex items-center justify-center text-center px-6">
        <div>
          <p className="font-serif text-8xl font-light text-sand mb-6">404</p>
          <h1 className="font-serif text-3xl font-light text-charcoal mb-4">
            This thread is lost.
          </h1>
          <p className="text-sm text-earth/60 font-light mb-10 max-w-xs mx-auto leading-relaxed">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-charcoal text-cream text-xs tracking-widest uppercase px-8 py-4 hover:bg-soft-brown transition-all duration-300 font-sans"
          >
            Back to Home
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
