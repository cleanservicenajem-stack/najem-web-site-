'use client';

import { useState } from 'react';
import { LienBoutique } from '@/components/ui/LienBoutique';
import { cn } from '@/lib/utils';

export type LogementPrix = {
  id: string;
  titre: string;
  precision: string;
  formules: { nom: string; prix: string; duree: string }[];
  abonnement: { prix: string; contenu: string } | null;
};

/**
 * « Voir le prix de mon ménage » (08/12/2026) : le visiteur choisit son
 * logement et voit ses prix avant de télécharger. Les montants viennent de la
 * grille de /tarifs, passée par la page : rien n'est écrit ici.
 */
export function SimulateurPrix({
  logements,
  boutique,
}: {
  logements: LogementPrix[];
  boutique: 'ios' | 'android';
}) {
  const [choisi, setChoisi] = useState(logements[0]?.id ?? '');
  const logement = logements.find((item) => item.id === choisi) ?? logements[0];
  if (!logement) return null;

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-surface p-5 shadow-[var(--shadow-soft)] md:p-7">
      <div role="tablist" aria-label="Type de logement" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {logements.map((item) => {
          const actif = item.id === logement.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={actif}
              onClick={() => setChoisi(item.id)}
              className={cn(
                'rounded-2xl border px-3 py-3 text-start transition-colors',
                actif
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-[var(--border)] bg-paper/60 text-navy-800',
              )}
            >
              <span className="block font-display text-[0.95rem] font-bold leading-tight">{item.titre}</span>
              <span className={cn('mt-0.5 block text-[0.75rem]', actif ? 'text-white/85' : 'text-ink-soft')}>
                {item.precision}
              </span>
            </button>
          );
        })}
      </div>

      <ul role="tabpanel" className="mt-5 divide-y divide-[var(--border)]">
        {logement.formules.map((formule) => (
          <li key={formule.nom} className="flex items-baseline justify-between gap-4 py-3.5">
            <span>
              <span className="block font-display text-[1rem] font-semibold text-navy-800">{formule.nom}</span>
              {formule.duree ? <span className="text-[0.85rem] text-ink-soft">{formule.duree}</span> : null}
            </span>
            <span className="shrink-0 font-display text-[1.25rem] font-extrabold text-navy-900">{formule.prix}</span>
          </li>
        ))}
        {logement.abonnement ? (
          <li className="flex items-baseline justify-between gap-4 py-3.5">
            <span>
              <span className="block font-display text-[1rem] font-semibold text-navy-800">
                Abonnement 4 passages
              </span>
              <span className="text-[0.85rem] text-ink-soft">par mois, sans engagement de durée</span>
            </span>
            <span className="shrink-0 font-display text-[1.25rem] font-extrabold text-brand-600">
              {logement.abonnement.prix}
            </span>
          </li>
        ) : null}
      </ul>

      <p className="mt-3 text-[0.85rem] text-ink-soft">
        Produits et matériel inclus. Le prix exact, options comprises, s’affiche dans l’application avant de
        réserver.
      </p>

      <LienBoutique
        boutique={boutique}
        className="mt-5 flex h-14 w-full items-center justify-center rounded-2xl bg-night px-4 text-center font-display text-[1.02rem] font-bold text-white"
      >
        Réserver dans l’application
      </LienBoutique>
    </div>
  );
}
