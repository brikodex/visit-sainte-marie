import type { Metadata } from 'next';
import { Catalogue } from '../../components/guide';
export const metadata: Metadata = { title: 'Catalogue', alternates: { canonical: '/catalogue' } };
export default async function Page({searchParams}:{searchParams:Promise<{type?:string;q?:string}>}) { const params=await searchParams; return <Catalogue initialType={params.type||''} initialQuery={params.q||''}/>; }
