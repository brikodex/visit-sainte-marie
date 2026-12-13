import type { Metadata } from 'next';
import { ContentNoticePage } from '../../components/guide';
export const metadata: Metadata = { title: 'Informations Pratiques', robots: { index: false, follow: true } };
export default function Page() { return <ContentNoticePage slug="informations-pratiques"/>; }
