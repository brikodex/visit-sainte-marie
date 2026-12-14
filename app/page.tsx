import type { Metadata } from 'next';
import { HomeDirectory } from '../components/public-site';
import { getPublicEntries, getPublicSiteConfig } from '../lib/content/public';
import { supabaseConfigured } from '../lib/supabase/env';
import { getRequestLocale } from '../lib/i18n/locale';
export const metadata: Metadata = { title: 'Que voir à Sainte-Marie ? | Visit Sainte-Marie', description: 'Annuaire des lieux à visiter et des expériences à découvrir à Sainte-Marie, Nosy Boraha.', alternates: { canonical: '/fr/', languages: { fr: '/fr/', en: '/en/' } } };
export default async function Page() { const [entries, config, initialLocale] = await Promise.all([getPublicEntries(), getPublicSiteConfig(), getRequestLocale()]); return <HomeDirectory entries={entries} configured={supabaseConfigured()} navigation={config.navigation} sections={config.sections} copy={config.copy} initialLocale={initialLocale}/>; }
