import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { MediaUpload } from '../../../components/admin/media-upload';
import { MediaReview } from '../../../components/admin/media-review';
import { requireAdmin } from '../../../lib/auth/admin';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { supabase, profile, user } = await requireAdmin();
  const { data } = await supabase.from('media_assets').select('*').order('created_at', { ascending: false });
  const media = await Promise.all((data ?? []).map(async (item) => {
    const { data: signed } = await supabase.storage.from('visitor-media').createSignedUrl(item.storage_path, 60 * 15);
    return { ...item, preview: signed?.signedUrl ?? null };
  }));
  const canReview = profile.role === 'publisher' || profile.role === 'super_admin';
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Médiathèque</h1><p className="admin-subtitle">Les images restent en brouillon tant que leur provenance, leur texte alternatif et leurs droits ne sont pas confirmés.</p><MediaUpload/><div className="admin-media-grid">{media.map((item) => <MediaReview key={item.id} item={item} canReview={canReview}/>)}</div>{!media.length && <section className="admin-panel"><p>Aucune image n’a encore été téléversée.</p></section>}</main></>;
}
