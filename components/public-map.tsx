'use client';

import Link from 'next/link';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { MapPin } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';
import type { Entry, Locale } from '../lib/catalog';

type LeafletProps = Record<string, unknown> & { children?: ReactNode };
const TypedMapContainer = MapContainer as unknown as ComponentType<LeafletProps>;
const TypedTileLayer = TileLayer as unknown as ComponentType<LeafletProps>;
const TypedCircleMarker = CircleMarker as unknown as ComponentType<LeafletProps>;
const TypedPopup = Popup as unknown as ComponentType<LeafletProps>;

function localizedPath(path: string, locale: Locale) { return `/${locale}${path === '/' ? '/' : path}`; }

export function PublicMap({ entries, locale = 'fr' }: { entries: Entry[]; locale?: Locale }) {
  const points = entries.filter((item) => typeof item.location.latitude === 'number' && typeof item.location.longitude === 'number');
  if (!points.length) return <main className="qr-directory qr-map-page"><p className="qr-eyebrow">Sainte-Marie · Madagascar</p><h1>{locale === 'fr' ? 'Carte de l’île' : 'Island map'}</h1><p className="qr-directory-intro">{locale === 'fr' ? 'Seuls les lieux avec des coordonnées confirmées apparaissent sur cette carte.' : 'Only places with confirmed coordinates appear on this map.'}</p><p className="qr-empty">{locale === 'fr' ? 'Les fiches publiées ne contiennent pas encore de coordonnées vérifiées.' : 'Published listings do not yet have verified coordinates.'}</p></main>;
  const first = points[0];
  const center: [number, number] = [first.location.latitude!, first.location.longitude!];
  return <main className="qr-directory qr-map-page"><p className="qr-eyebrow">Sainte-Marie · Madagascar</p><h1>{locale === 'fr' ? 'Carte de l’île' : 'Island map'}</h1><p className="qr-directory-intro">{locale === 'fr' ? 'Seuls les lieux avec des coordonnées confirmées apparaissent sur cette carte.' : 'Only places with confirmed coordinates appear on this map.'}</p><div className="qr-map-layout"><div className="qr-map"><TypedMapContainer center={center} zoom={11} scrollWheelZoom={false}><TypedTileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>{points.map((point) => <TypedCircleMarker key={point.id} center={[point.location.latitude!, point.location.longitude!]} radius={8} pathOptions={{ color: '#087f8c', fillColor: '#20b8b0', fillOpacity: .85 }}><TypedPopup><strong>{point.name[locale] || point.name.fr}</strong><br/><Link href={localizedPath(`/fiche/${point.slug}`, locale)}>{locale === 'fr' ? 'Voir la fiche' : 'View details'}</Link></TypedPopup></TypedCircleMarker>)}</TypedMapContainer></div><ul className="qr-map-list">{points.map((point) => <li key={point.id}><MapPin size={15}/><Link href={localizedPath(`/fiche/${point.slug}`, locale)}>{point.name[locale] || point.name.fr}</Link></li>)}</ul></div></main>;
}
