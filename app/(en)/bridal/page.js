import Link from 'next/link';
import { pageMeta, faqs } from '@/lib/site';
import { ServingBayArea, Photo, Eyebrow, BookCta, Seal } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';

export const metadata = pageMeta('/bridal',
  'Bridal Makeup Bay Area | Glow & Glam, Concord',
  'Bridal makeup and hair in Concord for brides across the Bay Area: wedding ceremony, henna night, engagement and bridal party looks.');

const looks = [
  ['Wedding ceremony look', 'Graceful, luminous makeup and hair for a sacred and joyful moment, styled to sit beautifully with your dress and veil.'],
  ['Henna night look', 'Rich, festive color to match your outfit and jewelry, made to last through music, dancing and photos.'],
  ['Engagement look', 'A fresh, elegant look for the sweet beginning, when both families come together to celebrate.'],
  ['Bridal party packages', 'Makeup and styling for mothers, sisters and bridesmaids. Tell us your date and group size and ask for a quote.'],
];

const lookPhotos = [
  ['bride-lace-veil', 'Bride wearing a delicate lace veil'],
  ['bridal-gold-jewelry-garden', 'Bride in red and gold jewelry among marigold garlands'],
  ['bridal-pastel-veil', 'Bride in a soft pastel veil with rosy makeup'],
  ['bride-mirror-reflection', 'Bride with an elegant updo looking in the mirror'],
];

export default function Bridal() {
  return (
    <>
      <div className="hero-wrap">
        <i className="orb orb-a" /><i className="orb orb-b" />
        <section className="hero hero-split">
          <div className="hero-copy">
            <p className="eyebrow rise">Bridal beauty</p>
            <h1 className="rise">Bridal Makeup in the <em>Bay Area</em></h1>
            <p className="lead rise">Congratulations. We are honored to help you get ready, and to respect the traditions that matter to you and your family.</p>
            <p className="actions rise">
              <Link className="button gold" href="/book?service=bridal">Book bridal makeup</Link>
              <Link className="button outline" href="/contact">Ask about your date</Link>
            </p>
          </div>
          <div className="hero-art">
            <Photo name="bridal-red-lehenga" alt="Bride in a red and gold outfit with ornate jewelry" shape="arch" className="a1" eager reveal="" />
            <Photo name="bride-hair-styling" alt="Bride smiling while a stylist finishes her updo" shape="arch" className="a2" eager reveal="" />
            <Seal />
          </div>
        </section>
      </div>
      <section>
        <Eyebrow>Your celebrations</Eyebrow>
        <h2 data-reveal>Bridal looks</h2>
        <div className="grid looks">
          {looks.map(([name, text], i) => (
            <div className="card" key={name} data-reveal style={{ '--d': `${(i % 2) * 120}ms` }}>
              <Photo name={lookPhotos[i][0]} alt={lookPhotos[i][1]} shape="wide" reveal="" />
              <h3>{name}</h3><p>{text}</p>
            </div>
          ))}
        </div>
        <p data-reveal>Planning a bridal makeup appointment from elsewhere in California? Contact us early so we can plan timing around your travel.</p>
      </section>
      <section className="duo">
        <Photo name="bridal-makeup-application" alt="Makeup artist applying blush to a bride" />
        <Photo name="henna-night-hand-design" alt="Henna design being applied to hands for a henna night" delay={120} />
        <Photo name="bridal-nails-and-flowers" alt="Hand with soft gold nails holding baby's breath flowers" delay={240} />
      </section>
      <div className="band sand">
        <section>
          <h2 data-reveal>Questions brides ask</h2>
          {faqs.map(([q, a]) => <details key={q} data-reveal><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </div>
      <ServingBayArea />
      <BookCta title="Let us make your day glow" text="Tell us your date and the look you have in mind." />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }} />
    </>
  );
}
