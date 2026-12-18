import Link from 'next/link';
import { site, cities, hours, languageLine, promo, fullAddress, services } from '@/lib/site';
import { imageSize } from '@/lib/images';

// shape: 'arch' (rounded top), 'tall' (3:4), 'wide' (16:9), 'square', or omitted for 4:3.
export function Photo({ name, alt, eager = false, shape = '', reveal = 'clip', delay = 0, className = '' }) {
  const [w, h] = imageSize[name];
  return (
    <figure className={`photo ${shape} ${className}`} data-reveal={reveal || undefined} style={delay ? { '--d': `${delay}ms` } : undefined}>
      <img src={`/images/${name}.webp`} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </figure>
  );
}

export function Eyebrow({ children }) {
  return <p className="eyebrow" data-reveal>{children}</p>;
}

export function PromoPill() {
  if (!promo) return null;
  return (
    <p className="promo-pill"><span>Offer</span> {promo.headline}</p>
  );
}

// Endlessly scrolling list of services.
export function Marquee() {
  const words = services.flatMap((g) => g.items.map(([n]) => n));
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {words.map((w) => <li key={w}>{w}</li>)}
    </ul>
  );
  return <div className="marquee" aria-label="Our services">{row(false)}{row(true)}</div>;
}

// Rotating seal used as a decoration.
export function Seal() {
  return (
    <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
      <circle className="seal-bg" cx="60" cy="60" r="60" />
      <defs><path id="seal-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" /></defs>
      <text><textPath href="#seal-circle">GLOW &amp; GLAM · BEAUTY SALON · CONCORD CA · </textPath></text>
      <circle cx="60" cy="60" r="26" />
      <text x="60" y="68" textAnchor="middle" className="seal-g">G&amp;G</text>
    </svg>
  );
}

export function BookCta({ title = 'Ready for your glow?', text = 'Pick a service and a time. It takes about a minute.' }) {
  return (
    <div className="band dark cta-band">
      <section className="cta" data-reveal>
        <h2>{title}</h2>
        <p>{text}</p>
        <p className="actions">
          <Link className="button gold" href="/book">Book an appointment</Link>
          {site.phone && <a className="button outline-light" href={`tel:${site.phone}`}>Call {site.phoneDisplay}</a>}
        </p>
      </section>
    </div>
  );
}

export function Hours() {
  return (
    <dl className="hours">
      {hours.map((h) => (
        <div key={h.label}><dt>{h.label}</dt><dd>{h.time}</dd></div>
      ))}
    </dl>
  );
}

export function Contact() {
  return (
    <address>
      <p>{fullAddress}</p>
      {site.phone && <p><a href={`tel:${site.phone}`}>{site.phoneDisplay ?? site.phone}</a></p>}
      {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
      {!site.street && <p className="todo">[Street address coming soon]</p>}
      {!site.phone && <p className="todo">[Phone number coming soon]</p>}
      {languageLine && <p>{languageLine}</p>}
    </address>
  );
}

export function ServingBayArea() {
  return (
    <section>
      <h2 data-reveal>Serving the Bay Area</h2>
      <p data-reveal>Our salon is in Concord. We welcome brides and clients from across the East Bay and South Bay.</p>
      <ul className="cities">{cities.map((c, i) => <li key={c} data-reveal="zoom" style={{ '--d': `${i * 50}ms` }}>{c}</li>)}</ul>
    </section>
  );
}
