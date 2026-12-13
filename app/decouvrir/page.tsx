import type { Metadata } from 'next';
import { ContentNoticePage } from '../../components/guide';
export const metadata: Metadata = { title: 'Decouvrir', robots: { index: false, follow: true } };
export default function Page() { return <ContentNoticePage slug="decouvrir"/>; }
