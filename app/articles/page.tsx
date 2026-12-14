import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Articles | Visit Sainte-Marie', robots: { index: false, follow: true } };
export default async function Page(){const [entries,config,locale]=await Promise.all([getPublicEntries('article'),getPublicSiteConfig(),getRequestLocale()]);return <DirectoryPage entries={entries} type="article" title={{fr:'Articles et conseils',en:'Stories and guides'}} navigation={config.navigation} initialLocale={locale}/>;}
