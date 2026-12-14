import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Restaurants | Visit Sainte-Marie', alternates: { canonical: '/fr/restaurants', languages: { fr: '/fr/restaurants', en: '/en/restaurants' } } };
export default async function Page() { const [entries,config,initialLocale]=await Promise.all([getPublicEntries('restaurant'),getPublicSiteConfig(),getRequestLocale()]); return <DirectoryPage entries={entries} type="restaurant" title={{ fr: 'Où manger', en: 'Where to eat' }} navigation={config.navigation} initialLocale={initialLocale}/>; }
