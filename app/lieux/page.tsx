import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Lieux à visiter | Visit Sainte-Marie', alternates: { canonical: '/fr/lieux', languages: { fr: '/fr/lieux', en: '/en/lieux' } } };
export default async function Page() { const [entries,config,initialLocale]=await Promise.all([getPublicEntries('place'),getPublicSiteConfig(),getRequestLocale()]); return <DirectoryPage entries={entries} type="place" title={{ fr: 'Lieux à visiter', en: 'Places to visit' }} navigation={config.navigation} initialLocale={initialLocale}/>; }
