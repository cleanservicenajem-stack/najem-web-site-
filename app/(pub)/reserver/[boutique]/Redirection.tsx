'use client';

import { useEffect } from 'react';

/** Délai laissé au compteur de visites avant d'ouvrir la boutique. */
const DELAI_MS = 1200;

export function Redirection({ url }: { url: string }) {
  useEffect(() => {
    const minuteur = window.setTimeout(() => window.location.replace(url), DELAI_MS);
    return () => window.clearTimeout(minuteur);
  }, [url]);

  return null;
}
