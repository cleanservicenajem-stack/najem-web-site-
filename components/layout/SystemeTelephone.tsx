'use client';

import { useEffect } from 'react';

/**
 * Note le téléphone du visiteur sur la page (`data-systeme` sur <html>). La
 * feuille de style s'en sert pour placer en premier le bouton de sa boutique
 * (voir `globals.css`). Sans JavaScript, l'ordre par défaut reste affiché.
 */
export function SystemeTelephone() {
  useEffect(() => {
    const agent = navigator.userAgent;
    const systeme = /android/i.test(agent) ? 'android' : /iphone|ipad|ipod/i.test(agent) ? 'ios' : 'autre';
    document.documentElement.dataset.systeme = systeme;
  }, []);

  return null;
}
