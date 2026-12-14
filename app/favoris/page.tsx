import { FavouritesDirectory } from '../../components/public-site';
import { getPublicEntries } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const dynamic = 'force-dynamic';
export default async function Page(){const [entries,locale]=await Promise.all([getPublicEntries(),getRequestLocale()]);return <FavouritesDirectory entries={entries} initialLocale={locale}/>;}
