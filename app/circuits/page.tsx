import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Circuits | Visit Sainte-Marie', robots: { index: false, follow: true } };
export default async function Page(){const [entries,config,locale]=await Promise.all([getPublicEntries('circuit'),getPublicSiteConfig(),getRequestLocale()]);return <DirectoryPage entries={entries} type="circuit" title={{fr:'Circuits de découverte',en:'Discovery routes'}} navigation={config.navigation} initialLocale={locale}/>;}
