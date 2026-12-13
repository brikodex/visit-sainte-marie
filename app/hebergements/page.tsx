import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'H?bergements', alternates: { canonical: '/hebergements' }, robots: { index: false, follow: true } };
export default function Page() { return <Catalogue initialType="accommodation"/>; }
