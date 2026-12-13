import Link from 'next/link';
import { ArrowRight, Compass } from 'lucide-react';

export default function NotFound() {
  return <main className="not-found-page">
    <div className="eyebrow"><span/>404 · NOSY BOR AHA</div>
    <Compass size={34} strokeWidth={1.3}/>
    <h1>Ce chemin reste<br/><i>à découvrir.</i></h1>
    <p>La page demandée n’est pas disponible. Vous pouvez reprendre votre exploration depuis le guide.</p>
    <div><Link className="text-link" href="/">Retourner à l’accueil <ArrowRight size={16}/></Link><Link className="text-link" href="/catalogue">Parcourir le guide <ArrowRight size={16}/></Link></div>
  </main>;
}
