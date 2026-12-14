'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { contentInputSchema } from './schema';
import { requireAdmin } from '../auth/admin';

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

async function writeActivity(supabase: Awaited<ReturnType<typeof requireAdmin>>['supabase'], actorId: string, action: string, id: string, details: Record<string, unknown> = {}) {
  await supabase.from('activity_logs').insert({ actor_id: actorId, action, object_type: 'tourist_content', object_id: id, details });
}

export async function saveContent(raw: unknown): Promise<ActionResult> {
  const parsed = contentInputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid content.' };
  const input = parsed.data;
  try {
    const { supabase, user, profile } = await requireAdmin();
    const status = profile.role === 'editor' ? (input.status === 'in_review' ? 'in_review' : 'draft') : input.status;
    const record = {
      slug: input.slug,
      type: input.type,
      category_slug: input.categorySlug || null,
      status,
      featured: input.featured,
      zone: input.zone || null,
      address: input.address || null,
      latitude: input.latitude ?? null,
      longitude: input.longitude ?? null,
      contact: { phone: input.phone, whatsapp: input.whatsapp, email: input.email, website: input.website },
      updated_by: user.id,
      updated_at: new Date().toISOString(),
    };
    const result = input.id
      ? await supabase.from('tourist_contents').update(record).eq('id', input.id).select('id').single()
      : await supabase.from('tourist_contents').insert({ ...record, created_by: user.id }).select('id').single();
    if (result.error || !result.data) return { ok: false, error: result.error?.message ?? 'Could not save content.' };
    const id = result.data.id as string;
    const translations = [
      { content_id: id, locale: 'fr', name: input.nameFr, summary: input.summaryFr, description_html: input.descriptionFr, seo_title: input.seoTitleFr || null, seo_description: input.seoDescriptionFr || null, updated_by: user.id, translation_status: status === 'approved' ? 'approved' : 'draft' },
      ...(input.nameEn.trim() ? [{ content_id: id, locale: 'en', name: input.nameEn, summary: input.summaryEn, description_html: input.descriptionEn, seo_title: input.seoTitleEn || null, seo_description: input.seoDescriptionEn || null, updated_by: user.id, translation_status: status === 'approved' ? 'approved' : 'draft' }] : []),
    ];
    const translationResult = await supabase.from('content_translations').upsert(translations, { onConflict: 'content_id,locale' });
    if (translationResult.error) return { ok: false, error: translationResult.error.message };
    const sourceResult = await supabase.from('content_sources').delete().eq('content_id', id);
    if (sourceResult.error) return { ok: false, error: sourceResult.error.message };
    const sourceInsert = await supabase.from('content_sources').insert({ content_id: id, source_url: input.sourceUrl, collected_at: new Date().toISOString().slice(0, 10) });
    if (sourceInsert.error) return { ok: false, error: sourceInsert.error.message };
    if (input.coverMediaId) {
      const { data: cover } = await supabase.from('media_assets').select('id,status,rights_status').eq('id', input.coverMediaId).maybeSingle();
      if (!cover || cover.status !== 'published' || cover.rights_status !== 'authorized') return { ok: false, error: 'Choisissez une image approuvée avec des droits autorisés.' };
    }
    const oldCover = await supabase.from('content_media').delete().eq('content_id', id).eq('role', 'cover');
    if (oldCover.error) return { ok: false, error: oldCover.error.message };
    if (input.coverMediaId) {
      const { error: coverError } = await supabase.from('content_media').insert({ content_id: id, media_id: input.coverMediaId, role: 'cover', sort_order: 0 });
      if (coverError) return { ok: false, error: coverError.message };
    }
    await writeActivity(supabase, user.id, input.id ? 'updated' : 'created', id, { slug: input.slug, status });
    revalidatePath('/admin');
    revalidatePath('/admin/contenus');
    revalidatePath(`/admin/contenus/${id}`);
    revalidateTag('public-content');
    return { ok: true, id };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unexpected save error.' };
  }
}

export async function publishContent(id: string): Promise<ActionResult> {
  try {
    const { supabase, user, profile } = await requireAdmin(['publisher','super_admin']);
    const { data: content, error } = await supabase.from('tourist_contents').select('id,slug,content_translations(locale,name,translation_status),content_sources(source_url),content_media(media_assets(status,rights_status))').eq('id', id).single();
    if (error || !content) return { ok: false, error: 'Content was not found.' };
    const translations = content.content_translations as Array<{ locale: string; name: string; translation_status: string }>;
    if (!translations.some((item) => item.locale === 'fr' && item.name.trim() && item.translation_status === 'approved')) return { ok: false, error: 'An approved French title is required before publication.' };
    if (!translations.some((item) => item.locale === 'en' && item.name.trim() && item.translation_status === 'approved')) return { ok: false, error: 'An approved English title is required before publication.' };
    if (!(content.content_sources as Array<{ source_url: string }>).length) return { ok: false, error: 'A source URL is required before publication.' };
    const media = content.content_media as unknown as Array<{ media_assets: { status: string; rights_status: string } | null }>;
    if (media.some((item) => item.media_assets && (item.media_assets.status !== 'published' || item.media_assets.rights_status !== 'authorized'))) return { ok: false, error: 'Every attached image must be approved and authorized before publication.' };
    const result = await supabase.from('tourist_contents').update({ status: 'published', published_at: new Date().toISOString(), updated_by: user.id }).eq('id', id);
    if (result.error) return { ok: false, error: result.error.message };
    await writeActivity(supabase, user.id, 'published', id, { slug: content.slug, byRole: profile.role });
    revalidateTag('public-content');
    revalidatePath('/');
    revalidatePath('/lieux');
    revalidatePath('/experiences');
    revalidatePath('/restaurants');
    revalidatePath('/hebergements');
    revalidatePath('/sitemap.xml');
    return { ok: true, id };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unexpected publish error.' };
  }
}

export async function deleteContent(id: string): Promise<ActionResult> {
  try {
    const { supabase, user } = await requireAdmin(['super_admin']);
    const { error } = await supabase.from('tourist_contents').delete().eq('id', id);
    if (error) return { ok: false, error: error.message };
    await writeActivity(supabase, user.id, 'deleted', id);
    revalidatePath('/admin/contenus');
    revalidateTag('public-content');
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Unexpected delete error.' };
  }
}
