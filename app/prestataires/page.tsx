import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'Prestataires', alternates: { canonical: '/prestataires' }, robots: { index: false, follow: true } };
export default function Page() { return <Catalogue initialType="provider"/>; }
