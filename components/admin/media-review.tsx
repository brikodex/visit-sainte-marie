'use client';

import { useState } from 'react';
import { approveMedia, rejectMedia } from '../../lib/content/media-actions';

type Props = { item: { id: string; file_name: string; alt_fr: string; alt_en: string; credit: string | null; source_url: string | null; rights_status: string; status: string; preview: string | null }; canReview: boolean };

export function MediaReview({ item, canReview }: Props) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const result = await approveMedia({ id: item.id, credit: String(form.get('credit') || ''), altFr: String(form.get('alt_fr') || ''), altEn: String(form.get('alt_en') || ''), sourceUrl: String(form.get('source_url') || ''), authorized: form.get('authorized') === 'on' });
    setBusy(false);
    setMessage(result.ok ? 'Image approuvée.' : result.error);
  }
  async function reject() { setBusy(true); const result = await rejectMedia(item.id); setBusy(false); setMessage(result.ok ? 'Image refusée.' : result.error); }
  return <article className="admin-media-card">{item.preview ? <img src={item.preview} alt={item.alt_fr || item.file_name}/> : <div className="admin-media-placeholder">Aperçu privé indisponible</div>}<div className="admin-media-meta"><strong>{item.file_name}</strong><span>{item.status} · droits : {item.rights_status}</span></div>{canReview ? <form className="admin-media-review" onSubmit={submit}><label>Alt FR<input name="alt_fr" defaultValue={item.alt_fr} required/></label><label>Alt EN<input name="alt_en" defaultValue={item.alt_en}/></label><label>Source<input name="source_url" type="url" defaultValue={item.source_url ?? ''} required/></label><label>Crédit<input name="credit" defaultValue={item.credit ?? ''}/></label><label className="admin-checkbox"><input name="authorized" type="checkbox" required/> J’ai vérifié que l’utilisation de cette image est autorisée.</label><div className="admin-form-actions"><button className="admin-primary" disabled={busy}>Approuver</button><button className="admin-danger" type="button" disabled={busy} onClick={reject}>Refuser</button></div></form> : <p>Un éditeur peut joindre cette image après approbation.</p>}{message && <p role="status">{message}</p>}</article>;
}
