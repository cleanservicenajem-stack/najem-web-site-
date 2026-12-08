'use client';

import type { MouseEvent, ReactNode } from 'react';

/**
 * Lien vers une page de passage (/reserver/app-store ou /reserver/google-play).
 *
 * Chaque visite de ces pages compte un clic dans Vercel Analytics (onglet
 * Pages). Les paramètres de campagne de la page en cours (utm_*) sont
 * recopiés sur le lien, pour que la page de passage les transmette à Google
 * Play. Aucun cookie, aucune donnée personnelle.
 */
export function LienBoutique({
  boutique,
  className,
  ariaLabel,
  children,
}: {
  boutique: 'ios' | 'android';
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const base = boutique === 'ios' ? '/reserver/app-store' : '/reserver/google-play';
  // Les paramètres de campagne sont ajoutés au moment du clic : le lien reste
  // valable sans JavaScript, et la page ne change pas après l'affichage.
  const ajouterCampagne = (evenement: MouseEvent<HTMLAnchorElement>) => {
    const campagne = new URLSearchParams();
    new URLSearchParams(window.location.search).forEach((valeur, cle) => {
      if (cle.startsWith('utm_') && valeur.length <= 100) campagne.set(cle, valeur);
    });
    const suite = campagne.toString();
    if (suite) evenement.currentTarget.href = `${base}?${suite}`;
  };

  return (
    <a
      href={base}
      onClick={ajouterCampagne}
      className={className}
      aria-label={ariaLabel}
      data-store={boutique}
    >
      {children}
    </a>
  );
}
