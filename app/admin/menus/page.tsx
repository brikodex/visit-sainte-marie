import { AdminNav } from '../../../components/admin/admin-nav';
import { AdminTopbar } from '../../../components/admin/admin-topbar';
import { MenuEditor } from '../../../components/admin/menu-editor';
import { requireAdmin } from '../../../lib/auth/admin';
export const dynamic = 'force-dynamic';
export default async function Page(){const {supabase,user,profile}=await requireAdmin(['publisher','super_admin']);const {data}=await supabase.from('navigation_items').select('id,locale,label,href,sort_order,enabled').order('sort_order');return <><AdminTopbar name={profile.display_name??user.email??'Équipe OTSM'}/><main className="admin-main"><AdminNav role={profile.role}/><h1 className="admin-heading">Menus</h1><p className="admin-subtitle">Liens de navigation du site public, en français et en anglais.</p><section className="admin-panel"><MenuEditor initial={(data??[]) as Array<{id:string;locale:'fr'|'en';label:string;href:string;sort_order:number;enabled:boolean}>}/></section></main></>;}
