'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BedDouble, Compass, ExternalLink, Globe2, Heart, MapPin, Menu, Search, Utensils, Waves, X } from 'lucide-react';
import type { Entry, Locale } from '../lib/catalog';

const labels = {
  fr: { visit: 'À visiter', do: 'À faire', sleep: 'Où dormir', eat: 'Où manger', providers: 'Prestataires', practical: 'Infos pratiques', title: 'Que voir à Sainte-Marie ?', intro: 'Parcourez les lieux et les expériences de Nosy Boraha.', search: 'Rechercher un lieu ou une expérience', discover: 'Découvrir', all: 'Tout afficher', island: 'Sainte-Marie · Madagascar', count: 'résultats', empty: 'Aucune fiche publiée dans cette rubrique pour le moment.', noImage: 'Photo à venir', zone: 'Sainte-Marie', source: 'Source', details: 'Voir la fiche', directory: 'Annuaire des lieux', admin: 'Espace OTSM', categories: 'Explorer par rubrique', approved: 'Informations publiées par l’Office du Tourisme', noDb: 'Le catalogue sera disponible dès que la connexion Supabase sera configurée.' },
  en: { visit: 'Places', do: 'Things to do', sleep: 'Where to stay', eat: 'Where to eat', providers: 'Local services', practical: 'Practical info', title: 'What to see in Sainte-Marie?', intro: 'Browse the places and experiences of Nosy Boraha.', search: 'Search a place or experience', discover: 'Explore', all: 'View all', island: 'Sainte-Marie · Madagascar', count: 'results', empty: 'There are no published listings in this section yet.', noImage: 'Photo coming soon', zone: 'Sainte-Marie', source: 'Source', details: 'View details', directory: 'Places directory', admin: 'OTSM workspace', categories: 'Explore by category', approved: 'Information published by the tourism office', noDb: 'The directory will appear after Supabase is configured.' },
};

type MediaShape = { cover?: string; alt?: string | { fr?: string; en?: string } };
const categoryRoutes = [
  { key: 'place', href: '/lieux', icon: Compass, title: { fr: 'À visiter', en: 'Places to visit' } },
  { key: 'experience', href: '/experiences', icon: Waves, title: { fr: 'À faire', en: 'Things to do' } },
  { key: 'accommodation', href: '/hebergements', icon: BedDouble, title: { fr: 'Où dormir', en: 'Where to stay' } },
  { key: 'restaurant', href: '/restaurants', icon: Utensils, title: { fr: 'Où manger', en: 'Where to eat' } },
];

type NavigationItem = { locale: Locale; label: string; href: string; sort_order: number };
function localeHref(href: string, locale: Locale) {
  if (!href.startsWith('/') || href.startsWith('/admin')) return href;
  const path = href.replace(/^\/(?:fr|en)(?=\/|$)/, '') || '/';
  return `/${locale}${path === '/' ? '/' : path}`;
}
function Header({ locale, onLocale, navigation = [] }: { locale: Locale; onLocale: (value: Locale) => void; navigation?: NavigationItem[] }) {
  const [open, setOpen] = useState(false);
  const text = labels[locale];
  return <header className="qr-header">
    <Link href={localeHref('/', locale)} className="qr-brand" aria-label="Visit Sainte-Marie, accueil"><img src="/images/otsm-official-logo.png" alt=""/><span>Visit <b>Sainte-Marie</b><small>Nosy Boraha · Madagascar</small></span></Link>
    <button className="qr-menu-button" aria-expanded={open} aria-controls="qr-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="qr-navigation" className={open ? 'qr-nav qr-nav-open' : 'qr-nav'} aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}>
      {navigation.length ? navigation.filter((item) => item.locale === locale).map((item) => <Link href={localeHref(item.href, locale)} key={`${item.locale}-${item.href}-${item.label}`} onClick={() => setOpen(false)}>{item.label}</Link>) : <>{categoryRoutes.map((item) => <Link href={localeHref(item.href, locale)} key={item.key} onClick={() => setOpen(false)}>{item.title[locale]}</Link>)}<Link href={localeHref('/informations-pratiques', locale)} onClick={() => setOpen(false)}>{text.practical}</Link><Link href={localeHref('/carte', locale)} onClick={() => setOpen(false)}>Carte / Map</Link></>}
    </nav>
    <div className="qr-header-tools"><button className="qr-language" onClick={() => onLocale(locale === 'fr' ? 'en' : 'fr')} aria-label={locale === 'fr' ? 'Switch to English' : 'Passer en français'}><Globe2 size={17}/>{locale.toUpperCase()}</button><Link className="qr-admin-link" href="/admin/login">{text.admin}</Link></div>
  </header>;
}

export function PublicHeader({ initialLocale = 'fr', navigation = [] }: { initialLocale?: Locale; navigation?: NavigationItem[] }) {
  const [locale, onLocale] = useLocale(initialLocale);
  return <Header locale={locale} onLocale={onLocale} navigation={navigation}/>;
}
export function PublicFooter({ locale = 'fr' }: { locale?: Locale }) { return <Footer locale={locale}/>; }

function useLocale(initialLocale: Locale = 'fr') {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try { localStorage.setItem('visit-locale', next); } catch {}
    const path = location.pathname.replace(/^\/(?:fr|en)(?=\/|$)/, '') || '/';
    location.assign(`/${next}${path === '/' ? '/' : path}`);
  };
  return [locale, setLocale] as const;
}

function Photo({ entry, locale }: { entry: Entry; locale: Locale }) {
  const media = entry.media as MediaShape;
  const altValue = media.alt;
  const alt = typeof altValue === 'string' ? altValue : altValue?.[locale] ?? entry.name[locale] ?? entry.name.fr;
  return media.cover ? <img className="qr-card-photo" src={media.cover} alt={alt} loading="lazy"/> : <div className="qr-card-photo qr-photo-empty" aria-label={labels[locale].noImage}><Compass size={22}/><span>{labels[locale].noImage}</span></div>;
}

function ListingCard({ entry, locale }: { entry: Entry; locale: Locale }) {
  const text = labels[locale];
  const zone = (entry.location as { zone?: string }).zone;
  const description = entry.description[locale] || entry.description.fr;
  return <article className="qr-card"><FavoriteButton slug={entry.slug} locale={locale}/><Link href={localeHref(`/fiche/${entry.slug}`, locale)} className="qr-card-link"><Photo entry={entry} locale={locale}/><div className="qr-card-copy"><span className="qr-card-zone"><MapPin size={14}/>{zone || text.zone}</span><h2>{entry.name[locale] || entry.name.fr}</h2><p>{description}</p><span className="qr-card-more">{text.details}<ArrowRight size={16}/></span></div></Link></article>;
}

function FavoriteButton({ slug, locale, onChange }: { slug: string; locale: Locale; onChange?: (saved: boolean) => void }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { try { const list = JSON.parse(localStorage.getItem('visit-favourites') || '[]') as string[]; setSaved(list.includes(slug)); } catch {} }, [slug]);
  function toggle() {
    const next = !saved;
    setSaved(next);
    try { const list = JSON.parse(localStorage.getItem('visit-favourites') || '[]') as string[]; localStorage.setItem('visit-favourites', JSON.stringify(next ? [...new Set([...list, slug])] : list.filter((item) => item !== slug))); } catch {}
    onChange?.(next);
  }
  return <button className="qr-save-button" type="button" onClick={toggle} aria-label={saved ? (locale === 'fr' ? 'Retirer des favoris' : 'Remove from favourites') : (locale === 'fr' ? 'Ajouter aux favoris' : 'Save to favourites')} aria-pressed={saved}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>;
}

function Footer({ locale }: { locale: Locale }) {
  return <footer className="qr-footer"><span>Visit Sainte-Marie · Nosy Boraha</span><a href="https://saintemarie-tourisme.com/" target="_blank" rel="noreferrer">Office du Tourisme de Sainte-Marie <ExternalLink size={14}/></a><Link href={localeHref('/mentions-legales', locale)}>Mentions légales</Link></footer>;
}

function SearchBox({ locale, value, onChange }: { locale: Locale; value: string; onChange: (value: string) => void }) {
  return <label className="qr-search"><Search size={19}/><span className="sr-only">{labels[locale].search}</span><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={labels[locale].search}/>{value && <button type="button" onClick={() => onChange('')} aria-label={locale === 'fr' ? 'Effacer' : 'Clear'}><X size={17}/></button>}</label>;
}

export function HomeDirectory({ entries, configured, navigation = [], sections = [], copy = {}, initialLocale = 'fr' }: { entries: Entry[]; configured: boolean; navigation?: NavigationItem[]; sections?: Array<{slug:string;enabled:boolean;settings?:Record<string,unknown>}>; copy?: Record<string,unknown>; initialLocale?: Locale }) {
  const [locale, onLocale] = useLocale(initialLocale);
  const [query, setQuery] = useState('');
  const text = labels[locale];
  const title = String(copy[locale === 'fr' ? 'homeTitleFr' : 'homeTitleEn'] ?? text.title);
  const intro = String(copy[locale === 'fr' ? 'homeIntroFr' : 'homeIntroEn'] ?? text.intro);
  const heroImage = typeof copy.heroImage === 'string' ? copy.heroImage : undefined;
  const sectionState = new Map(sections.map((section) => [section.slug, section.enabled]));
  const showPlaces = sectionState.get('top-destinations') ?? true;
  const showExperiences = sectionState.get('featured-experiences') ?? true;
  const results = useMemo(() => entries.filter((entry) => entry.type === 'place').filter((entry) => `${entry.name.fr} ${entry.name.en} ${entry.description.fr} ${entry.description.en}`.toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale))).slice(0, 6), [entries, locale, query]);
  return <><Header locale={locale} onLocale={onLocale} navigation={navigation}/><main className="qr-home">
    <section className="qr-welcome" aria-labelledby="qr-title"><div className="qr-welcome-photo" role="img" aria-label={locale === 'fr' ? 'Paysage de l’île Sainte-Marie' : 'Sainte-Marie island landscape'} style={heroImage ? {backgroundImage:`linear-gradient(90deg,transparent 72%,rgba(18,61,74,.18)),url("${heroImage}")`} : undefined}></div><div className="qr-welcome-copy"><p className="qr-eyebrow">{text.island}</p><h1 id="qr-title">{title}</h1><p>{intro}</p><SearchBox locale={locale} value={query} onChange={setQuery}/></div></section>
    <section className="qr-category-section" aria-labelledby="qr-categories"><div className="qr-section-heading"><div><p className="qr-eyebrow">{text.directory}</p><h2 id="qr-categories">{text.categories}</h2></div><span className="qr-approved-note">{text.approved}</span></div><div className="qr-category-grid">{categoryRoutes.map((item) => { const Icon = item.icon; return <Link className="qr-category" href={localeHref(item.href, locale)} key={item.key}><Icon size={21} strokeWidth={1.7}/><span>{item.title[locale]}</span><ArrowRight size={17}/></Link>; })}</div></section>
    {showPlaces && <section className="qr-list-section" aria-labelledby="qr-list-title"><div className="qr-section-heading"><div><p className="qr-eyebrow">{text.visit}</p><h2 id="qr-list-title">{locale === 'fr' ? 'Lieux à découvrir' : 'Places to discover'}</h2></div><Link className="qr-text-link" href={localeHref('/lieux', locale)}>{text.all}<ArrowRight size={16}/></Link></div>{results.length ? <div className="qr-card-grid">{results.map((entry) => <ListingCard key={entry.id} entry={entry} locale={locale}/>)}</div> : <p className="qr-empty" role="status">{configured ? (query ? labels[locale].empty : labels[locale].empty) : text.noDb}</p>}</section>}
    {showExperiences && <section className="qr-experience-link"><Waves size={23}/><div><h2>{locale === 'fr' ? 'À faire sur l’île' : 'Things to do on the island'}</h2><p>{locale === 'fr' ? 'Parcourez les expériences publiées.' : 'Browse published experiences.'}</p></div><Link href={localeHref('/experiences', locale)} aria-label={text.do}><ArrowRight/></Link></section>}
  </main><Footer locale={locale}/></>;
}

export function DirectoryPage({ entries, type, title, navigation = [], initialLocale = 'fr' }: { entries: Entry[]; type: string; title: { fr: string; en: string }; navigation?: NavigationItem[]; initialLocale?: Locale }) {
  const [locale, onLocale] = useLocale(initialLocale);
  const [query, setQuery] = useState('');
  const text = labels[locale];
  const filtered = entries.filter((entry) => `${entry.name.fr} ${entry.name.en} ${entry.description.fr} ${entry.description.en}`.toLocaleLowerCase(locale).includes(query.toLocaleLowerCase(locale)));
  const effectiveTitle = title[locale];
  return <><Header locale={locale} onLocale={onLocale} navigation={navigation}/><main className="qr-directory"><nav className="qr-breadcrumb" aria-label={locale === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'}><Link href={localeHref('/', locale)}>{text.island}</Link><span>/</span><span>{effectiveTitle}</span></nav><p className="qr-eyebrow">{text.directory}</p><h1>{effectiveTitle}</h1><p className="qr-directory-intro">{locale === 'fr' ? 'Informations publiées et vérifiées par l’Office du Tourisme.' : 'Information published and reviewed by the tourism office.'}</p><SearchBox locale={locale} value={query} onChange={setQuery}/><p className="qr-result-count">{filtered.length} {text.count}</p>{filtered.length ? <div className="qr-card-grid">{filtered.map((entry) => <ListingCard key={entry.id} entry={entry} locale={locale}/>)}</div> : <div className="qr-empty"><p>{text.empty}</p><Link href="https://saintemarie-tourisme.com/" target="_blank" rel="noreferrer">{locale === 'fr' ? 'Consulter le site de l’OTSM' : 'Visit the OTSM website'} <ExternalLink size={15}/></Link></div>}</main><Footer locale={locale}/></>;
}

export function DetailPage({ entry, navigation = [], initialLocale = 'fr' }: { entry: Entry; navigation?: NavigationItem[]; initialLocale?: Locale }) {
  const [locale, onLocale] = useLocale(initialLocale);
  const text = labels[locale];
  const media = entry.media as MediaShape;
  const zone = (entry.location as { zone?: string }).zone;
  const sourceUrl = (entry.source as { sourceUrl?: string }).sourceUrl;
  const description = entry.description[locale] || entry.description.fr;
  const contact = entry.contact as { phone?: string; whatsapp?: string; email?: string; website?: string };
  return <><Header locale={locale} onLocale={onLocale} navigation={navigation}/><main className="qr-detail"><nav className="qr-breadcrumb"><Link href={localeHref('/', locale)}>{text.island}</Link><span>/</span><Link href={localeHref(`/catalogue?type=${entry.type}`, locale)}>{text.visit}</Link></nav><div className="qr-detail-layout"><div><Photo entry={entry} locale={locale}/><p className="qr-eyebrow">{zone || text.zone}</p><h1>{entry.name[locale] || entry.name.fr}</h1><p className="qr-detail-description">{description}</p>{sourceUrl && <a className="qr-text-link" href={sourceUrl} target="_blank" rel="noreferrer">{text.source} <ExternalLink size={15}/></a>}</div><aside><h2>{locale === 'fr' ? 'Informations utiles' : 'Useful information'}</h2>{contact.phone && <a href={`tel:${contact.phone}`}>{locale === 'fr' ? 'Appeler' : 'Call'}</a>}{contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">WhatsApp</a>}{contact.email && <a href={`mailto:${contact.email}`}>E-mail</a>}{contact.website && <a href={contact.website} target="_blank" rel="noreferrer">Site web <ExternalLink size={14}/></a>}{!contact.phone && !contact.whatsapp && !contact.email && !contact.website && <p>{locale === 'fr' ? 'Aucun contact direct publié.' : 'No direct contact has been published.'}</p>}</aside></div></main><Footer locale={locale}/></>;
}

export function EmptyPage({ title }: { title: string }) {
  const [locale, onLocale] = useLocale();
  return <><Header locale={locale} onLocale={onLocale}/><main className="qr-directory"><p className="qr-eyebrow">{labels[locale].island}</p><h1>{title}</h1><p className="qr-empty">{labels[locale].empty}</p><Link className="qr-text-link" href="/">{labels[locale].all}<ArrowRight size={16}/></Link></main><Footer locale={locale}/></>;
}

export function FavouritesDirectory({ entries, initialLocale = 'fr' }: { entries: Entry[]; initialLocale?: Locale }) {
  const [locale, onLocale] = useLocale(initialLocale);
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => { try { setIds(JSON.parse(localStorage.getItem('visit-favourites') || '[]') as string[]); } catch { setIds([]); } }, []);
  const saved = entries.filter((entry) => ids.includes(entry.slug));
  return <><Header locale={locale} onLocale={onLocale}/><main className="qr-directory"><p className="qr-eyebrow">{labels[locale].island}</p><h1>{locale === 'fr' ? 'Vos favoris' : 'Your saved places'}</h1>{saved.length ? <div className="qr-card-grid">{saved.map((entry) => <ListingCard key={entry.id} entry={entry} locale={locale}/>)}</div> : <div className="qr-empty"><p>{locale === 'fr' ? 'Vous n’avez encore rien enregistré.' : 'You have not saved anything yet.'}</p><Link href={localeHref('/lieux', locale)}>{labels[locale].all}<ArrowRight size={16}/></Link></div>}</main><Footer locale={locale}/></>;
}
