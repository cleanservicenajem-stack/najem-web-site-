import { Check, MessageCircle } from 'lucide-react';
import { mentionOuverture, reservationsOuvertes } from '@/config/ouverture';
import { siteConfig } from '@/config/site';
import { AppleGlyph, GooglePlayGlyph } from '@/components/ui/StoreButtons';
import { LienBoutique } from '@/components/ui/LienBoutique';
import { cn } from '@/lib/utils';

/**
 * Boutons de téléchargement de la page /application (08/12/2026).
 *
 * Constat Vercel du 08/12 : 98 % des visiteurs de /application sont sur
 * téléphone (Android 82 %, iPhone 17 %), venus des publicités. Le bouton de
 * leur téléphone passe en premier et en grand ; l'autre reste proposé. Les
 * liens passent par les pages de passage /reserver/…, qui comptent les clics.
 */

export type Systeme = 'ios' | 'android' | 'autre';

export const detecterSysteme = (agent: string): Systeme => {
  if (/android/i.test(agent)) return 'android';
  if (/iphone|ipad|ipod/i.test(agent)) return 'ios';
  return 'autre';
};

const boutons = {
  ios: { haut: 'Télécharger dans l’', bas: 'App Store', aria: 'Télécharger dans l’App Store', Glyphe: AppleGlyph },
  android: { haut: 'Disponible sur', bas: 'Google Play', aria: 'Télécharger sur Google Play', Glyphe: GooglePlayGlyph },
} as const;

function BoutonBoutique({
  boutique,
  principal,
  className,
}: {
  boutique: 'ios' | 'android';
  principal: boolean;
  className?: string;
}) {
  const { haut, bas, aria, Glyphe } = boutons[boutique];
  return (
    <LienBoutique
      boutique={boutique}
      ariaLabel={`${aria} — application ${siteConfig.name}`}
      className={cn(
        'inline-flex items-center justify-center gap-3 rounded-2xl px-5 transition-transform duration-300 active:scale-[0.98]',
        principal
          ? 'h-16 w-full bg-night text-white shadow-[0_18px_40px_-18px_rgba(6,36,66,0.7)] sm:w-auto sm:min-w-[17rem]'
          : 'h-[3.25rem] border border-[var(--border)] bg-surface text-navy-800',
        className,
      )}
    >
      <Glyphe className={principal ? 'h-7 w-7 shrink-0' : 'h-5 w-5 shrink-0'} />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.14em] opacity-70">{haut}</span>
        <span className={cn('mt-1 font-display font-bold', principal ? 'text-[1.2rem]' : 'text-[0.95rem]')}>
          {bas}
        </span>
      </span>
    </LienBoutique>
  );
}

const ordre = (systeme: Systeme): ['ios' | 'android', 'ios' | 'android'] =>
  systeme === 'ios' ? ['ios', 'android'] : ['android', 'ios'];

export type PrixCle = { libelle: string; prix: string; suffixe?: string };

/**
 * Bloc principal : un seul gros bouton, celui du téléphone du visiteur.
 * L'autre boutique reste accessible par un simple lien (sur ordinateur, les
 * deux boutons sont proposés).
 */
export function BlocTelechargement({
  systeme,
  prixMin,
  prixCles = [],
  atouts,
  whatsapp = null,
}: {
  systeme: Systeme;
  prixMin: string | null;
  prixCles?: PrixCle[];
  atouts: string[];
  whatsapp?: string | null;
}) {
  const [premier, second] = ordre(systeme);

  return (
    <div className="max-w-xl">
      {prixMin ? (
        <p className="text-[1.05rem] font-semibold text-navy-800">
          Ménage à domicile dès <span className="text-[1.35rem] font-extrabold text-brand-600">{prixMin}</span>,
          prix affiché avant de réserver.
        </p>
      ) : null}

      {!reservationsOuvertes ? (
        <p className="mt-3 text-[0.95rem] font-semibold text-navy-800">{mentionOuverture.fr}</p>
      ) : null}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <BoutonBoutique boutique={premier} principal />
        {systeme === 'autre' ? <BoutonBoutique boutique={second} principal /> : null}
      </div>

      {systeme !== 'autre' ? (
        <p className="mt-3 text-[0.9rem] text-ink-soft">
          Gratuite. Aussi disponible sur{' '}
          <LienBoutique boutique={second} className="font-semibold text-brand-600 underline underline-offset-4">
            {boutons[second].bas}
          </LienBoutique>
          .
        </p>
      ) : null}

      {prixCles.length > 0 ? (
        <ul className="mt-6 grid grid-cols-3 gap-2">
          {prixCles.map((item) => (
            <li
              key={item.libelle}
              className="rounded-2xl border border-[var(--border)] bg-surface px-1.5 py-3 text-center shadow-[var(--shadow-soft)]"
            >
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.04em] text-ink-soft">
                {item.libelle}
              </span>
              <span className="mt-1 block text-[0.72rem] text-ink-soft">dès</span>
              <span className="block whitespace-nowrap font-display text-[1.02rem] font-extrabold leading-tight text-navy-900">
                {item.prix}
              </span>
              {item.suffixe ? <span className="block text-[0.72rem] text-ink-soft">{item.suffixe}</span> : null}
            </li>
          ))}
        </ul>
      ) : null}

      {atouts.length > 0 ? (
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {atouts.map((atout) => (
            <li key={atout} className="flex items-center gap-2 text-[0.95rem] text-ink">
              <Check className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              {atout}
            </li>
          ))}
        </ul>
      ) : null}

      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-surface px-5 text-[0.95rem] font-semibold text-navy-800"
        >
          <MessageCircle className="h-5 w-5 text-brand-600" aria-hidden="true" />
          Une question ? Écrivez-nous sur WhatsApp
        </a>
      ) : null}
    </div>
  );
}

/**
 * Barre fixée en bas de l'écran, sur téléphone seulement : le bouton de
 * téléchargement reste à portée de pouce pendant toute la lecture.
 */
export function BarreTelechargement({ systeme }: { systeme: Systeme }) {
  const [premier] = ordre(systeme);
  const { bas, Glyphe } = boutons[premier];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-surface/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur md:hidden">
      <LienBoutique
        boutique={premier}
        ariaLabel={`Télécharger l’application ${siteConfig.name} sur ${bas}`}
        className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-night font-display text-[1.05rem] font-bold text-white"
      >
        <Glyphe className="h-6 w-6 shrink-0" />
        Télécharger l’application gratuite
      </LienBoutique>
    </div>
  );
}
