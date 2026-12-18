'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/bridal', 'Bridal'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact'],
];

export default function Header({ showFa }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      document.documentElement.toggleAttribute('data-past', window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <Link href="/" className="logo">
        <img src="/images/glow-and-glam-beauty-salon-concord-logo.webp" alt="Glow & Glam Beauty Salon in Concord, CA" width="1200" height="380" />
      </Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span className="sr-only">Menu</span><i /><i /><i />
      </button>
      <nav id="main-nav" aria-label="Main">
        {links.map(([href, name]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{name}</Link>
        ))}
        {showFa && <a href="/fa" lang="fa" hrefLang="fa">دری / فارسی</a>}
        <Link href="/book" className="button small nav-cta">Book now</Link>
      </nav>
    </header>
  );
}
