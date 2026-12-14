import { notFound } from 'next/navigation';
import { AdminNav } from '../../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../../components/admin/admin-topbar';
import { AdminEditor } from '../../../../components/admin/admin-editor';
import { PublishButton } from '../../../../components/admin/publish-button';
import { requireAdmin } from '../../../../lib/auth/admin';

export const dynamic = 'force-dynamic';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, user, profile } = await requireAdmin();
  const [{ data }, { data: media }] = await Promise.all([
    supabase.from('tourist_contents').select('*,content_translations(*),content_sources(source_url),content_media(media_id,role)').eq('id', id).maybeSingle(),
    supabase.from('media_assets').select('id,file_name').eq('status','published').eq('rights_status','authorized').order('file_name'),
  ]);
  if (!data) notFound();
  const translations = data.content_translations as Array<{ locale: string; name: string; summary: string; description_html: string; seo_title: string | null; seo_description: string | null }>;
  const fr = translations.find((item) => item.locale === 'fr');
  const en = translations.find((item) => item.locale === 'en');
  const sourceUrl = (data.content_sources as Array<{ source_url: string }>)[0]?.source_url ?? '';
  const relation = (data.content_media as Array<{media_id:string;role:string}>).find((item)=>item.role==='cover');
  const initial = { slug: data.slug, type: data.type, status: data.status === 'published' ? 'approved' as const : data.status, coverMediaId: relation?.media_id ?? '', featured: data.featured, categorySlug: data.category_slug ?? '', zone: data.zone ?? '', address: data.address ?? '', latitude: data.latitude, longitude: data.longitude, sourceUrl, nameFr: fr?.name ?? '', summaryFr: fr?.summary ?? '', descriptionFr: fr?.description_html ?? '', seoTitleFr: fr?.seo_title ?? '', seoDescriptionFr: fr?.seo_description ?? '', nameEn: en?.name ?? '', summaryEn: en?.summary ?? '', descriptionEn: en?.description_html ?? '', seoTitleEn: en?.seo_title ?? '', seoDescriptionEn: en?.seo_description ?? '', phone: String(data.contact?.phone ?? ''), whatsapp: String(data.contact?.whatsapp ?? ''), email: String(data.contact?.email ?? ''), website: String(data.contact?.website ?? '') };
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><div className="admin-page-heading"><div><h1 className="admin-heading">Modifier la fiche</h1><p className="admin-subtitle">État actuel : {data.status}</p></div>{data.status !== 'published' && profile.role !== 'editor' && <PublishButton id={id}/>}</div><AdminEditor id={id} role={profile.role} initial={initial} mediaOptions={media ?? []}/></main></>;
}
