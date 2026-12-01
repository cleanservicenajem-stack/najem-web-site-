'use client';

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { FloatingPhone } from '@/components/animations/FloatingPhone';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { StoreButtons, type TextesBoutiques } from '@/components/ui/StoreButtons';
import { EASE_OUT } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/lib/hooks';

/** Un seul arc, repris du swoosh du logo : le décor reste discret. */
function HeroArc() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 720"
      className="absolute inset-x-0 top-0 h-full w-full text-brand-400/20"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-120 620C220 380 620 300 1020 360c220 33 380 110 560 220"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Textes fixes du héros pour les pages traduites. Sans eux, le français s’affiche.
 * `telecharger`, `decouvrir` et `disponibilite` ne sont plus affichés (accueil
 * simplifié du 30/11/2026) : ils restent dans le type pour ne pas toucher aux
 * fichiers de traduction.
 */
export type TextesHero = {
  telecharger: string;
  decouvrir: string;
  disponibilite: string;
  ecran: string;
  whatsapp?: string;
};

type HeroProps = {
  /** Slogan, affiché en grand. */
  badge: string;
  /** Titre descriptif (référencement), affiché en petit au-dessus du slogan, dans le même H1. */
  titre: string;
  /** Une phrase courte. */
  accroche: string;
  /** Mention tant que les réservations ne sont pas ouvertes (null : rien). */
  mention?: string | null;
  /** Lien WhatsApp (wa.me), null s’il n’est pas renseigné : le bouton disparaît. */
  whatsapp?: string | null;
  /** Pages traduites : textes fixes du héros. */
  textes?: TextesHero;
  /** Pages traduites : libellés des badges App Store et Google Play. */
  boutiques?: TextesBoutiques;
};

export function Hero({
  badge,
  titre,
  accroche,
  mention,
  whatsapp,
  textes,
  boutiques,
}: HeroProps) {
  const reduceMotion = usePrefersReducedMotion();

  // Les cibles d'animation restent identiques quelle que soit la préférence :
  // seule la durée tombe à zéro.
  const fade = (delay: number) => ({
    'data-reveal': '',
    initial: { opacity: 0, y: reduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : { duration: 0.8, delay, ease: EASE_OUT },
  });

  return (
    <section
      className="relative -mt-[var(--header-height)] overflow-hidden bg-[image:var(--gradient-brand-soft)] pb-20 pt-[calc(var(--header-height)+3.5rem)] md:pb-32 md:pt-[calc(var(--header-height)+6rem)]"
      aria-labelledby="hero-titre"
    >
      <HeroArc />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-32 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(23,168,238,0.16),transparent_68%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="max-w-2xl">
            <motion.h1 {...fade(0.05)} id="hero-titre">
              {/* Pas d’espacement des lettres en arabe : il couperait les liaisons. */}
              <span className="block text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-brand-600 rtl:text-[0.95rem] rtl:tracking-normal">
                {titre}
              </span>
              <span className="mt-5 block font-display text-[clamp(2.5rem,1.3rem+4.6vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-navy-900">
                {badge}
              </span>
            </motion.h1>

            <motion.p
              {...fade(0.25)}
              className="mt-7 max-w-lg text-[1.0625rem] leading-relaxed text-ink-soft md:text-[1.2rem]"
            >
              {accroche}
            </motion.p>

            {/* Les badges des magasins suffisent pour télécharger ; la mention
                d’ouverture passe en petit, sous les boutons. */}
            <motion.div {...fade(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
              <StoreButtons textes={boutiques} annonce={false} />
              {whatsapp ? (
                <Button
                  href={whatsapp}
                  external
                  variant="secondary"
                  size="lg"
                  icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                >
                  {textes?.whatsapp ?? 'WhatsApp'}
                </Button>
              ) : null}
            </motion.div>

            {mention ? (
              <motion.p {...fade(0.5)} className="mt-5 text-[0.85rem] text-ink-soft">
                {mention}
              </motion.p>
            ) : null}
          </div>

          {/* Téléphone : sur ordinateur seulement (décision de Houssam, 30/11/2026). */}
          <div className="relative hidden justify-center lg:flex lg:justify-end">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(23,168,238,0.3),transparent_70%)] blur-2xl"
            />
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, delay: 0.2, ease: EASE_OUT }}
              className="relative"
            >
              <FloatingPhone amplitude={7} duration={9}>
                <PhoneFrame
                  src="/images/app/ecran-2026-10-1.png"
                  alt={textes?.ecran ?? 'Écran d’accueil de l’application Najem Clean Service'}
                  width={270}
                  priority
                  sizes="(max-width: 768px) 58vw, 270px"
                  className="mx-auto"
                />
              </FloatingPhone>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
