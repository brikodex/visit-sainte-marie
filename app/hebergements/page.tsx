import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Hébergements | Visit Sainte-Marie', alternates: { canonical: '/fr/hebergements', languages: { fr: '/fr/hebergements', en: '/en/hebergements' } } };
export default async function Page() { const [entries,config,initialLocale]=await Promise.all([getPublicEntries('accommodation'),getPublicSiteConfig(),getRequestLocale()]); return <DirectoryPage entries={entries} type="accommodation" title={{ fr: 'Où dormir', en: 'Where to stay' }} navigation={config.navigation} initialLocale={initialLocale}/>; }
