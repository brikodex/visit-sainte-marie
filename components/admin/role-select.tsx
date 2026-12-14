'use client';

import { useState } from 'react';
import { changeAdminRole } from '../../lib/auth/actions';

export function RoleSelect({ userId, role }: { userId: string; role: string }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function change(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    if (value !== 'editor' && value !== 'publisher') return;
    setBusy(true);
    const result = await changeAdminRole(userId, value);
    setBusy(false);
    setMessage(result.ok ? 'Enregistré' : result.error);
  }
  return <div><select aria-label="Rôle de l’utilisateur" defaultValue={role} disabled={busy} onChange={change}><option value="editor">Éditeur</option><option value="publisher">Publisher</option><option value="super_admin" disabled>Super administrateur</option></select>{message && <small role="status">{message}</small>}</div>;
}
