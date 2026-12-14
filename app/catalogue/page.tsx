import type { Metadata } from 'next';
import { DirectoryPage } from '../../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../../lib/content/public';
import { getRequestLocale } from '../../lib/i18n/locale';
export const metadata: Metadata = { title: 'Annuaire | Visit Sainte-Marie', alternates: { canonical: '/fr/catalogue', languages: { fr: '/fr/catalogue', en: '/en/catalogue' } } };
const titles: Record<string, { fr: string; en: string }> = { place: { fr: 'Lieux à visiter', en: 'Places to visit' }, experience: { fr: 'Expériences à vivre', en: 'Things to do' }, accommodation: { fr: 'Où dormir', en: 'Where to stay' }, restaurant: { fr: 'Où manger', en: 'Where to eat' }, provider: { fr: 'Prestataires', en: 'Local services' } };
export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) { const { type = '' } = await searchParams; const valid = ['place','experience','accommodation','restaurant','provider'].includes(type) ? type : undefined; const [entries,config,initialLocale]=await Promise.all([getPublicEntries(valid),getPublicSiteConfig(),getRequestLocale()]); return <DirectoryPage entries={entries} type={valid ?? ''} title={titles[valid ?? 'place']} navigation={config.navigation} initialLocale={initialLocale}/>; }
