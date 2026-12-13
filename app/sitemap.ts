import type { MetadataRoute } from 'next';
import { publicEntries } from '../lib/catalog';
const base=process.env.NEXT_PUBLIC_SITE_URL || 'https://visit-sainte-marie.example';
export default function sitemap():MetadataRoute.Sitemap{return [{url:base,lastModified:new Date(),changeFrequency:'weekly',priority:1},{url:`${base}/catalogue`,changeFrequency:'weekly',priority:.8},{url:`${base}/carte`,changeFrequency:'monthly',priority:.6},...publicEntries.map(item=>({url:`${base}/fiche/${item.slug}`,changeFrequency:'monthly' as const,priority:.7}))];}
