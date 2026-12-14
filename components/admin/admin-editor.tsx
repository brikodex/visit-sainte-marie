'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { List } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { EditorContent, useEditor } from '@tiptap/react';
import type { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import { contentInputSchema, type ContentInput } from '../../lib/content/schema';
import { saveContent } from '../../lib/content/actions';

type Props = { role: 'super_admin' | 'publisher' | 'editor'; initial?: Partial<ContentInput>; id?: string; mediaOptions?: Array<{ id: string; file_name: string }> };

function EditorToolbar({ editor, label }: { editor: Editor | null; label: string }) {
  if (!editor) return null;
  return <div className="admin-editor-toolbar" role="toolbar" aria-label={label}>
    <button type="button" aria-label="Bold" aria-pressed={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}><strong>B</strong></button>
    <button type="button" aria-label="Italic" aria-pressed={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}><em>I</em></button>
    <button type="button" aria-label="Heading 2" aria-pressed={editor.isActive('heading',{level:2})} onClick={() => editor.chain().focus().toggleHeading({level:2}).run()}>H2</button>
    <button type="button" aria-label="Bullet list" aria-pressed={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}><List size={16}/></button>
  </div>;
}

export function AdminEditor({ role, initial, id, mediaOptions = [] }: Props) {
  const router = useRouter();
  const [editorHtml, setEditorHtml] = useState(initial?.descriptionFr ?? '');
  const [editorHtmlEn, setEditorHtmlEn] = useState(initial?.descriptionEn ?? '');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const editor = useEditor({ extensions: [StarterKit, Link.configure({ openOnClick: false })], content: editorHtml, immediatelyRender: false, onUpdate: ({ editor: instance }) => setEditorHtml(instance.getHTML()) });
  const editorEn = useEditor({ extensions: [StarterKit, Link.configure({ openOnClick: false })], content: editorHtmlEn, immediatelyRender: false, onUpdate: ({ editor: instance }) => setEditorHtmlEn(instance.getHTML()) });
  const { register, handleSubmit, formState: { errors } } = useForm<z.input<typeof contentInputSchema>, unknown, ContentInput>({ resolver: zodResolver(contentInputSchema), defaultValues: { id, coverMediaId: '', type: 'place', status: 'draft', featured: false, categorySlug: '', zone: '', address: '', latitude: null, longitude: null, sourceUrl: '', nameFr: '', summaryFr: '', descriptionFr: '', nameEn: '', summaryEn: '', descriptionEn: '', seoTitleFr: '', seoDescriptionFr: '', seoTitleEn: '', seoDescriptionEn: '', phone: '', whatsapp: '', email: '', website: '', ...initial } });

  useEffect(() => { if (editor && editorHtml) editor.commands.setContent(editorHtml); }, [editor]);
  useEffect(() => { if (editorEn && editorHtmlEn) editorEn.commands.setContent(editorHtmlEn); }, [editorEn]);

  async function submit(values: ContentInput) {
    setBusy(true);
    setMessage('');
    const result = await saveContent({ ...values, id, descriptionFr: editor?.getHTML() ?? editorHtml, descriptionEn: editorEn?.getHTML() ?? editorHtmlEn });
    setBusy(false);
    if (!result.ok) { setMessage(result.error); return; }
    router.push(`/admin/contenus/${result.id}`);
    router.refresh();
  }

  return <form className="admin-editor" onSubmit={handleSubmit(submit)}>
    <section className="admin-form-section"><h2>Informations de la fiche</h2><div className="admin-form-grid">
      <label>Type<select {...register('type')}><option value="place">Lieu</option><option value="experience">Expérience</option><option value="accommodation">Hébergement</option><option value="restaurant">Restaurant</option><option value="provider">Prestataire</option><option value="guide">Guide</option><option value="circuit">Circuit</option><option value="event">Événement</option><option value="article">Article</option></select></label>
      <label>Photo principale<select {...register('coverMediaId')}><option value="">Aucune photo approuvée</option>{mediaOptions.map((media) => <option key={media.id} value={media.id}>{media.file_name}</option>)}</select></label>
      <label>Slug URL<input {...register('slug')} placeholder="cimetiere-saint-pierre" />{errors.slug && <small>{errors.slug.message}</small>}</label>
      <label>Catégorie<input {...register('categorySlug')} /></label><label>Zone connue<input {...register('zone')} /></label>
      <label>Adresse<input {...register('address')} /></label><label>Source URL<input {...register('sourceUrl')} type="url" placeholder="https://…" />{errors.sourceUrl && <small>Une source valide est obligatoire.</small>}</label>
    </div><label className="admin-checkbox"><input type="checkbox" {...register('featured')} /> Mettre en avant sur l’accueil</label></section>
    <section className="admin-form-section"><h2>Français</h2><div className="admin-form-grid"><label>Titre FR<input {...register('nameFr')} />{errors.nameFr && <small>{errors.nameFr.message}</small>}</label><label>Résumé FR<textarea rows={3} {...register('summaryFr')} /></label></div><label>Description FR</label><EditorToolbar editor={editor} label="Mise en forme FR"/><EditorContent editor={editor} className="rich-editor" /></section>
    <section className="admin-form-section"><h2>English</h2><div className="admin-form-grid"><label>Title EN<input {...register('nameEn')} /></label><label>Summary EN<textarea rows={3} {...register('summaryEn')} /></label></div><label>Description EN</label><EditorToolbar editor={editorEn} label="English formatting"/><EditorContent editor={editorEn} className="rich-editor" /></section>
    <section className="admin-form-section"><h2>Référencement</h2><div className="admin-form-grid"><label>Titre SEO FR<input maxLength={70} {...register('seoTitleFr')}/></label><label>Description SEO FR<textarea rows={2} maxLength={180} {...register('seoDescriptionFr')}/></label><label>SEO title EN<input maxLength={70} {...register('seoTitleEn')}/></label><label>SEO description EN<textarea rows={2} maxLength={180} {...register('seoDescriptionEn')}/></label></div></section>
    <section className="admin-form-section"><h2>Coordonnées et contact (optionnels)</h2><p>Ne renseignez que les informations confirmées.</p><div className="admin-form-grid"><label>Latitude<input type="number" step="any" {...register('latitude', { setValueAs: value => value === '' ? null : Number(value) })} /></label><label>Longitude<input type="number" step="any" {...register('longitude', { setValueAs: value => value === '' ? null : Number(value) })} /></label><label>Téléphone<input {...register('phone')} /></label><label>WhatsApp<input {...register('whatsapp')} /></label><label>E-mail<input type="email" {...register('email')} /></label><label>Site web<input type="url" {...register('website')} /></label></div></section>
    {role !== 'editor' && <section className="admin-form-section"><h2>Workflow</h2><label>Statut<select {...register('status')}><option value="draft">Brouillon</option><option value="in_review">À relire</option><option value="approved">Approuvé</option></select></label><p>La publication est une action distincte soumise à la validation des traductions, de la source et des droits image.</p></section>}
    {message && <p className="admin-error" role="alert">{message}</p>}
    <div className="admin-form-actions"><button className="admin-primary" type="submit" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</button><a href="/admin/contenus">Annuler</a></div>
  </form>;
}
