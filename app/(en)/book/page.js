import { pageMeta, site, promo } from '@/lib/site';
import BookingForm from '@/components/BookingForm';
import { Hours, Photo, Contact } from '@/components/Blocks';

export const metadata = pageMeta('/book',
  'Book an Appointment | Glow & Glam Beauty Salon, Concord CA',
  'Book eyebrow threading, lashes, facials, waxing, makeup or bridal makeup online at Glow & Glam Beauty Salon in Concord, CA.');

export default async function Book({ searchParams }) {
  const { service } = await searchParams;
  return (
    <>
      <section className="hero">
        <p className="eyebrow rise">Online booking</p>
        <h1 className="rise">Book your appointment</h1>
        <p className="rise">Choose a service, pick a time that suits you, and we will see you in Concord.</p>
        {promo && <p className="promo-pill rise"><span>Offer</span> {promo.headline}. {promo.detail}</p>}
      </section>
      <section className="book-layout">
        <BookingForm initialService={typeof service === 'string' ? service : ''} />
        <aside className="book-aside" data-reveal>
          <Photo name="salon-interior-mirrors" alt="Lit arched mirrors and styling stations at Glow & Glam" shape="arch" reveal="" />
          <h2>Prefer to call?</h2>
          {site.phone && <p><a className="phone-big" href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p>}
          <Contact />
          <h3>Hours</h3>
          <Hours />
        </aside>
      </section>
    </>
  );
}
