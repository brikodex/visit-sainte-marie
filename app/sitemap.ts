import type { MetadataRoute } from 'next';
import { getPublicEntries } from '../lib/content/public';

const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://visit-sainte-marie.vercel.app';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getPublicEntries();
  const paths = ['/','/lieux','/experiences','/hebergements','/restaurants','/carte'];
  return [...paths.map((path) => ({ url: `${base}/fr${path === '/' ? '/' : path}`, changeFrequency: 'weekly' as const, priority: path === '/' ? 1 : .7 })),
    ...paths.map((path) => ({ url: `${base}/en${path === '/' ? '/' : path}`, changeFrequency: 'weekly' as const, priority: .5 })),
    ...entries.flatMap((item) => (['fr','en'] as const).map((locale) => ({ url: `${base}/${locale}/fiche/${item.slug}`, changeFrequency: 'monthly' as const, priority: .6 })))];
}
