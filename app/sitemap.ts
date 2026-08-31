import type { MetadataRoute } from 'next';
import { hlavnaNavigacia, ochranaUdajov } from '@/content/navigacia';
import { zakladnaUrl } from '@/lib/pripravenost';

export default function sitemap(): MetadataRoute.Sitemap {
  const zaklad = zakladnaUrl();
  const cesty = ['/', ...hlavnaNavigacia.map((s) => s.cesta), ochranaUdajov.cesta];
  return cesty.map((cesta) => ({
    url: `${zaklad}${cesta === '/' ? '' : cesta}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: cesta === '/' ? 1 : cesta === '/co-robit-po-umrti' ? 0.9 : 0.7,
  }));
}
