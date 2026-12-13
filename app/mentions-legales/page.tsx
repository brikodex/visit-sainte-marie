import type { Metadata } from 'next';
import { ContentNoticePage } from '../../components/guide';
export const metadata: Metadata = { title: 'Mentions Legales', robots: { index: false, follow: true } };
export default function Page() { return <ContentNoticePage slug="mentions-legales"/>; }
