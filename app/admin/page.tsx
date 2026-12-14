import Link from 'next/link';
import { AdminNav } from '../../components/admin/admin-nav';
import { AdminTopbar } from '../../components/admin/admin-topbar';
import { requireAdmin } from '../../lib/auth/admin';
import { getAdminCounts } from '../../lib/content/public';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { supabase, profile, user } = await requireAdmin();
  const counts = await getAdminCounts(supabase);
  const { data: logs } = await supabase.from('activity_logs').select('action,object_type,created_at').order('created_at', { ascending: false }).limit(8);
  const stats = [['Fiches publiées', counts.published], ['Brouillons', counts.drafts], ['À relire', counts.review], ['Médias', counts.media]];
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Espace éditorial</h1><p className="admin-subtitle">Gérez les informations touristiques, les traductions et les photos publiées sur Visit Sainte-Marie.</p><div className="admin-grid">{stats.map(([label, value]) => <article className="admin-stat" key={String(label)}><span>{label}</span><strong>{value}</strong></article>)}</div><section className="admin-panel"><h2>Contenus</h2><p>Les chiffres affichés proviennent directement de Supabase.</p><Link className="admin-primary" href="/admin/contenus">Ouvrir les contenus</Link> <Link className="admin-secondary" href="/admin/contenus/nouveau">Créer une fiche</Link></section><section className="admin-panel"><h2>Activité récente</h2>{logs?.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Action</th><th>Type</th><th>Date</th></tr></thead><tbody>{logs.map((log, index) => <tr key={`${log.created_at}-${index}`}><td>{log.action}</td><td>{log.object_type}</td><td>{new Date(log.created_at).toLocaleString('fr-FR')}</td></tr>)}</tbody></table></div> : <p>Aucune activité enregistrée pour le moment.</p>}</section></main></>;
}
