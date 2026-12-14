import 'server-only';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '../supabase/server';

export type AdminRole = 'super_admin' | 'publisher' | 'editor';

export async function requireAdmin(roles: AdminRole[] = ['super_admin', 'publisher', 'editor']) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect('/admin/login?setup=required');
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/admin/login');
  const { data: profile } = await supabase.from('profiles').select('display_name,role').eq('id', user.id).maybeSingle();
  if (!profile || !roles.includes(profile.role as AdminRole)) redirect('/admin/login?access=denied');
  return { supabase, user, profile: { ...profile, role: profile.role as AdminRole } };
}
