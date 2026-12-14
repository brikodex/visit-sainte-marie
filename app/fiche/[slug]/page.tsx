import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DetailPage } from '../../../components/public-site';
import { getPublicEntry, getPublicSEO, getPublicSiteConfig } from '../../../lib/content/public';
import { localized } from '../../../lib/catalog';
import { getRequestLocale } from '../../../lib/i18n/locale';
export const dynamicParams = true;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const [{slug},locale] = await Promise.all([params,getRequestLocale()]); const seo = await getPublicSEO(slug,locale); return seo ? { title: seo.seo_title || seo.name, description: seo.seo_description || seo.summary, alternates: { canonical: `/fr/fiche/${slug}`, languages: { fr: `/fr/fiche/${slug}`, en: `/en/fiche/${slug}` } } } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const [entry,config,initialLocale] = await Promise.all([getPublicEntry(slug),getPublicSiteConfig(),getRequestLocale()]); if (!entry) notFound(); return <DetailPage entry={entry} navigation={config.navigation} initialLocale={initialLocale}/>; }
