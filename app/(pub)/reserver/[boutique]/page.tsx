import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { createMetadata } from '@/lib/seo';
import { Redirection } from './Redirection';

/**
 * Pages de passage vers les boutiques (07/12/2026).
 *
 * La formule gratuite de Vercel ne compte pas les clics sur un bouton. Elle
 * compte en revanche les pages vues : chaque visite de /reserver/app-store ou
 * /reserver/google-play est donc un clic vers la boutique. La page s'affiche
 * le temps que le compteur parte, puis ouvre la boutique.
 */

const boutiques = {
  'app-store': { url: siteConfig.apps.ios.url, nom: 'l’App Store' },
  'google-play': { url: siteConfig.apps.android.url, nom: 'Google Play' },
} as const;

type Boutique = keyof typeof boutiques;

export const dynamicParams = false;

export function generateStaticParams(): { boutique: Boutique }[] {
  return [{ boutique: 'app-store' }, { boutique: 'google-play' }];
}

const lire = async (params: Promise<{ boutique: string }>) => {
  const { boutique } = await params;
  return boutique in boutiques ? boutiques[boutique as Boutique] : null;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ boutique: string }>;
}): Promise<Metadata> {
  const { boutique } = await params;
  const cible = await lire(params);
  return createMetadata({
    title: cible ? `Ouverture de ${cible.nom} | Najem` : 'Najem',
    titreComplet: true,
    description: 'Téléchargement de l’application Najem Clean Service.',
    path: `/reserver/${boutique}`,
    noindex: true,
  });
}

export default async function PassageBoutique({ params }: { params: Promise<{ boutique: string }> }) {
  const cible = await lire(params);
  if (!cible) notFound();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-[image:var(--gradient-brand)] px-6 text-center text-white">
      <p className="font-display text-[1.4rem] font-bold">Ouverture de {cible.nom}…</p>
      <a href={cible.url} className="rounded-2xl bg-white px-6 py-4 font-semibold text-night">
        Ouvrir {cible.nom}
      </a>
      <Redirection url={cible.url} />
    </div>
  );
}
