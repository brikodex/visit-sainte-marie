import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'Exp?riences', alternates: { canonical: '/experiences' }, robots: { index: false, follow: true } };
export default function Page() { return <Catalogue initialType="experience"/>; }
