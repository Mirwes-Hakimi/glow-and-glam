import Link from 'next/link';
import { pageMeta, services, languageLine, promo, site, fullAddress } from '@/lib/site';
import { ServingBayArea, Hours, Photo, Eyebrow, Marquee, Seal, BookCta } from '@/components/Blocks';

export const metadata = pageMeta('/',
  'Beauty Salon in Concord, CA | Glow & Glam',
  'Glow & Glam is a beauty salon in Concord, CA for eyebrow threading, facials, lashes, waxing, makeup and bridal beauty.');

const reel = [
  ['bridal-gold-jewelry-garden', 'Bride in red and gold jewelry among flower garlands'],
  ['bride-mirror-reflection', 'Bride with styled hair and makeup looking in a mirror'],
  ['bridal-pastel-veil', 'Bride in a soft pastel veil with rosy makeup'],
  ['makeup-artist-at-work', 'Makeup artist applying foundation to a client'],
  ['bridal-red-lehenga', 'Bride in a red and gold outfit with ornate jewelry'],
  ['bridal-pearls-updo', 'Bride with an elegant updo and pearl necklace'],
];

const steps = [
  ['Choose', 'Pick the service you want from our menu.'],
  ['Select a time', 'See open times live and choose the one that suits you.'],
  ['Done', 'Your appointment lands on our calendar, and you can add it to yours.'],
];

export default function Home() {
  return (
    <>
      <div className="hero-wrap">
        <i className="orb orb-a" /><i className="orb orb-b" />
        <section className="hero hero-split">
          <div className="hero-copy">
            <p className="eyebrow rise">Concord, California</p>
            <h1 className="rise">Beauty Salon in <em>Concord, CA</em></h1>
            <p className="lead rise">Eyebrow threading, facials, lashes, waxing, makeup and bridal beauty, with a warm welcome for everyone across the Bay Area.</p>
            {languageLine && <p className="rise">{languageLine}</p>}
            <p className="actions rise">
              <Link className="button gold" href="/book">Book an appointment</Link>
              <Link className="button outline" href="/bridal">Bridal makeup</Link>
            </p>
            {promo && <p className="promo-pill rise"><span>Offer</span> <b>{promo.headline}</b><i className="pill-detail">. {promo.detail}</i></p>}
          </div>
          <div className="hero-art" aria-hidden="false">
            <figure className="photo arch a1"><img src="/images/bride-veil-eye-makeup.webp" width="1300" height="1300" alt="Close-up of a bride's defined brows and lashes behind a soft veil" fetchPriority="high" /></figure>
            <figure className="photo arch a2"><img src="/images/bride-mirror-reflection.webp" width="1300" height="1300" alt="Bride with styled hair and makeup looking at her reflection in a mirror" /></figure>
            <Seal />
          </div>
        </section>
      </div>

      <Marquee />

      <ul className="facts">
        <li data-reveal><b>7</b><span>days a week</span></li>
        <li data-reveal style={{ '--d': '100ms' }}><b>10</b><span>services</span></li>
        <li data-reveal style={{ '--d': '200ms' }}><b>Online</b><span>booking</span></li>
      </ul>

      <section>
        <Eyebrow>What we do</Eyebrow>
        <h2 data-reveal>Our services</h2>
        <div className="grid swipe">
          {services.map((g, i) => (
            <div className="card" key={g.group} data-reveal style={{ '--d': `${i * 120}ms` }}>
              <Photo name={g.photo[0]} alt={g.photo[1]} reveal="" />
              <h3>{g.group}</h3>
              <ul>{g.items.map(([name]) => <li key={name}>{name}</li>)}</ul>
            </div>
          ))}
        </div>
        <p data-reveal><Link className="arrow-link" href="/services">See all services</Link></p>
      </section>

      <section className="reel-section">
        <Eyebrow>Looks we love</Eyebrow>
        <h2 data-reveal>Bridal, makeup and more</h2>
      </section>
      <div className="reel" data-reveal>
        {reel.map(([name, alt]) => <Photo key={name} name={name} alt={alt} shape="tall" reveal="" className="reel-item" />)}
      </div>
      <p className="reel-link" data-reveal><Link className="arrow-link" href="/gallery">See the full gallery</Link></p>

      <div className="band sand">
        <section className="split">
          <div className="split-art">
            <Photo name="salon-interior-chairs" alt="Inside Glow & Glam: white and gold styling chairs in front of arched mirrors" shape="tall" className="s1" />
            <Photo name="salon-interior-mirrors" alt="Row of lit arched mirrors and white styling stations at Glow & Glam" shape="tall" className="s2" delay={150} />
          </div>
          <div>
            <Eyebrow>The salon</Eyebrow>
            <h2 data-reveal>Step into a calm, golden space</h2>
            <p data-reveal>Arched mirrors, warm lighting and comfortable chairs. Our salon in Concord is a place to relax while you are cared for.</p>
            <p data-reveal>{fullAddress}</p>
            <p data-reveal><Link className="button" href="/contact">Get directions</Link></p>
          </div>
        </section>
      </div>

      <div className="band dark">
        <section className="split reverse">
          <div>
            <Eyebrow>Bridal beauty</Eyebrow>
            <h2 data-reveal>For the days your family will remember</h2>
            <p data-reveal>From the engagement to the henna night to the wedding day, we help you feel like yourself. Looking for a beauty salon for your wedding? Come talk with us.</p>
            <p data-reveal><Link className="button gold" href="/bridal">Explore bridal looks</Link></p>
          </div>
          <div className="split-art">
            <Photo name="bridal-gold-jewelry-garden" alt="Bride in red and gold jewelry standing among flower garlands" shape="arch" className="s1" />
            <Photo name="bride-lace-veil" alt="Bride in a lace veil" shape="square" className="s3" delay={150} />
          </div>
        </section>
      </div>

      {promo && (
        <section className="promo" data-reveal>
          <div className="promo-text">
            <Eyebrow>Limited time</Eyebrow>
            <h2>{promo.headline}</h2>
            <p>{promo.detail}</p>
            <p><Link className="button gold" href="/book">Book and save</Link></p>
          </div>
          <Photo name="december-offer-flyer" alt={`Glow & Glam flyer: ${promo.headline}. ${promo.detail}`} shape="natural" className="flyer" reveal="zoom" />
        </section>
      )}

      <section>
        <Eyebrow>Online booking</Eyebrow>
        <h2 data-reveal>Book in under a minute</h2>
        <ol className="how">
          {steps.map(([t, d], i) => (
            <li key={t} data-reveal style={{ '--d': `${i * 120}ms` }}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="hours-section">
        <h2 data-reveal>Opening hours</h2>
        <div data-reveal><Hours /></div>
      </section>
      <ServingBayArea />
      <BookCta />
    </>
  );
}
