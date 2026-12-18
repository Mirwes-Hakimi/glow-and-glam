import { pageMeta } from '@/lib/site';
import { Photo, BookCta } from '@/components/Blocks';

export const metadata = pageMeta('/gallery',
  'Gallery | Glow & Glam Beauty Salon, Concord CA',
  'Photos of bridal makeup, hair and styling, and the Glow & Glam salon in Concord, CA.');

const pics = [
  ['bridal-red-lehenga', 'Bride in a red and gold outfit with ornate jewelry'],
  ['salon-interior-chairs', 'White and gold styling chairs at Glow & Glam'],
  ['bride-veil-eye-makeup', 'Defined brows and long lashes behind a soft veil'],
  ['bride-lace-veil', 'Bride in a lace veil'],
  ['bridal-gold-jewelry-garden', 'Bride in gold jewelry among flower garlands'],
  ['makeup-artist-at-work', 'Makeup artist applying foundation to a client'],
  ['salon-interior-mirrors', 'Lit arched mirrors and styling stations'],
  ['bride-mirror-reflection', 'Bride looking at her reflection in a mirror'],
  ['bridal-pastel-veil', 'Bride in a soft pastel veil'],
  ['henna-night-hand-design', 'Henna being applied for a henna night'],
  ['bride-hair-styling', 'Bride having her updo finished'],
  ['bridal-pearls-updo', 'Bride with an elegant updo and pearl necklace'],
  ['facial-treatment', 'Facial mask being applied during a facial'],
  ['bridal-nails-and-flowers', 'Hand with soft gold nails holding small white flowers'],
  ['eyebrow-threading', 'Eyebrow threading with cotton thread'],
];

export default function Gallery() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow rise">Gallery</p>
        <h1 className="rise">Looks and moments</h1>
        <p className="rise">Bridal beauty, makeup, hair and a peek inside our Concord salon.</p>
      </section>
      <section className="masonry-wrap">
        <div className="masonry">
          {pics.map(([name, alt], i) => <Photo key={name} name={name} alt={alt} shape="natural" reveal="zoom" delay={(i % 3) * 100} />)}
        </div>
      </section>
      <BookCta />
    </>
  );
}
