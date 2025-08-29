// app/page.js
'use client';

import Link from 'next/link';
import { useEffect } from 'react';
// import { products } from '../data/products';
import { products } from './data/products';
// import './home.css';

export default function Home() {
  useEffect(() => {
    // small entrance animation trigger (optional)
    const root = document.querySelector('.home-hero');
    if (root) root.classList.add('reveal');
  }, []);

  const featured = products.slice(0, 4);

  return (
    <main className="home-main">
      <section className="home-hero">
        <div className="hero-inner">
          <h1 className="hero-title">Design-forward shop UI<br/><span>built with Next.js</span></h1>
          <p className="hero-sub">Filtering · Sorting · Search · Pagination — powered by URL searchParams for shareable state.</p>
          <div className="hero-ctas">
            <Link href="/products"><a className="btn btn-primary">Browse Products</a></Link>
            <a className="btn btn-ghost" href="#about">Learn more</a>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card-grid">
            {featured.map((p) => (
              <article key={p.id} className="mini-card">
                <div className="mini-thumb" />
                <div className="mini-body">
                  <div className="mini-title">{p.name}</div>
                  <div className="mini-meta">{p.category} • ${p.price}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="home-section">
        <h2>Why this template?</h2>
        <p>Clean, modern design and stateful URL-driven controls so filtering & pagination are shareable and bookmarkable.</p>
      </section>

      <section id="contact" className="home-section">
        <h2>Need a custom feature?</h2>
        <p>Want me to add server-side data fetching, API routes, or auth? Tell me — I will extend it.</p>
      </section>
    </main>
  );
}
