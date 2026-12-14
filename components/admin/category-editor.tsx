'use client';

import { useState } from 'react';
import { deleteCategory, saveCategory, type CategoryInput } from '../../lib/content/category-actions';

type Row = CategoryInput & { id: string };
const types = ['place','experience','accommodation','restaurant','provider','guide','circuit','event','article'] as const;
const blank: CategoryInput = { slug:'',type:'place',nameFr:'',nameEn:'',active:true,sortOrder:0 };
export function CategoryEditor({ initial }: { initial: Row[] }) {
  const [rows,setRows] = useState(initial); const [form,setForm] = useState<CategoryInput>(blank); const [message,setMessage] = useState(''); const [busy,setBusy] = useState(false);
  function edit(item:Row){setForm({...item});}
  function change<K extends keyof CategoryInput>(key:K,value:CategoryInput[K]){setForm(current=>({...current,[key]:value}));}
  async function save(){setBusy(true);const result=await saveCategory(form);setBusy(false);setMessage(result.ok?'Catégorie enregistrée.':result.error);if(result.ok)location.reload();}
  async function remove(id:string){const result=await deleteCategory(id);setMessage(result.ok?'Catégorie supprimée.':result.error);if(result.ok)setRows(current=>current.filter(item=>item.id!==id));}
  return <div className="admin-editor"><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Slug</th><th>FR</th><th>EN</th><th>Type</th><th>État</th><th></th></tr></thead><tbody>{rows.map(item=><tr key={item.id}><td>{item.slug}</td><td>{item.nameFr}</td><td>{item.nameEn}</td><td>{item.type}</td><td>{item.active?'active':'hidden'}</td><td><button className="admin-secondary" onClick={()=>edit(item)}>Modifier</button> <button className="admin-danger" onClick={()=>remove(item.id)}>Supprimer</button></td></tr>)}</tbody></table></div><section className="admin-form-section"><h2>{form.id?'Modifier une catégorie':'Nouvelle catégorie'}</h2><div className="admin-form-grid"><label>Slug<input value={form.slug} onChange={event=>change('slug',event.target.value)}/></label><label>Type<select value={form.type} onChange={event=>change('type',event.target.value as CategoryInput['type'])}>{types.map(type=><option key={type}>{type}</option>)}</select></label><label>Nom FR<input value={form.nameFr} onChange={event=>change('nameFr',event.target.value)}/></label><label>Name EN<input value={form.nameEn} onChange={event=>change('nameEn',event.target.value)}/></label><label>Ordre<input type="number" min={0} value={form.sortOrder} onChange={event=>change('sortOrder',Number(event.target.value))}/></label><label className="admin-checkbox"><input type="checkbox" checked={form.active} onChange={event=>change('active',event.target.checked)}/> Active</label></div><div className="admin-form-actions"><button className="admin-primary" disabled={busy} onClick={save}>{busy?'Enregistrement…':'Enregistrer'}</button><button className="admin-secondary" onClick={()=>setForm(blank)}>Nouvelle</button></div></section>{message&&<p role="status">{message}</p>}</div>;
}
