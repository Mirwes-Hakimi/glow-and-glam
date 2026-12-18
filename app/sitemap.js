import { site } from '@/lib/site';

export default function sitemap() {
  const paths = ['', '/services', '/bridal', '/gallery', '/book', '/contact', ...(site.persianPageReady ? ['/fa'] : [])];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
