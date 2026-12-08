import Link from 'next/link';
import { Check, ChevronRight, MessageCircle } from 'lucide-react';
import { mentionOuverture, reservationsOuvertes } from '@/config/ouverture';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { AppleGlyph, GooglePlayGlyph } from '@/components/ui/StoreButtons';
import { LienBoutique } from '@/components/ui/LienBoutique';
import type { Crumb } from '@/components/ui/Breadcrumbs';
import type { PrixCle, Systeme } from '@/components/application/Telechargement';
import type { TextesBoutiques } from '@/components/ui/StoreButtons';
import type { TextesTelechargement } from '@/content/application-telechargement';

/**
 * Haut de la page /application (maquette du 08/12/2026) : dégradé de marque,
 * texte blanc, un seul bouton de téléchargement et un téléphone montrant un
 * écran réel de l'application.
 *
 * L'écran affiché est une capture réelle du compte client (iPhone, 08/12/2026),
 * dont seule la barre d'état (heure, réseau, batterie) a été recouverte. Pour
 * en changer, il suffit de modifier `CAPTURE` : aucun écran n'est dessiné ou
 * reconstitué ici.
 */
const CAPTURE = '/images/app/ecran-2026-12-catalogue.jpg';

/** Repère du bouton principal : la barre fixe n'apparaît qu'une fois celui-ci hors de l'écran. */
export const ID_BOUTON_PRINCIPAL = 'telechargement-principal';

const boutiques = {
  ios: { haut: 'Télécharger dans l’', bas: 'App Store', aria: 'Télécharger dans l’App Store', Glyphe: AppleGlyph },
  android: { haut: 'Disponible sur', bas: 'Google Play', aria: 'Télécharger sur Google Play', Glyphe: GooglePlayGlyph },
} as const;

function Bouton({ boutique, traduits }: { boutique: 'ios' | 'android'; traduits?: TextesBoutiques }) {
  const { Glyphe } = boutiques[boutique];
  const { haut, bas, aria } = traduits?.[boutique] ?? boutiques[boutique];
  return (
    <LienBoutique
      boutique={boutique}
      ariaLabel={`${aria} — application ${siteConfig.name}`}
      className="inline-flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-white px-6 text-night shadow-[0_22px_48px_-20px_rgba(2,20,45,0.75)] transition-transform duration-300 active:scale-[0.98] sm:w-auto sm:min-w-[17rem]"
    >
      <Glyphe className="h-7 w-7 shrink-0" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.14em] text-night/65">{haut}</span>
        <span className="mt-1 font-display text-[1.2rem] font-bold">{bas}</span>
      </span>
    </LienBoutique>
  );
}

export function HeroApplication({
  crumbs,
  systeme,
  prixMin,
  prixCles,
  whatsapp,
  textes,
  boutiquesTraduites,
  libelleFil = 'Fil d’Ariane',
}: {
  crumbs: Crumb[];
  systeme: Systeme;
  prixMin: string | null;
  prixCles: PrixCle[];
  whatsapp: string | null;
  textes: TextesTelechargement['hero'];
  /** Libellés des badges des boutiques sur les pages traduites. */
  boutiquesTraduites?: TextesBoutiques;
  libelleFil?: string;
}) {
  const premier = systeme === 'ios' ? 'ios' : 'android';
  const second = premier === 'ios' ? 'android' : 'ios';

  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-brand)] text-white">
      {/* Halos : donnent de la profondeur au dégradé sans image à charger. */}
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(127,222,214,0.32),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-40 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(4,24,44,0.55),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-x-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <div className="pb-10 pt-8 md:pt-12 lg:pb-20 lg:pt-16">
            <nav aria-label={libelleFil} className="text-sm">
              <ol className="flex flex-wrap items-center gap-1.5 text-white/70">
                {crumbs.map((item, index) => (
                  <li key={item.path} className="flex items-center gap-1.5">
                    {index === crumbs.length - 1 ? (
                      <span aria-current="page" className="font-medium text-white">
                        {item.name}
                      </span>
                    ) : (
                      <>
                        <Link href={item.path} className="hover:text-white">
                          {item.name}
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5 text-white/45 rtl:-scale-x-100" aria-hidden="true" />
                      </>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal-soft" />
              {textes.surtitre}
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.1rem,1.35rem+3.4vw,3.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              {textes.titreDebut}{' '}
              {/* L'italique serif ne s'applique pas à l'arabe, où il déforme les lettres. */}
              <span className="text-brand-100 ltr:font-serif ltr:font-medium ltr:italic">{textes.titreAccent}</span>
            </h1>

            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/85 md:text-[1.15rem]">
              {textes.introduction}
            </p>

            {prixMin ? (
              <p className="mt-6 text-[1.05rem] font-semibold text-white">
                {textes.prixAvant}{' '}
                <span className="font-display text-[1.7rem] font-extrabold tracking-[-0.02em]">{prixMin}</span>
                {textes.prixApres}
              </p>
            ) : null}

            {!reservationsOuvertes ? (
              <p className="mt-3 text-[0.95rem] font-semibold">{mentionOuverture.fr}</p>
            ) : null}

            <div id={ID_BOUTON_PRINCIPAL} className="mt-6">
              <Bouton boutique={premier} traduits={boutiquesTraduites} />
            </div>
            <p className="mt-3 text-[0.9rem] text-white/80">
              {textes.aussiSur}{' '}
              <LienBoutique boutique={second} className="font-semibold text-white underline underline-offset-4">
                {boutiques[second].bas}
              </LienBoutique>
              .
            </p>

            {prixCles.length > 0 ? (
              <ul className="mt-7 grid max-w-xl grid-cols-3 gap-2.5">
                {prixCles.map((item) => (
                  <li
                    key={item.libelle}
                    className="rounded-2xl border border-white/20 bg-white/10 px-1.5 py-3 text-center backdrop-blur-sm"
                  >
                    <span className="block text-[0.66rem] font-semibold uppercase tracking-[0.06em] text-white/75">
                      {item.libelle}
                    </span>
                    <span className="mt-1 block text-[0.72rem] text-white/70">{textes.des}</span>
                    <span className="block whitespace-nowrap font-display text-[1.08rem] font-extrabold leading-tight text-white">
                      {item.prix}
                    </span>
                    {item.suffixe ? <span className="block text-[0.7rem] text-white/70">{item.suffixe}</span> : null}
                  </li>
                ))}
              </ul>
            ) : null}

            <ul className="mt-6 grid max-w-xl gap-2.5 sm:grid-cols-2">
              {textes.atouts.map((atout) => (
                <li key={atout} className="flex items-center gap-2.5 text-[0.95rem] text-white/95">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <Check className="h-3 w-3" aria-hidden="true" strokeWidth={3} />
                  </span>
                  {atout}
                </li>
              ))}
            </ul>

            {whatsapp ? (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-[0.95rem] font-semibold text-white underline decoration-white/40 underline-offset-4"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {textes.whatsapp}
              </a>
            ) : null}
          </div>

          {/* Téléphone : entier sur ordinateur, il dépasse du bas du bloc sur téléphone. */}
          <div className="relative -mb-40 flex justify-center lg:mb-0 lg:justify-end lg:self-end">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28),transparent_70%)] blur-2xl"
            />
            <div className="relative lg:translate-y-16">
              <PhoneFrame src={CAPTURE} alt={textes.captureAlt} width={270} sizes="270px" priority />
              {prixMin ? (
                <p className="absolute -start-6 top-20 rounded-2xl bg-white px-3.5 py-2.5 text-night shadow-[0_18px_40px_-18px_rgba(2,20,45,0.7)] sm:-start-14">
                  <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    {textes.pastillePrix}
                  </span>
                  <span className="block font-display text-[1.15rem] font-extrabold leading-tight">{prixMin}</span>
                </p>
              ) : null}
              <p className="absolute -end-5 top-52 flex items-center gap-2 rounded-2xl bg-night px-3.5 py-2.5 text-[0.8rem] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(2,20,45,0.8)] sm:-end-12 lg:-end-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-brand">
                  <Check className="h-3 w-3 text-night" aria-hidden="true" strokeWidth={3} />
                </span>
                {textes.pastilleProduits}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
