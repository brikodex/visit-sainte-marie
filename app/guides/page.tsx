import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Guides | Visit Sainte-Marie', robots: { index: false, follow: true } };
export default async function Page(){const [entries,config,locale]=await Promise.all([getPublicEntries('guide'),getPublicSiteConfig(),getRequestLocale()]);return <DirectoryPage entries={entries} type="guide" title={{fr:'Guides locaux',en:'Local guides'}} navigation={config.navigation} initialLocale={locale}/>;}
