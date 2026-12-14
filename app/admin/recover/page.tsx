import Link from 'next/link';
import { RecoverForm } from '../../../components/admin/recover-form';
export default function Page(){return <main className="admin-login-page"><section className="admin-login-card"><Link href="/admin/login" className="admin-brand"><img src="/images/otsm-official-logo.png" alt=""/><span>Visit Sainte-Marie</span></Link><h1>Choisir un mot de passe</h1><p>Votre nouveau mot de passe doit contenir au moins 10 caractères.</p><RecoverForm/></section></main>;}
