'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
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
 * « Voir le prix de mon ménage » : le visiteur choisit son logement et voit
 * ses prix avant de télécharger. Les montants viennent de la grille de
 * /tarifs, passée par la page : rien n'est écrit ici.
 */
export type TextesSimulateur = {
  typeLogement: string;
  prixFixe: string;
  abonnementTitre: string;
  abonnementDetail: string;
  note: string;
  bouton: string;
};

const textesFrancais: TextesSimulateur = {
  typeLogement: 'Type de logement',
  prixFixe: 'prix fixe, connu avant de réserver',
  abonnementTitre: 'Abonnement 4 passages',
  abonnementDetail: 'par mois, sans engagement de durée',
  note: 'Produits et matériel inclus. Le prix exact, options comprises, s’affiche dans l’application avant de réserver.',
  bouton: 'Réserver dans l’application',
};

export function SimulateurPrix({
  logements,
  boutique,
  textes = textesFrancais,
}: {
  logements: LogementPrix[];
  boutique: 'ios' | 'android';
  textes?: TextesSimulateur;
}) {
  const [choisi, setChoisi] = useState(logements[0]?.id ?? '');
  const logement = logements.find((item) => item.id === choisi) ?? logements[0];
  if (!logement) return null;

  const [premiere, ...autres] = logement.formules;

  return (
    <div className="rounded-[1.75rem] border border-brand-100 bg-surface p-4 shadow-[0_30px_70px_-40px_rgba(4,68,138,0.55)] md:p-6">
      <div role="tablist" aria-label={textes.typeLogement} className="grid grid-cols-2 gap-2">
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
                'rounded-2xl border px-3.5 py-3 text-start transition-colors duration-200',
                actif
                  ? 'border-transparent bg-night text-white shadow-[0_14px_30px_-18px_rgba(6,36,66,0.9)]'
                  : 'border-[var(--border)] bg-paper/70 text-navy-800 hover:border-brand-line-strong',
              )}
            >
              <span className="block font-display text-[0.95rem] font-bold leading-tight">{item.titre}</span>
              <span className={cn('mt-0.5 block text-[0.75rem]', actif ? 'text-white/75' : 'text-ink-soft')}>
                {item.precision}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        {/* Le prix d'entrée du logement choisi, en grand. `key` relance l'apparition à chaque choix. */}
        {premiere ? (
          <div
            key={logement.id}
            className="prix-apparition relative mt-4 overflow-hidden rounded-3xl bg-[image:var(--gradient-brand)] px-5 py-6 text-white"
          >
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(127,222,214,0.4),transparent_70%)]"
            />
            <p className="relative text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/80">
              {premiere.nom}
              {premiere.duree ? ` · ${premiere.duree}` : ''}
            </p>
            <p className="relative mt-1 font-display text-[clamp(2.6rem,2rem+3vw,3.4rem)] font-extrabold leading-none tracking-[-0.03em]">
              {premiere.prix}
            </p>
            <p className="relative mt-2 text-[0.9rem] text-white/85">
              {logement.titre} · {textes.prixFixe}
            </p>
          </div>
        ) : null}

        <ul className="mt-2 divide-y divide-[var(--border)]">
          {autres.map((formule) => (
            <li key={formule.nom} className="flex items-baseline justify-between gap-4 px-1 py-3.5">
              <span>
                <span className="block font-display text-[1rem] font-semibold text-navy-800">{formule.nom}</span>
                {formule.duree ? <span className="text-[0.85rem] text-ink-soft">{formule.duree}</span> : null}
              </span>
              <span className="shrink-0 font-display text-[1.4rem] font-extrabold text-navy-900">
                {formule.prix}
              </span>
            </li>
          ))}
        </ul>

        {logement.abonnement ? (
          <div className="mt-1 flex items-center justify-between gap-4 rounded-2xl bg-brand-50 px-4 py-3.5 dark:bg-paper-deep">
            <span>
              <span className="block font-display text-[1rem] font-semibold text-navy-800">
                {textes.abonnementTitre}
              </span>
              <span className="text-[0.85rem] text-ink-soft">{textes.abonnementDetail}</span>
            </span>
            <span className="shrink-0 font-display text-[1.4rem] font-extrabold text-brand-600">
              {logement.abonnement.prix}
            </span>
          </div>
        ) : null}
      </div>

      <p className="mt-4 flex items-start gap-2 text-[0.85rem] text-ink-soft">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        {textes.note}
      </p>

      <LienBoutique
        boutique={boutique}
        className="mt-4 flex h-14 w-full items-center justify-center rounded-2xl bg-night px-4 text-center font-display text-[1.02rem] font-bold text-white"
      >
        {textes.bouton}
      </LienBoutique>
    </div>
  );
}
