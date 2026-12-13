import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'Lieux ? visiter', alternates: { canonical: '/lieux' }, robots: { index: false, follow: true } };
export default function Page() { return <Catalogue initialType="place"/>; }
