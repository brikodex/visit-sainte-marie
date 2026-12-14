import Link from 'next/link';

export function AdminNav({ role }: { role: string }) {
  return <nav className="admin-nav" aria-label="Navigation administration"><Link href="/admin">Vue d’ensemble</Link><Link href="/admin/contenus">Contenus</Link><Link href="/admin/medias">Médiathèque</Link>{(role === 'publisher' || role === 'super_admin') && <Link href="/admin/categories">Catégories</Link>}{role === 'super_admin' && <Link href="/admin/utilisateurs">Utilisateurs</Link>}<Link href="/admin/parametres">Paramètres</Link><Link href="/admin/menus">Menus</Link><Link href="/admin/page-accueil">Page d’accueil</Link></nav>;
}
