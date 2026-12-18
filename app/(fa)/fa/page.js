import { site } from '@/lib/site';

// PLACEHOLDERS ONLY. A native Dari/Farsi speaker writes the text; nothing here is machine-translated.
// After review, set persianPageReady: true in lib/site.js to allow indexing and add hreflang links.
export const metadata = {
  title: '[Dari/Farsi page title] | Glow & Glam',
  description: '[Dari/Farsi page description]',
  alternates: {
    canonical: '/fa',
    ...(site.persianPageReady ? { languages: { en: '/', fa: '/fa', 'x-default': '/' } } : {}),
  },
  robots: site.persianPageReady ? undefined : { index: false, follow: true },
};

export default function PersianHome() {
  return (
    <>
      <section className="hero">
        <h1>[Dari/Farsi headline: beauty salon in Concord]</h1>
        <p>[Dari/Farsi welcome paragraph]</p>
        <p><a href="/" hrefLang="en" lang="en">English</a></p>
      </section>
      <section><h2>[Dari/Farsi: Services]</h2><p>[Dari/Farsi list of services]</p></section>
      <section><h2>[Dari/Farsi: Bridal]</h2><p>[Dari/Farsi bridal text]</p></section>
      <section><h2>[Dari/Farsi: Hours and contact]</h2><p>[Dari/Farsi hours and contact details]</p></section>
    </>
  );
}
