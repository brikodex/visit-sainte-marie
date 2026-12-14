import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { CategoryEditor } from '../../../components/admin/category-editor';
import { requireAdmin } from '../../../lib/auth/admin';
import type { CategoryInput } from '../../../lib/content/category-actions';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const { supabase, user, profile } = await requireAdmin(['publisher', 'super_admin']);
  const { data } = await supabase.from('categories').select('*').order('sort_order');
  const rows = (data ?? []).map((item) => ({
    id: item.id,
    slug: item.slug,
    type: item.type as CategoryInput['type'],
    nameFr: item.name_fr,
    nameEn: item.name_en,
    active: item.active,
    sortOrder: item.sort_order,
  }));

  return (
    <>
      <AdminTopbar name={profile.display_name ?? user.email ?? 'OTSM'} />
      <main className="admin-main">
        <AdminNav role={profile.role} />
        <h1 className="admin-heading">Catégories</h1>
        <p className="admin-subtitle">Les catégories administrent le classement des fiches. Les rubriques QR principales restent disponibles.</p>
        <section className="admin-panel"><CategoryEditor initial={rows} /></section>
      </main>
    </>
  );
}
