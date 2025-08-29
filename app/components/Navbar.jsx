// app/components/Navbar.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeClass = (p) => (pathname === p ? 'nav-link active' : 'nav-link');

  return (
    <nav className={`nav ${scrolled ? 'nav-shadow' : ''}`}>
      <div className="nav-inner">
        <div className="brand">
          <Link href="/" className="brand-link" onClick={() => setMobileOpen(false)}>
            <div className="logo-dot" />
            <span>NextShop</span>
          </Link>
        </div>

        <div className={`links ${mobileOpen ? 'open' : ''}`}>
          <Link href="/" className={activeClass('/')} onClick={() => setMobileOpen(false)}>
            Home
          </Link>

          <Link href="/products" className={activeClass('/products')} onClick={() => setMobileOpen(false)}>
            Products
          </Link>

          {/* Anchors for in-page sections can remain plain <a> tags */}
          <a className="nav-link" href="#about" onClick={() => setMobileOpen(false)}>
            About
          </a>
          <a className="nav-link" href="#contact" onClick={() => setMobileOpen(false)}>
            Contact
          </a>
        </div>

        <div className="actions">
          <Link href="/products" className="cta" onClick={() => setMobileOpen(false)}>
            Shop
          </Link>

          <button
            className={`hamburger ${mobileOpen ? 'open' : ''}`}
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
