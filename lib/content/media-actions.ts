'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { requireAdmin } from '../auth/admin';

export async function approveMedia(input: { id: string; credit: string; altFr: string; altEn: string; sourceUrl: string; authorized: boolean }) {
  try {
    const { supabase, user } = await requireAdmin(['publisher','super_admin']);
    if (!input.authorized) return { ok: false as const, error: 'Confirmez les droits avant de publier cette image.' };
    const { error } = await supabase.from('media_assets').update({ credit: input.credit || null, alt_fr: input.altFr, alt_en: input.altEn, source_url: input.sourceUrl, rights_status: 'authorized', status: 'published' }).eq('id', input.id);
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: user.id, action: 'media_approved', object_type: 'media_asset', object_id: input.id, details: { rights_status: 'authorized' } });
    revalidatePath('/admin/medias');
    revalidateTag('public-content');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Approval failed.' }; }
}

export async function rejectMedia(id: string) {
  try {
    const { supabase, user } = await requireAdmin(['publisher','super_admin']);
    const { error } = await supabase.from('media_assets').update({ rights_status: 'rejected', status: 'archived' }).eq('id', id);
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: user.id, action: 'media_rejected', object_type: 'media_asset', object_id: id });
    revalidatePath('/admin/medias');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Rejection failed.' }; }
}
