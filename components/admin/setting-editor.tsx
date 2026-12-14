'use client';

import { useState } from 'react';
import { saveSiteSetting } from '../../lib/content/admin-settings';

export function SettingEditor({ settingKey, initial }: { settingKey: string; initial: Record<string, unknown> }) {
  const [value, setValue] = useState(JSON.stringify(initial, null, 2));
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const parsed: unknown = JSON.parse(value);
      const result = await saveSiteSetting(settingKey, parsed);
      setMessage(result.ok ? 'Paramètres enregistrés.' : result.error);
    } catch { setMessage('Le format doit être un objet JSON valide.'); }
    setBusy(false);
  }
  return <form className="admin-editor" onSubmit={submit}><label className="admin-setting-label">Données structurées<input aria-label="Clé de paramètre" value={settingKey} readOnly/></label><textarea className="admin-json-editor" value={value} onChange={(event) => setValue(event.target.value)} rows={8}/><button className="admin-primary" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</button>{message && <p role="status">{message}</p>}</form>;
}
