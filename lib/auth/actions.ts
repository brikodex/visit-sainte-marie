'use server';

import { z } from 'zod';
import { requireAdmin } from './admin';
import { createSupabaseAdminClient } from '../supabase/admin';

const inviteSchema = z.object({ email: z.string().email(), role: z.enum(['editor','publisher']) });

export async function inviteAdminUser(input: unknown) {
  const parsed = inviteSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: 'Saisissez une adresse e-mail valide.' };
  try {
    const { user: actor, supabase } = await requireAdmin(['super_admin']);
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.auth.admin.inviteUserByEmail(parsed.data.email, { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}/admin/login` });
    if (error || !data.user) return { ok: false as const, error: error?.message ?? 'Invitation non créée.' };
    const profile = await admin.from('profiles').upsert({ id: data.user.id, role: parsed.data.role }).select('id').single();
    if (profile.error) return { ok: false as const, error: profile.error.message };
    await supabase.from('activity_logs').insert({ actor_id: actor.id, action: 'invited', object_type: 'profile', object_id: data.user.id, details: { email: parsed.data.email, role: parsed.data.role } });
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Invitation échouée.' }; }
}

export async function changeAdminRole(userId: string, role: 'editor' | 'publisher') {
  try {
    const { user: actor, supabase } = await requireAdmin(['super_admin']);
    const admin = createSupabaseAdminClient();
    const { error } = await admin.from('profiles').update({ role, updated_at: new Date().toISOString() }).eq('id', userId);
    if (error) return { ok: false as const, error: error.message };
    await supabase.from('activity_logs').insert({ actor_id: actor.id, action: 'role_changed', object_type: 'profile', object_id: userId, details: { role } });
    return { ok: true as const };
  } catch (error) { return { ok: false as const, error: error instanceof Error ? error.message : 'Modification échouée.' }; }
}
