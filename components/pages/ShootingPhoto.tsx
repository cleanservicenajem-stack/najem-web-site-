import type { Metadata } from 'next';
import Image from 'next/image';
import { Check } from 'lucide-react';
import type { FaqItem } from '@/config/faq';
import { cheminEn, type Langue } from '@/config/i18n';
import { absoluteUrl, siteConfig } from '@/config/site';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/ui/Container';
import { Accordion } from '@/components/ui/Accordion';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { Pill } from '@/components/ui/Pill';
import { FinalCta } from '@/components/home/FinalCta';
import { Reveal } from '@/components/animations/Reveal';
import { StructuredData } from '@/components/seo/StructuredData';
import { communs } from '@/content/i18n/commun';
import {
  CHEMIN_SHOOTING,
  PHOTO_PRINCIPALE,
  formuleStudio,
  formuleVilla,
  formulesShooting,
  photosPortfolio,
  prixMinShooting,
  textesShooting,
} from '@/content/shooting';
import { createMetadata } from '@/lib/seo';
import { ORGANIZATION_ID, breadcrumbSchema, faqSchema, webPageSchema, type JsonLd } from '@/lib/schema';
import { cn } from '@/lib/utils';

/**
 * Page « Shooting photo immobilier à Casablanca » (FR, EN, AR), ajoutée le
 * 05/12/2026. Les prix viennent tous de content/shooting.ts.
 */

const prix = (langue: Langue) => (montant: number): string =>
  langue === 'fr' ? `${new Intl.NumberFormat('fr-FR').format(montant)} DH` : communs[langue].prix(montant);

export const metadataShooting = (langue: Langue): Metadata => {
  const t = textesShooting[langue];
  const min = prix(langue)(prixMinShooting);
  return createMetadata({
    title: t.meta.titre(min),
    titreComplet: true,
    description: t.meta.description(min),
    path: cheminEn(langue, CHEMIN_SHOOTING),
    image: PHOTO_PRINCIPALE,
  });
};

const questions = (langue: Langue): FaqItem[] => {
  const p = prix(langue);
  return textesShooting[langue].questions.items.map((item) => ({
    id: item.id,
    category: 'pratique' as const,
    question: item.question,
    answer: [item.reponse(p)],
  }));
};

const serviceSchema = (langue: Langue): JsonLd => {
  const t = textesShooting[langue];
  const url = absoluteUrl(cheminEn(langue, CHEMIN_SHOOTING));
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: t.schema.nomService,
    serviceType: t.schema.typeService,
    url,
    image: absoluteUrl(PHOTO_PRINCIPALE),
    provider: { '@id': ORGANIZATION_ID },
    areaServed: siteConfig.serviceAreas.map((area) => ({ '@type': 'City', name: area.name })),
    offers: formulesShooting.map((formule) => ({
      '@type': 'Offer',
      name: t.schema.offre(t.prix.logements[formule.id], formule.photos),
      price: String(formule.prix),
      priceCurrency: 'MAD',
      url,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.schema.option,
      itemListElement: formulesShooting.map((formule) => ({
        '@type': 'Offer',
        name: `${t.schema.option} - ${t.prix.logements[formule.id]}`,
        price: String(formule.option360),
        priceCurrency: 'MAD',
      })),
    },
  };
};

/** Cinq photos en éventail (grand écran) ; défilement horizontal sur mobile. */
function Portfolio({ langue }: { langue: Langue }) {
  const t = textesShooting[langue].portfolio;
  const eventail = [
    { photo: 1, classe: '-rotate-[10deg] -translate-x-[150%] translate-y-6' },
    { photo: 3, classe: '-rotate-[5deg] -translate-x-[78%] translate-y-1' },
    { photo: 0, classe: 'z-10 -translate-x-1/2' },
    { photo: 5, classe: 'rotate-[5deg] -translate-x-[22%] translate-y-1' },
    { photo: 6, classe: 'rotate-[10deg] translate-x-[50%] translate-y-6' },
  ];

  return (
    <section className="overflow-hidden bg-paper py-16 md:py-24" aria-labelledby="shooting-portfolio">
      <Container>
        <Reveal>
          <h2
            id="shooting-portfolio"
            className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.1rem)] font-bold leading-tight text-navy-900"
          >
            {t.titre}
          </h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">{t.texte}</p>
        </Reveal>

        {/* Grand écran : éventail. Les photos s'écartent un peu au survol. */}
        <div className="group relative mx-auto mt-12 hidden h-[30rem] max-w-5xl lg:block" dir="ltr">
          {eventail.map(({ photo, classe }) => (
            <figure
              key={photo}
              className={cn(
                'absolute left-1/2 top-0 w-60 overflow-hidden rounded-[20px] border-4 border-surface shadow-[var(--shadow-soft)] transition-transform duration-500 ease-[var(--ease-out-soft)] hover:z-20 hover:-translate-y-3',
                classe,
              )}
            >
              <Image
                src={photosPortfolio[photo] ?? PHOTO_PRINCIPALE}
                alt={t.alts[photo] ?? ''}
                width={1013}
                height={1800}
                sizes="240px"
                className="aspect-[9/16] h-auto w-full object-cover"
              />
            </figure>
          ))}
        </div>

        {/* Mobile et tablette : les 7 photos, en défilement horizontal. */}
        <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 lg:hidden">
          {photosPortfolio.map((src, index) => (
            <li key={src} className="w-[62%] shrink-0 snap-center sm:w-[38%]">
              <Image
                src={src}
                alt={t.alts[index] ?? ''}
                width={1013}
                height={1800}
                sizes="(max-width: 640px) 62vw, 38vw"
                className="aspect-[9/16] h-auto w-full rounded-[20px] object-cover shadow-[var(--shadow-soft)]"
              />
            </li>
          ))}
        </ul>

        {/* Grand écran : les deux photos qui ne sont pas dans l'éventail. */}
        <ul className="mx-auto mt-6 hidden max-w-3xl grid-cols-2 gap-6 lg:grid">
          {[2, 4].map((index) => (
            <li key={index}>
              <Image
                src={photosPortfolio[index] ?? PHOTO_PRINCIPALE}
                alt={t.alts[index] ?? ''}
                width={1013}
                height={1800}
                sizes="380px"
                className="aspect-[4/5] h-auto w-full rounded-[20px] object-cover shadow-[var(--shadow-soft)]"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Encart vers la page, pour la page Services (FR, EN, AR). */
export function ShootingEncart({ langue }: { langue: Langue }) {
  const t = textesShooting[langue].encart;
  return (
    <Reveal className="mt-14">
      <div className="grid overflow-hidden rounded-3xl border border-brand-line bg-[image:var(--gradient-brand-soft)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
        <div className="p-8 md:p-10">
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-brand-600">{t.surtitre}</p>
          <h2 className="mt-2 font-display text-[1.5rem] font-bold text-navy-900">{t.titre}</h2>
          <p className="mt-3 max-w-xl text-[0.975rem] leading-relaxed text-ink-soft">
            {t.texte(prix(langue)(prixMinShooting))}
          </p>
          <div className="mt-6">
            <ArrowLink href={cheminEn(langue, CHEMIN_SHOOTING)}>{t.lien}</ArrowLink>
          </div>
        </div>
        <div className="relative hidden min-h-[16rem] md:block">
          <Image
            src={PHOTO_PRINCIPALE}
            alt={textesShooting[langue].portfolio.alts[0] ?? ''}
            fill
            sizes="320px"
            className="object-cover"
          />
        </div>
      </div>
    </Reveal>
  );
}

export function ShootingPhotoPage({ langue }: { langue: Langue }) {
  const t = textesShooting[langue];
  const p = prix(langue);
  const faq = questions(langue);
  const international = langue !== 'fr';
  const boutiques = langue !== 'fr' ? communs[langue].boutiques : undefined;
  const crumbs = [
    { name: t.fil.accueil, path: cheminEn(langue, '/') },
    { name: t.fil.page, path: cheminEn(langue, CHEMIN_SHOOTING) },
  ];
  const studio = formuleStudio;
  const villa = formuleVilla;

  return (
    <>
      <PageHero
        eyebrow={t.hero.surtitre}
        title={t.hero.titre}
        crumbs={crumbs}
        libelleFil={international ? t.fil.libelle : undefined}
        lead={<p>{t.hero.chapo(p(prixMinShooting))}</p>}
      >
        <StoreButtons textes={boutiques} />
      </PageHero>

      <section className="bg-surface py-16 md:py-24" aria-labelledby="shooting-valeur">
        <Container>
          <Reveal>
            <h2
              id="shooting-valeur"
              className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.1rem)] font-bold leading-tight text-navy-900"
            >
              {t.valeur.titre}
            </h2>
            <p className="mt-4 max-w-3xl text-[1.02rem] leading-relaxed text-ink">{t.valeur.intro}</p>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {t.valeur.usages.map((usage) => (
              <li key={usage.titre} className="rounded-[20px] border border-[var(--border)] bg-paper p-7">
                <h3 className="font-display text-[1.15rem] font-semibold text-navy-800">{usage.titre}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{usage.texte}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex max-w-3xl items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
            {t.valeur.fidelite}
          </p>
        </Container>
      </section>

      <section
        className="border-t border-[var(--border)] bg-surface py-16 md:py-24"
        aria-labelledby="shooting-fonctionnement"
      >
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)] lg:gap-20">
            <Reveal>
              <h2
                id="shooting-fonctionnement"
                className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.1rem)] font-bold leading-tight text-navy-900"
              >
                {t.fonctionnement.titre}
              </h2>
              <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-ink">
                {t.fonctionnement.paragraphes.map((paragraphe) => (
                  <p key={paragraphe.slice(0, 28)}>{paragraphe}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-[1.25rem] font-semibold text-navy-900">
                {t.pourQui.titre}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {t.pourQui.liste.map((item) => (
                  <li key={item}>
                    <Pill dot={false}>{item}</Pill>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <Portfolio langue={langue} />

      <section className="bg-surface py-16 md:py-24" aria-labelledby="shooting-prix">
        <Container>
          <Reveal>
            <h2
              id="shooting-prix"
              className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.1rem)] font-bold leading-tight text-navy-900"
            >
              {t.prix.titre}
            </h2>
            <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">{t.prix.texte}</p>
          </Reveal>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-[var(--border)] bg-surface">
            <table className="w-full min-w-[34rem] text-start text-[0.95rem]">
              <caption className="sr-only">{t.prix.legende}</caption>
              <thead>
                <tr className="border-b border-[var(--border)] text-[0.8rem] uppercase tracking-[0.1em] text-navy-800">
                  <th scope="col" className="px-6 py-4 text-start font-semibold">{t.prix.colonnes.logement}</th>
                  <th scope="col" className="px-6 py-4 text-start font-semibold">{t.prix.colonnes.photos}</th>
                  <th scope="col" className="px-6 py-4 text-end font-semibold">{t.prix.colonnes.prix}</th>
                  <th scope="col" className="px-6 py-4 text-end font-semibold">{t.prix.colonnes.option}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-ink">
                {formulesShooting.map((formule) => (
                  <tr key={formule.id}>
                    <td className="px-6 py-4 font-medium text-navy-800">{t.prix.logements[formule.id]}</td>
                    <td className="px-6 py-4 text-ink-soft">{t.prix.photos(formule.photos)}</td>
                    <td className="px-6 py-4 text-end font-semibold text-brand-600">
                      <bdi>{p(formule.prix)}</bdi>
                    </td>
                    <td className="px-6 py-4 text-end text-ink-soft">
                      <bdi>+ {p(formule.option360)}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.925rem] text-ink-soft">{t.prix.note}</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h3 className="font-display text-[1.25rem] font-semibold text-navy-900">{t.visite.titre}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-soft">
                {t.visite.texte(p(studio.option360), p(villa.option360))}
              </p>
            </Reveal>
            <Reveal>
              <h3 className="font-display text-[1.25rem] font-semibold text-navy-900">{t.inclus.titre}</h3>
              <ul className="mt-4 space-y-2.5">
                {t.inclus.liste.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-24" aria-labelledby="shooting-savoir">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <h2 id="shooting-savoir" className="font-display text-[1.4rem] font-semibold text-navy-900">
                {t.bonASavoir.titre}
              </h2>
              <ul className="mt-6 space-y-3">
                {t.bonASavoir.liste.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-surface px-4 py-3.5 text-[0.925rem] text-ink"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <h2 className="font-display text-[1.4rem] font-semibold text-navy-900">{t.liens.titre}</h2>
              <div className="mt-6 flex flex-col items-start gap-3">
                <ArrowLink href={cheminEn(langue, '/services/grand-nettoyage')}>{t.liens.menage}</ArrowLink>
                <ArrowLink href={cheminEn(langue, '/services/professionnels')}>
                  {t.liens.professionnels}
                </ArrowLink>
                {t.liens.devisPro ? <ArrowLink href="/devis-pro">{t.liens.devisPro}</ArrowLink> : null}
                <ArrowLink href={cheminEn(langue, '/tarifs')}>{t.liens.tarifs}</ArrowLink>
                <ArrowLink href={cheminEn(langue, '/application')}>{t.liens.application}</ArrowLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-24" aria-labelledby="shooting-questions">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2
                id="shooting-questions"
                className="font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.1rem)] font-bold leading-tight text-navy-900"
              >
                {t.questions.titre}
              </h2>
            </Reveal>
            <Accordion className="mt-6" items={faq} />
          </div>
        </Container>
      </section>

      <FinalCta langue={langue} />

      <StructuredData
        id="shooting-photo-schema"
        data={[
          webPageSchema({
            path: cheminEn(langue, CHEMIN_SHOOTING),
            name: t.schema.nomPage,
            description: t.schema.descriptionPage,
            primaryImage: PHOTO_PRINCIPALE,
            langue,
          }),
          breadcrumbSchema(crumbs),
          serviceSchema(langue),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
