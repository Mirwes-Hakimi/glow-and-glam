import Link from 'next/link';
import { pageMeta, site, fullAddress } from '@/lib/site';
import { Contact, Hours, ServingBayArea, Photo, Eyebrow } from '@/components/Blocks';

export const metadata = pageMeta('/contact',
  'Contact & Hours | Glow & Glam Beauty Salon, Concord CA',
  'Opening hours and contact details for Glow & Glam Beauty Salon in Concord, CA. Open seven days a week.');

export default function ContactPage() {
  const query = encodeURIComponent(`${site.name}, ${fullAddress}`);
  const map = site.street && `https://www.google.com/maps/search/?api=1&query=${query}`;
  return (
    <>
      <section className="hero">
        <p className="eyebrow rise">Find us</p>
        <h1 className="rise">Visit Glow & Glam in Concord</h1>
        <p className="rise">Open seven days a week.</p>
      </section>
      <section className="split">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h2 data-reveal>Say hello</h2>
          <div data-reveal><Contact /></div>
          <p className="actions left" data-reveal>
            <Link className="button gold" href="/book">Book online</Link>
            {map && <a className="button outline" href={map}>Get directions</a>}
          </p>
          <h2 data-reveal>Hours</h2>
          <div data-reveal><Hours /></div>
        </div>
        <div className="split-art one">
          <Photo name="salon-interior-chairs" alt="White and gold styling chairs in front of arched mirrors at Glow & Glam" shape="arch" />
        </div>
      </section>
      {map && (
        <section className="map-wrap" data-reveal>
          <iframe title="Map of Glow & Glam Beauty Salon" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${query}&output=embed`} />
        </section>
      )}
      <ServingBayArea />
    </>
  );
}
