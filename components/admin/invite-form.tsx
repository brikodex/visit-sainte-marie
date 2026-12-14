'use client';

import { useState } from 'react';
import { inviteAdminUser } from '../../lib/auth/actions';

export function InviteForm() {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    const form = new FormData(formElement);
    const result = await inviteAdminUser({ email: form.get('email'), role: form.get('role') });
    setBusy(false);
    setMessage(result.ok ? 'Invitation envoyée.' : result.error);
    if (result.ok) formElement.reset();
  }
  return <form className="admin-inline-form" onSubmit={submit}><label>E-mail<input type="email" name="email" required/></label><label>Rôle<select name="role"><option value="editor">Éditeur</option><option value="publisher">Éditeur / Publisher</option></select></label><button className="admin-primary" disabled={busy}>{busy ? 'Envoi…' : 'Inviter'}</button>{message && <p role="status">{message}</p>}</form>;
}
