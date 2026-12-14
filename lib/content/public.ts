import 'server-only';
import { createSupabaseServerClient } from '../supabase/server';
import type { Entry, Locale } from '../catalog';

type Translation = { locale: Locale; name: string; summary: string; description_html: string; seo_title?: string | null; seo_description?: string | null };
type MediaAsset = { id: string; storage_path: string; alt_fr: string; alt_en: string; credit: string | null; source_url: string | null; rights_status: string; status: string };
type MediaRelation = { role: string; sort_order: number; media_assets: MediaAsset | null };
type SourceRecord = { source_url: string; collected_at: string | null };
type ContentRecord = { id: string; slug: string; type: string; status: string; featured: boolean; category_slug: string | null; zone: string | null; address: string | null; latitude: number | null; longitude: number | null; contact: Record<string, string>; details: Record<string, unknown>; content_translations: Translation[]; content_media: MediaRelation[]; content_sources: SourceRecord[] };

function plainText(value: string) {
  return value.replace(/<br\s*\/?>/gi, ' ').replace(/<\/(p|li|h[1-6])>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/\s+/g, ' ').trim();
}

function makeEntry(record: ContentRecord, cover: string | null): Entry {
  const translated = (locale: Locale) => record.content_translations.find((row) => row.locale === locale);
  const fr = translated('fr');
  const en = translated('en');
  const coverMedia = record.content_media.find((relation) => relation.role === 'cover')?.media_assets;
  return {
    id: record.id,
    slug: record.slug,
    type: record.type,
    status: 'published',
    featured: record.featured,
    name: { fr: fr?.name ?? '', en: en?.name ?? '' },
    description: { fr: fr?.summary || plainText(fr?.description_html ?? ''), en: en?.summary || plainText(en?.description_html ?? '') },
    category: record.category_slug ?? '',
    tags: [],
    location: { zone: record.zone ?? '', address: record.address ?? '', latitude: record.latitude, longitude: record.longitude },
    contact: record.contact,
    media: { cover: cover ?? '', gallery: [], credit: coverMedia?.credit ?? '', alt: { fr: coverMedia?.alt_fr ?? '', en: coverMedia?.alt_en ?? '' }, sourceUrl: coverMedia?.source_url ?? '' },
    information: record.details,
    source: { website: 'OTSM', sourceUrl: record.content_sources[0]?.source_url ?? '', collectedAt: record.content_sources[0]?.collected_at ?? '' },
    verification: { status: 'verified', imageRightsStatus: cover ? 'authorized' : 'unknown' },
  } as unknown as Entry;
}

export async function getPublicEntries(type?: string): Promise<Entry[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const query = supabase.from('tourist_contents')
    .select('id,slug,type,status,featured,category_slug,zone,address,latitude,longitude,contact,details,content_translations(locale,name,summary,description_html,seo_title,seo_description),content_media(role,sort_order,media_assets(id,storage_path,alt_fr,alt_en,credit,source_url,rights_status,status)),content_sources(source_url,collected_at)')
    .eq('status', 'published').order('featured', { ascending: false }).order('updated_at', { ascending: false });
  if (type) query.eq('type', type);
  const { data, error } = await query;
  if (error || !data) return [];
  const records = data as unknown as ContentRecord[];
  const rows: Entry[] = [];
  for (const record of records) {
    const relation = record.content_media.find((item) => item.role === 'cover');
    const asset = relation?.media_assets;
    let cover: string | null = null;
    if (asset?.status === 'published' && asset.rights_status === 'authorized') {
      const { data: signed } = await supabase.storage.from('visitor-media').createSignedUrl(asset.storage_path, 60 * 60);
      cover = signed?.signedUrl ?? null;
    }
    rows.push(makeEntry(record, cover));
  }
  return rows;
}

export async function getPublicEntry(slug: string) {
  const entries = await getPublicEntries();
  return entries.find((entry) => entry.slug === slug) ?? null;
}

export async function getPublicSEO(slug: string, locale: Locale) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data } = await supabase.from('tourist_contents').select('slug,content_translations(locale,name,summary,seo_title,seo_description)').eq('slug', slug).eq('status','published').maybeSingle();
  const translations = data?.content_translations as Array<{locale:Locale;name:string;summary:string;seo_title:string|null;seo_description:string|null}> | undefined;
  return translations?.find((row)=>row.locale===locale) ?? translations?.find((row)=>row.locale==='fr') ?? null;
}

export async function getPublicSiteConfig() {
  const supabase = await createSupabaseServerClient();
  const empty = { navigation: [] as Array<{ locale: 'fr'|'en'; label: string; href: string; sort_order: number }>, sections: [] as Array<{ slug: string; enabled: boolean }>, copy: {} as Record<string, unknown> };
  if (!supabase) return empty;
  const [menu, sections, copy] = await Promise.all([
    supabase.from('navigation_items').select('locale,label,href,sort_order').eq('enabled', true).order('sort_order'),
    supabase.from('homepage_sections').select('slug,enabled,settings').order('sort_order'),
    supabase.from('site_settings').select('key,value').in('key', ['public_site','homepage_copy']),
  ]);
  const copyMap: Record<string, unknown> = {};
  for (const setting of copy.data ?? []) Object.assign(copyMap, setting.value);
  const sectionRows = (sections.data ?? []) as Array<{slug:string;enabled:boolean;settings:Record<string,unknown>}>;
  const mediaId = sectionRows.find((section) => section.slug === 'hero')?.settings.cover_media_id;
  if (typeof mediaId === 'string') {
    const { data: asset } = await supabase.from('media_assets').select('storage_path,status,rights_status').eq('id', mediaId).maybeSingle();
    if (asset?.status === 'published' && asset.rights_status === 'authorized') {
      const { data: signed } = await supabase.storage.from('visitor-media').createSignedUrl(asset.storage_path, 60 * 60);
      if (signed?.signedUrl) copyMap.heroImage = signed.signedUrl;
    }
  }
  return { navigation: (menu.data ?? []) as typeof empty.navigation, sections: sectionRows, copy: copyMap };
}

export async function getAdminCounts(supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>) {
  const [{ count: contentCount }, { count: mediaCount }, { data }] = await Promise.all([
    supabase.from('tourist_contents').select('*', { count: 'exact', head: true }),
    supabase.from('media_assets').select('*', { count: 'exact', head: true }),
    supabase.from('tourist_contents').select('status'),
  ]);
  const records = data ?? [];
  return { contents: contentCount ?? 0, media: mediaCount ?? 0, published: records.filter((item) => item.status === 'published').length, drafts: records.filter((item) => item.status === 'draft').length, review: records.filter((item) => item.status === 'in_review').length };
}
