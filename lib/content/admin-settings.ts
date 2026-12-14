'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireAdmin } from '../auth/admin';

export async function saveSiteSetting(key: string, value: unknown) {
  const safeKey = z.enum(['public_site','homepage_copy']).safeParse(key);
  if (!safeKey.success) return { ok: false as const, error: 'Paramètre inconnu.' };
  const parsed = z.record(z.string(), z.unknown()).safeParse(value);
  if (!parsed.success) return { ok: false as const, error: 'Valeur de paramètres invalide.' };
  try {
    const { supabase, user } = await requireAdmin(['super_admin']);
    const { error } = await supabase.from('site_settings').upsert({ key: safeKey.data, value: parsed.data, updated_by: user.id, updated_at: new Date().toISOString() });
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: user.id, action: 'settings_updated', object_type: 'site_setting', object_id: key });
    revalidatePath('/');
    revalidatePath('/admin/parametres');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Enregistrement impossible.' }; }
}

export async function saveNavigation(items: Array<{ id?: string; locale: 'fr' | 'en'; label: string; href: string; sort_order: number; enabled: boolean }>) {
  try {
    const { supabase, user } = await requireAdmin(['super_admin','publisher']);
    const schema = z.array(z.object({ id: z.string().uuid().optional(), locale: z.enum(['fr','en']), label: z.string().min(1).max(80), href: z.string().startsWith('/').max(240), sort_order: z.number().int().min(0), enabled: z.boolean() }));
    const parsed = schema.safeParse(items);
    if (!parsed.success) return { ok: false as const, error: 'Vérifiez le libellé et le lien interne de chaque entrée.' };
    const { error } = await supabase.from('navigation_items').upsert(parsed.data, { onConflict: 'id' });
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: user.id, action: 'navigation_updated', object_type: 'navigation_menu' });
    revalidatePath('/');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Enregistrement impossible.' }; }
}

export async function saveHomepageSections(items: Array<{ id?: string; slug: string; enabled: boolean; sort_order: number; settings: Record<string, unknown> }>) {
  try {
    const { supabase, user } = await requireAdmin(['super_admin','publisher']);
    const schema = z.array(z.object({ id: z.string().uuid().optional(), slug: z.string().min(1).max(80), enabled: z.boolean(), sort_order: z.number().int().min(0), settings: z.record(z.string(), z.unknown()) }));
    const parsed = schema.safeParse(items);
    if (!parsed.success) return { ok: false as const, error: 'Vérifiez la configuration des sections.' };
    const { error } = await supabase.from('homepage_sections').upsert(parsed.data, { onConflict: 'slug' });
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: user.id, action: 'homepage_updated', object_type: 'homepage' });
    revalidatePath('/');
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Enregistrement impossible.' }; }
}
