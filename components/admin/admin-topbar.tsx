'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '../../lib/supabase/browser';

export function AdminTopbar({ name }: { name: string }) {
  const router = useRouter();
  async function signOut() {
    try { await createSupabaseBrowserClient().auth.signOut(); }
    finally { router.replace('/admin/login'); router.refresh(); }
  }
  return <header className="admin-top"><Link href="/admin" className="admin-brand"><img src="/images/otsm-official-logo.png" alt=""/><span>Visit Sainte-Marie · CMS</span></Link><div><span>{name}</span> <button className="admin-logout" onClick={signOut}>Déconnexion</button></div></header>;
}
