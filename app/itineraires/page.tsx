import { redirect } from 'next/navigation';
import { getRequestLocale } from '../../lib/i18n/locale';
export default async function Page(){const locale=await getRequestLocale();redirect(`/${locale}/circuits`);}
