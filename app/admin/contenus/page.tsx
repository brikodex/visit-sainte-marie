import Link from 'next/link';
import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { requireAdmin } from '../../../lib/auth/admin';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { supabase, profile, user } = await requireAdmin();
  const { data } = await supabase.from('tourist_contents').select('id,slug,type,status,zone,updated_at,content_translations(locale,name)').order('updated_at', { ascending: false });
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><div className="admin-page-heading"><div><h1 className="admin-heading">Contenus</h1><p className="admin-subtitle">Brouillons et fiches publiées, depuis la base de production.</p></div><Link className="admin-primary" href="/admin/contenus/nouveau">Créer une fiche</Link></div><section className="admin-panel admin-table-wrap">{data?.length ? <table className="admin-table"><thead><tr><th>Nom FR</th><th>Type</th><th>Zone</th><th>État</th><th>Modifié</th><th></th></tr></thead><tbody>{data.map((item) => { const translation = item.content_translations.find((row) => row.locale === 'fr'); return <tr key={item.id}><td><Link href={`/admin/contenus/${item.id}`}>{translation?.name ?? item.slug}</Link></td><td>{item.type}</td><td>{item.zone ?? '—'}</td><td><span className={`admin-status admin-status-${item.status}`}>{item.status}</span></td><td>{new Date(item.updated_at).toLocaleDateString('fr-FR')}</td><td><Link href={`/fiche/${item.slug}`}>Voir</Link></td></tr>; })}</tbody></table> : <p>Aucun contenu enregistré. Importez d’abord les fiches sources ou créez-en une nouvelle.</p>}</section></main></>;
}
