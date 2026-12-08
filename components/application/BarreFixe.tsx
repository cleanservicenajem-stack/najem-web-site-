'use client';

import { useEffect, useRef } from 'react';
import { siteConfig } from '@/config/site';
import { AppleGlyph, GooglePlayGlyph } from '@/components/ui/StoreButtons';
import { LienBoutique } from '@/components/ui/LienBoutique';

/**
 * Barre de téléchargement fixée en bas de l'écran, sur téléphone seulement.
 *
 * Elle reste cachée tant que le bouton principal du haut de page est visible :
 * le visiteur ne voit jamais deux boutons de téléchargement à la fois. Sans
 * JavaScript, elle reste cachée et le bouton du haut suffit.
 */
export function BarreFixe({
  boutique,
  repere,
  libelle = 'Télécharger l’application gratuite',
  ariaLabel,
}: {
  boutique: 'ios' | 'android';
  repere: string;
  libelle?: string;
  ariaLabel?: string;
}) {
  const barre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cible = document.getElementById(repere);
    const element = barre.current;
    if (!cible || !element) return;

    const observateur = new IntersectionObserver(([entree]) => {
      element.dataset.visible = entree && !entree.isIntersecting ? 'oui' : 'non';
    });
    observateur.observe(cible);
    return () => observateur.disconnect();
  }, [repere]);

  const Glyphe = boutique === 'ios' ? AppleGlyph : GooglePlayGlyph;
  const nom = boutique === 'ios' ? 'l’App Store' : 'Google Play';

  return (
    <div
      ref={barre}
      data-visible="non"
      className="fixed inset-x-0 bottom-0 z-40 translate-y-full border-t border-[var(--border)] bg-surface/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur transition-transform duration-300 data-[visible=oui]:translate-y-0 md:hidden"
    >
      <LienBoutique
        boutique={boutique}
        ariaLabel={ariaLabel ?? `Télécharger l’application ${siteConfig.name} sur ${nom}`}
        className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[image:var(--gradient-brand)] font-display text-[1.05rem] font-bold text-white"
      >
        <Glyphe className="h-6 w-6 shrink-0" />
        {libelle}
      </LienBoutique>
    </div>
  );
}
