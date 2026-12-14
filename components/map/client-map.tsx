'use client';

import dynamic from 'next/dynamic';
import type { Entry, Locale } from '../../lib/catalog';

const PublicMap = dynamic(() => import('../public-map').then((module) => module.PublicMap), {
  ssr: false,
  loading: () => <main className="qr-directory"><p role="status">Loading map...</p></main>,
});

export function ClientMap({ entries, locale }: { entries: Entry[]; locale: Locale }) {
  return <PublicMap entries={entries} locale={locale}/>;
}
