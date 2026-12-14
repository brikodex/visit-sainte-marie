import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Expériences | Visit Sainte-Marie', alternates: { canonical: '/fr/experiences', languages: { fr: '/fr/experiences', en: '/en/experiences' } } };
export default async function Page() { const [entries,config,initialLocale]=await Promise.all([getPublicEntries('experience'),getPublicSiteConfig(),getRequestLocale()]); return <DirectoryPage entries={entries} type="experience" title={{ fr: 'Expériences à vivre', en: 'Things to do' }} navigation={config.navigation} initialLocale={initialLocale}/>; }
