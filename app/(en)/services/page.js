import Link from 'next/link';
import { pageMeta, services } from '@/lib/site';
import { Photo, Eyebrow, BookCta } from '@/components/Blocks';

export const metadata = pageMeta('/services',
  'Eyebrow Threading, Facials & Waxing in Concord, CA | Glow & Glam',
  'Eyebrow threading in Concord, CA, plus brow lamination, lash lift and tint, facials, skin care, waxing for women, makeup and hairstyling.');

export default function Services() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow rise">Our menu</p>
        <h1 className="rise">Eyebrow Threading & Beauty Services in Concord, CA</h1>
        <p className="rise">Ask us about pricing and appointment times, or book online.</p>
      </section>
      <img className="banner" data-reveal="zoom" src="/images/glow-and-glam-salon-services-concord-ca.webp" width="1600" height="819"
        alt="Glow & Glam services: brow threading, brow lamination, lash lift, lash tint, facials, skin care, waxing, makeup, bridal makeup and hairstyling" />
      {services.map((g, n) => (
        <section key={g.group} className={`service-group${n % 2 ? ' flip' : ''}`}>
          <div className="service-photo"><Photo name={g.photo[0]} alt={g.photo[1]} shape="tall" /></div>
          <div>
            <Eyebrow>{String(n + 1).padStart(2, '0')}</Eyebrow>
            <h2 data-reveal>{g.group}</h2>
            <div className="list">
              {g.items.map(([name, text, id], i) => (
                <div className="card" key={name} data-reveal style={{ '--d': `${i * 90}ms` }}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <Link className="arrow-link" href={`/book?service=${id}`}>Book {name.toLowerCase()}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
      <BookCta />
    </>
  );
}
