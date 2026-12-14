import { InviteForm } from '../../../components/admin/invite-form';
import { RoleSelect } from '../../../components/admin/role-select';
import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { requireAdmin } from '../../../lib/auth/admin';
import { createSupabaseAdminClient } from '../../../lib/supabase/admin';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { user, profile, supabase } = await requireAdmin(['super_admin']);
  let profiles: Array<{ id: string; role: string; display_name: string | null; email?: string }> = [];
  let setupError = '';
  try {
    const admin = createSupabaseAdminClient();
    const [{ data: rows }, { data: users }] = await Promise.all([admin.from('profiles').select('id,role,display_name').order('created_at'), admin.auth.admin.listUsers({ perPage: 200 })]);
    profiles = (rows ?? []).map((row) => ({ ...row, email: users.users.find((account) => account.id === row.id)?.email ?? '' }));
  } catch (error) { setupError = error instanceof Error ? error.message : 'Configuration service admin requise.'; }
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Utilisateurs</h1><p className="admin-subtitle">Invitez les membres de l’équipe et attribuez leurs permissions.</p>{setupError ? <p className="admin-alert">{setupError}</p> : <><section className="admin-panel"><h2>Inviter un membre</h2><InviteForm/></section><section className="admin-panel"><h2>Comptes existants</h2>{profiles.map((item) => <div className="admin-user-row" key={item.id}><span>{item.email || item.display_name || item.id}</span><span>{item.role}</span>{item.id === user.id ? <span>Vous-même</span> : <RoleSelect userId={item.id} role={item.role}/>}</div>)}{!profiles.length && <p>Aucun profil.</p>}</section></>}</main></>;
}
