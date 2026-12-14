import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { SettingEditor } from '../../../components/admin/setting-editor';
import { requireAdmin } from '../../../lib/auth/admin';

export const dynamic = 'force-dynamic';
export default async function Page() {
  const { supabase, user, profile } = await requireAdmin(['super_admin']);
  const { data } = await supabase.from('site_settings').select('key,value').in('key', ['public_site','homepage_copy']);
  const settings = new Map((data ?? []).map((row) => [row.key, row.value as Record<string, unknown>]));
  return <><AdminTopbar name={profile.display_name ?? user.email ?? 'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Paramètres du site</h1><p className="admin-subtitle">Les valeurs sont persistées dans Supabase. Pour la copie d’accueil, utilisez homeTitleFr, homeTitleEn, homeIntroFr et homeIntroEn.</p>{['public_site','homepage_copy'].map((key) => <section className="admin-panel" key={key}><h2>{key}</h2><SettingEditor settingKey={key} initial={settings.get(key) ?? {}}/></section>)}</main></>;
}
