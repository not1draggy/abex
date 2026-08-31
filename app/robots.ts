import type { MetadataRoute } from 'next';
import { pripravenyNaSpustenie, zakladnaUrl } from '@/lib/pripravenost';

export default function robots(): MetadataRoute.Robots {
  if (!pripravenyNaSpustenie()) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/styleguide' }],
    sitemap: `${zakladnaUrl()}/sitemap.xml`,
  };
}
