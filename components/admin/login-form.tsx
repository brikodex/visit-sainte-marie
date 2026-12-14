'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '../../lib/supabase/browser';

export function AdminLoginForm({ setup = false, denied = false }: { setup?: boolean; denied?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email: String(form.get('email')), password: String(form.get('password')) });
      if (authError) setError('Connexion impossible. Vérifiez vos identifiants.');
      else router.replace('/admin');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Supabase n’est pas configuré.');
    }
    setBusy(false);
  }

  async function resetPassword() {
    const email = (document.getElementById('admin-email') as HTMLInputElement | null)?.value;
    if (!email) { setError('Saisissez votre e-mail pour recevoir le lien de réinitialisation.'); return; }
    setError('');
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/admin/recover` });
      if (resetError) setError(resetError.message);
      else setNotice('Si cette adresse correspond à un compte, un e-mail de réinitialisation a été envoyé.');
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Supabase n’est pas configuré.'); }
  }

  return <form className="admin-login-form" onSubmit={submit}>
    {setup && <p className="admin-alert">Configurez les variables Supabase pour activer le CMS.</p>}
    {denied && <p className="admin-alert">Ce compte ne possède pas de rôle d’administration.</p>}
    <label htmlFor="admin-email">Adresse e-mail</label>
    <input id="admin-email" name="email" type="email" autoComplete="username" required />
    <label htmlFor="admin-password">Mot de passe</label>
    <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
    {error && <p className="admin-error" role="alert">{error}</p>}
    {notice && <p role="status">{notice}</p>}
    <button className="admin-primary" type="submit" disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'}</button>
    <button className="admin-secondary" type="button" onClick={resetPassword}>Mot de passe oublié ?</button>
    <p>Les comptes sont créés par un administrateur. Aucune inscription publique n’est disponible.</p>
  </form>;
}
