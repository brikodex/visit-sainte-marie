import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { HomepageEditor } from '../../../components/admin/homepage-editor';
import { requireAdmin } from '../../../lib/auth/admin';
export const dynamic = 'force-dynamic';
export default async function Page(){const {supabase,user,profile}=await requireAdmin(['publisher','super_admin']);const {data}=await supabase.from('homepage_sections').select('id,slug,enabled,sort_order,settings').order('sort_order');return <><AdminTopbar name={profile.display_name??user.email??'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Sections de la page d’accueil</h1><p className="admin-subtitle">Les rubriques d’accès QR restent fixes. Gérez ici les sections éditoriales secondaires.</p><section className="admin-panel"><HomepageEditor initial={(data??[]) as Array<{id:string;slug:string;enabled:boolean;sort_order:number;settings:Record<string,unknown>}>}/></section></main></>;}
