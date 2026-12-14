'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { publishContent } from '../../lib/content/actions';

export function PublishButton({ id }: { id: string }) {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function publish() {
    setBusy(true);
    const result = await publishContent(id);
    setBusy(false);
    setMessage(result.ok ? 'Fiche publiée.' : result.error);
    router.refresh();
  }
  return <div className="admin-publish-control"><button className="admin-primary" type="button" onClick={publish} disabled={busy}>{busy ? 'Vérification…' : 'Publier la fiche'}</button>{message && <p role="status">{message}</p>}</div>;
}
