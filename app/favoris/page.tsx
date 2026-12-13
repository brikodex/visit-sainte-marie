import type { Metadata } from 'next';
import { Favourites } from '../../components/guide';
export const metadata: Metadata = { title: 'Favoris', robots: { index: false, follow: false } };
export default function Page(){return <Favourites/>;}
