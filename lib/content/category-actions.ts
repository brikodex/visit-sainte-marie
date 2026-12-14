'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireAdmin } from '../auth/admin';

const inputSchema = z.object({ id: z.string().uuid().optional(), slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/), type: z.enum(['place','experience','accommodation','restaurant','provider','guide','circuit','event','article']), nameFr: z.string().trim().min(2).max(80), nameEn: z.string().trim().min(2).max(80), active: z.boolean(), sortOrder: z.number().int().min(0) });
export type CategoryInput = z.infer<typeof inputSchema>;

export async function saveCategory(raw: unknown) {
  const parsed = inputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false as const, error: 'Vérifiez le slug et les libellés FR/EN.' };
  try {
    const { supabase } = await requireAdmin(['publisher','super_admin']);
    const item = parsed.data;
    const { error } = await supabase.from('categories').upsert({ id: item.id, slug: item.slug, type: item.type, name_fr: item.nameFr, name_en: item.nameEn, active: item.active, sort_order: item.sortOrder }, { onConflict: 'slug' });
    if (error) return { ok: false as const, error: error.message };
    revalidatePath('/admin/categories');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Enregistrement impossible.' }; }
}

export async function deleteCategory(id: string) {
  try {
    const { supabase } = await requireAdmin(['super_admin']);
    const { data: category } = await supabase.from('categories').select('slug').eq('id', id).maybeSingle();
    if (!category) return { ok: false as const, error: 'Catégorie introuvable.' };
    const { count } = await supabase.from('tourist_contents').select('*', { count: 'exact', head: true }).eq('category_slug', category.slug);
    if (count) return { ok: false as const, error: 'Cette catégorie est encore utilisée par des fiches.' };
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) return { ok: false as const, error: error.message };
    revalidatePath('/admin/categories');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Suppression impossible.' }; }
}
