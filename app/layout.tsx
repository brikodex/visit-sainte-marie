import type { Metadata, Viewport } from 'next';
import { RouteAnnouncer } from '../components/route-announcer';
import './globals.css';
import './qr.css';
import './qr-theme.css';
import 'leaflet/dist/leaflet.css';
import { getRequestLocale } from '../lib/i18n/locale';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://visit-sainte-marie.vercel.app'),
  title: { default: 'Visit Sainte-Marie — Une île à vivre', template: '%s — Visit Sainte-Marie' },
  description: 'Découvrez les lieux et expériences de l’île Sainte-Marie, Nosy Boraha, Madagascar.',
  openGraph: { type: 'website', locale: 'fr_MG', title: 'Visit Sainte-Marie', description: 'Sainte-Marie, une île à vivre.' },
  manifest: '/manifest.json', robots: { index: true, follow: true }, icons: { icon: '/icon.svg' }
};
export const viewport: Viewport = { themeColor: '#f4f2ec', width: 'device-width', initialScale: 1 };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getRequestLocale();
  return <html lang={locale}><body><RouteAnnouncer/>{children}</body></html>;
}
