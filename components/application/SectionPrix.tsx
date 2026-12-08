import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { SimulateurPrix, type LogementPrix } from '@/components/application/SimulateurPrix';
import type { TextesTelechargement } from '@/content/application-telechargement';

/**
 * « Voir le prix de mon ménage » : photo d'une vraie intervention (accord
 * écrit du client) et simulateur de prix, sur fond bleu très clair.
 */
export function SectionPrix({
  logements,
  boutique,
  textes,
  textesSimulateur,
}: {
  logements: LogementPrix[];
  boutique: 'ios' | 'android';
  textes: TextesTelechargement['prix'];
  textesSimulateur: TextesTelechargement['simulateur'];
}) {
  return (
    <section className="bg-brand-50 py-14 dark:bg-paper md:py-20" aria-labelledby="prix-menage">
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand-600">
              {textes.surtitre}
            </p>
            <h2
              id="prix-menage"
              className="mt-3 font-display text-[1.7rem] font-bold leading-tight text-navy-900 md:text-[2.2rem]"
            >
              {textes.titre}
            </h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">{textes.introduction}</p>
            <Image
              src="/images/interventions/salon-apres-menage-studio-casablanca.jpg"
              alt={textes.photoAlt}
              width={1080}
              height={1350}
              sizes="(max-width: 1024px) 92vw, 420px"
              className="mt-6 aspect-[4/3] w-full rounded-3xl object-cover shadow-[var(--shadow-soft)] lg:aspect-[4/5]"
            />
            <p className="mt-2 text-[0.8rem] text-ink-soft">{textes.photoLegende}</p>
          </div>
          <SimulateurPrix logements={logements} boutique={boutique} textes={textesSimulateur} />
        </div>
      </Container>
    </section>
  );
}
