'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '../../lib/supabase/browser';

export function RecoverForm() {
  const router = useRouter();
  const [message,setMessage] = useState('');
  const [busy,setBusy] = useState(false);
  async function submit(event:React.FormEvent<HTMLFormElement>){event.preventDefault();const form=new FormData(event.currentTarget);const password=String(form.get('password')||'');if(password.length<10){setMessage('Le mot de passe doit contenir au moins 10 caractères.');return;}setBusy(true);const {error}=await createSupabaseBrowserClient().auth.updateUser({password});setBusy(false);if(error){setMessage(error.message);return;}router.replace('/admin/login');router.refresh();}
  return <form className="admin-login-form" onSubmit={submit}><label htmlFor="new-password">Nouveau mot de passe</label><input id="new-password" name="password" type="password" minLength={10} autoComplete="new-password" required/><button className="admin-primary" disabled={busy}>{busy?'Enregistrement…':'Enregistrer le mot de passe'}</button>{message&&<p role="alert">{message}</p>}</form>;
}
