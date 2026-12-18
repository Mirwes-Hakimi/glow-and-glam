import Link from 'next/link';
import { Cormorant_Garamond, Mulish } from 'next/font/google';
import '../globals.css';
import { site, salonSchema } from '@/lib/site';
import JsonLd from '@/components/JsonLd';
import Header from '@/components/Header';
import Reveal from '@/components/Reveal';
import { Contact, Hours } from '@/components/Blocks';

const heading = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-heading' });
const body = Mulish({ subsets: ['latin'], variable: '--font-body' });

export const metadata = { metadataBase: new URL(site.url) };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <div className="scroll-progress" aria-hidden="true" />
        <Header showFa={site.persianPageReady} />
        <main>{children}</main>
        <footer>
          <div className="footer-grid">
            <div>
              <img className="footer-logo" src="/images/glow-and-glam-beauty-salon-concord-logo.webp" alt="" width="1200" height="380" loading="lazy" />
              <p>A beauty salon in Concord, CA, welcoming everyone across the Bay Area.</p>
            </div>
            <div><h2>Visit us</h2><Contact /></div>
            <div><h2>Hours</h2><Hours /></div>
            <div>
              <h2>Explore</h2>
              <ul className="foot-links">
                <li><Link href="/book">Book online</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/bridal">Bridal</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          <p className="legal">© {new Date().getFullYear()} {site.name}, {site.city}, {site.state}</p>
        </footer>
        <Link href="/book" className="float-book">Book now</Link>
        <Reveal />
        <JsonLd data={salonSchema()} />
      </body>
    </html>
  );
}
