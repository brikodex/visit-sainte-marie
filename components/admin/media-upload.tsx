'use client';

import { useState } from 'react';
import { createSupabaseBrowserClient } from '../../lib/supabase/browser';

const maxBytes = 12 * 1024 * 1024;
const accepted = new Set(['image/jpeg','image/png','image/webp','image/avif']);

export function MediaUpload() {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setMessage('');
    const form = new FormData(formElement);
    const file = form.get('file');
    if (!(file instanceof File) || !file.size) { setMessage('Choisissez un fichier image.'); return; }
    if (!accepted.has(file.type) || file.size > maxBytes) { setMessage('Formats acceptés : JPEG, PNG, WebP ou AVIF, 12 Mo maximum.'); return; }
    const sourceUrl = String(form.get('source_url') || '');
    const altFr = String(form.get('alt_fr') || '').trim();
    if (!altFr || !sourceUrl) { setMessage('Le texte alternatif français et la source sont obligatoires.'); return; }
    setBusy(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Votre session a expiré.');
      const path = `${user.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
      const uploadResult = await supabase.storage.from('visitor-media').upload(path, file, { contentType: file.type, upsert: false });
      if (uploadResult.error) throw uploadResult.error;
      const insertResult = await supabase.from('media_assets').insert({ storage_path: path, file_name: file.name, mime_type: file.type, file_size: file.size, alt_fr: altFr, alt_en: String(form.get('alt_en') || ''), credit: String(form.get('credit') || ''), source_url: sourceUrl, rights_status: 'unknown', status: 'draft', uploaded_by: user.id });
      if (insertResult.error) {
        await supabase.storage.from('visitor-media').remove([path]);
        throw insertResult.error;
      }
      setMessage('Image ajoutée en brouillon. Un éditeur doit confirmer ses droits avant publication.');
      formElement.reset();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Échec du téléversement.'); }
    setBusy(false);
  }
  return <form className="admin-editor admin-media-form" onSubmit={upload}><div className="admin-form-grid"><label>Fichier image<input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/avif" required /></label><label>Source URL<input name="source_url" type="url" required /></label><label>Texte alternatif FR<input name="alt_fr" required maxLength={250} /></label><label>Texte alternatif EN<input name="alt_en" maxLength={250} /></label><label>Crédit photo<input name="credit" maxLength={200} /></label></div><button className="admin-primary" disabled={busy}>{busy ? 'Téléversement…' : 'Ajouter à la médiathèque'}</button>{message && <p role="status">{message}</p>}</form>;
}
