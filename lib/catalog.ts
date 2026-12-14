import data from '../data/catalog.json';

export type Locale = 'fr' | 'en';
export type Entry = (typeof data)[number];
export const entries = data as Entry[];
// OTSM destination and experience pages supply visitor facing editorial content.
// Service listings remain private until their practical details are verified.
export const publicEntries = entries.filter(item => (item.type === 'place' || item.type === 'experience') && item.status === 'published' && item.verification?.status === 'verified');
export const kinds = ['place', 'experience', 'accommodation', 'restaurant', 'provider'] as const;
export function localized(value: { fr: string; en: string }, locale: Locale) {
  return locale === 'en' && value.en ? value.en : value.fr;
}
export function kindName(type: string, locale: Locale) {
  const fr: Record<string, string> = { place: 'Lieu à découvrir', experience: 'Expérience', accommodation: 'Hébergement', restaurant: 'Restaurant', provider: 'Prestataire' };
  const en: Record<string, string> = { place: 'Place to discover', experience: 'Experience', accommodation: 'Stay', restaurant: 'Restaurant', provider: 'Local expert' };
  return (locale === 'fr' ? fr : en)[type] || type;
}
export function imageFor(entry: Entry) { return (entry.media as { cover?: string }).cover || null; }
export function authorizedImageFor(entry: Entry) {
  const image = imageFor(entry);
  return entry.verification.imageRightsStatus === 'authorized' && image?.startsWith('/images/') ? image : null;
}
