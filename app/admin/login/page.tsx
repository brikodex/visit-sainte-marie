import Link from 'next/link';
import { AdminLoginForm } from '../../../components/admin/login-form';
import { supabaseConfigured } from '../../../lib/supabase/env';

export default async function Page({ searchParams }: { searchParams: Promise<{ setup?: string; access?: string }> }) {
  const params = await searchParams;
  return <main className="admin-login-page"><section className="admin-login-card"><Link href="/" className="admin-brand"><img src="/images/otsm-official-logo.png" alt=""/><span>Visit Sainte-Marie</span></Link><h1>Administration</h1><p>Connectez-vous avec un compte créé par l’Office du Tourisme.</p><AdminLoginForm setup={!supabaseConfigured() || Boolean(params.setup)} denied={Boolean(params.access)}/></section></main>;
}
