import { PublicHeader, PublicFooter } from '../../components/public-site';
import { ClientMap } from '../../components/map/client-map';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const dynamic = 'force-dynamic';
export default async function Page(){const [entries,config,locale]=await Promise.all([getPublicEntries(),getPublicSiteConfig(),getRequestLocale()]);return <><PublicHeader initialLocale={locale} navigation={config.navigation}/><ClientMap entries={entries} locale={locale}/><PublicFooter locale={locale}/></>;}
