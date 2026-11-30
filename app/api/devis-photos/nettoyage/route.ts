import { NextResponse } from 'next/server';
import { lireContenu } from '@/lib/admin/store';
import { supprimerPhotosExpirees } from '@/lib/devis-photos';

/**
 * Appelée une fois par jour (voir vercel.json). Elle ne supprime que les photos
 * dont le délai de conservation est dépassé : l'appeler en plus est sans effet.
 *
 * Elle lit aussi les textes du site dans la base (lecture seule, rien n'est
 * écrit ni affiché). Sur l'offre gratuite, Supabase met en pause une base qui
 * n'a pas assez d'activité pendant 7 jours ; or les pages du site sont
 * statiques et ne l'interrogent pas. Cette lecture quotidienne la garde active
 * (ajout du 30/11/2026). À conserver tant que la base est sur l'offre gratuite,
 * y compris en cas de changement d'hébergeur.
 */
export const dynamic = 'force-dynamic';

export async function GET() {
  // Les deux opérations sont indépendantes : l'échec de l'une n'empêche pas l'autre.
  const [nettoyage, lecture] = await Promise.allSettled([
    supprimerPhotosExpirees(),
    lireContenu(),
  ]);

  const textesLus = lecture.status === 'fulfilled' ? Object.keys(lecture.value).length : null;

  if (nettoyage.status === 'rejected') {
    const erreur = nettoyage.reason;
    console.error('[devis] Nettoyage impossible :', erreur instanceof Error ? erreur.message : erreur);
    return NextResponse.json({ erreur: 'Nettoyage impossible.', textesLus }, { status: 503 });
  }

  return NextResponse.json({ supprimees: nettoyage.value, textesLus });
}
