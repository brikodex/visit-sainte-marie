import type { Metadata, Viewport } from 'next';
import { RouteAnnouncer } from '../components/route-announcer';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://visit-sainte-marie.example'),
  title: { default: 'Visit Sainte-Marie — Une île à vivre', template: '%s — Visit Sainte-Marie' },
  description: 'Découvrez les lieux, les expériences et les adresses de l’île Sainte-Marie, Nosy Boraha, Madagascar.',
  openGraph: { type: 'website', locale: 'fr_MG', title: 'Visit Sainte-Marie', description: 'Sainte-Marie, une île à vivre.' },
  manifest: '/manifest.json',
  robots: { index: true, follow: true },
  icons: { icon: '/icon.svg' }
};
export const viewport: Viewport = { themeColor: '#113e39', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><RouteAnnouncer/>{children}</body></html>;
}
