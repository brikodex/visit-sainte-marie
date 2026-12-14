'use client';

import { useState } from 'react';
import { saveNavigation } from '../../lib/content/admin-settings';

type Item = { id: string; locale: 'fr'|'en'; label: string; href: string; sort_order: number; enabled: boolean };
export function MenuEditor({ initial }: { initial: Item[] }) {
  const [items, setItems] = useState(initial);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  function update(index: number, values: Partial<Item>) { setItems((current) => current.map((item, i) => i === index ? { ...item, ...values } : item)); }
  async function save() { setBusy(true); const result = await saveNavigation(items); setBusy(false); setMessage(result.ok ? 'Menu enregistré.' : result.error); }
  function add(locale: 'fr'|'en') { setItems((current) => [...current, { id: crypto.randomUUID(), locale, label: '', href: '/', sort_order: current.length, enabled: true }]); }
  return <div className="admin-editor">{(['fr','en'] as const).map((locale) => <section className="admin-form-section" key={locale}><h2>{locale.toUpperCase()}</h2>{items.map((item,index) => item.locale === locale && <div className="admin-form-grid admin-menu-row" key={item.id}><label>Libellé<input value={item.label} onChange={(event) => update(index,{label:event.target.value})}/></label><label>Lien interne<input value={item.href} onChange={(event) => update(index,{href:event.target.value})}/></label><label>Ordre<input type="number" min={0} value={item.sort_order} onChange={(event) => update(index,{sort_order:Number(event.target.value)})}/></label><label className="admin-checkbox"><input type="checkbox" checked={item.enabled} onChange={(event) => update(index,{enabled:event.target.checked})}/> Visible</label></div>)}<button type="button" className="admin-secondary" onClick={() => add(locale)}>Ajouter un lien</button></section>)}<button className="admin-primary" disabled={busy} onClick={save}>{busy ? 'Enregistrement…' : 'Enregistrer les menus'}</button>{message && <p role="status">{message}</p>}</div>;
}
