'use client';

import { useEffect } from 'react';

/** Délai laissé au compteur de visites avant d'ouvrir la boutique. */
const DELAI_MS = 1200;

/** Paramètres de campagne transmis par les annonces (utm_source, utm_campaign…). */
const lireCampagne = (): URLSearchParams => {
  const campagne = new URLSearchParams();
  new URLSearchParams(window.location.search).forEach((valeur, cle) => {
    if (cle.startsWith('utm_') && valeur.length <= 100) campagne.set(cle, valeur);
  });
  return campagne;
};

/**
 * Google Play lit la campagne dans le paramètre `referrer` : les installations
 * apparaissent ensuite par source dans la Play Console (Acquisition), sans
 * cookie ni donnée personnelle côté site.
 */
const avecCampagne = (url: string): string => {
  const campagne = lireCampagne();
  if (!campagne.toString() || !url.includes('play.google.com')) return url;
  const cible = new URL(url);
  cible.searchParams.set('referrer', campagne.toString());
  return cible.toString();
};

export function Redirection({ url }: { url: string }) {
  useEffect(() => {
    const destination = avecCampagne(url);
    const minuteur = window.setTimeout(() => window.location.replace(destination), DELAI_MS);
    return () => window.clearTimeout(minuteur);
  }, [url]);

  return null;
}
