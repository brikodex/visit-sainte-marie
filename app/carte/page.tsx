import type { Metadata } from 'next';
import { MapPage } from '../../components/guide';
export const metadata: Metadata = { title: 'La carte', alternates: { canonical: '/carte' } };
export default function Page(){return <MapPage/>;}
