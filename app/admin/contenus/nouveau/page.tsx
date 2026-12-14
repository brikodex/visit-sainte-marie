import { AdminNav } from '../../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../../components/admin/admin-topbar';
import { AdminEditor } from '../../../../components/admin/admin-editor';
import { requireAdmin } from '../../../../lib/auth/admin';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { user, profile, supabase } = await requireAdmin();
  const { data: media } = await supabase.from('media_assets').select('id,file_name').eq('status','published').eq('rights_status','authorized').order('file_name');
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Nouvelle fiche</h1><p className="admin-subtitle">Renseignez uniquement les informations vérifiées et ajoutez leur source.</p><AdminEditor role={profile.role} mediaOptions={media ?? []}/></main></>;
}
