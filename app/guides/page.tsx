import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'Guides', alternates: { canonical: '/guides' }, robots: { index: false, follow: true } };
export default function Page() { return <Catalogue initialType="provider"/>; }
