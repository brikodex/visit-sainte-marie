import { headers } from 'next/headers';
import type { Locale } from '../catalog';

export async function getRequestLocale(): Promise<Locale> {
  const requestHeaders = await headers();
  return requestHeaders.get('x-visit-locale') === 'en' ? 'en' : 'fr';
}
