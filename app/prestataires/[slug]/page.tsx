import { redirect } from 'next/navigation';
import { getRequestLocale } from '../../../lib/i18n/locale';
export default async function Page({params}:{params:Promise<{slug:string}>}) { const [{slug},locale]=await Promise.all([params,getRequestLocale()]); redirect(`/${locale}/fiche/${slug}`); }
