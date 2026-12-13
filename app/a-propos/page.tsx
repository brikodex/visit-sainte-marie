import type { Metadata } from 'next';
import { ContentNoticePage } from '../../components/guide';
export const metadata: Metadata = { title: 'A Propos', robots: { index: false, follow: true } };
export default function Page() { return <ContentNoticePage slug="a-propos"/>; }
