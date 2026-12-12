import type { MetadataRoute } from 'next';
import { entries } from '../lib/catalog';
const base='https://visit-sainte-marie.example';
export default function sitemap():MetadataRoute.Sitemap{return [{url:base,lastModified:new Date(),changeFrequency:'weekly',priority:1},{url:`${base}/catalogue`,changeFrequency:'weekly',priority:.8},{url:`${base}/carte`,changeFrequency:'monthly',priority:.6},...entries.filter(x=>x.status==='published'||x.status==='to_review').map(item=>({url:`${base}/fiche/${item.slug}`,changeFrequency:'monthly' as const,priority:.7}))];}
