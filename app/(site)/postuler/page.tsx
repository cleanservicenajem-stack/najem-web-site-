import type { Metadata } from 'next';
import { CalendarX, Clock, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StructuredData } from '@/components/seo/StructuredData';
import { createMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/config/site';
import { breadcrumbSchema, webPageSchema, type JsonLd } from '@/lib/schema';
import {
  CHEMIN_POSTULER,
  EMAIL_CANDIDATURE,
  OBJET_CANDIDATURE,
  conditions,
  darija,
  lienCandidature,
  mentionDonnees,
  nonEtudie,
  postes,
  questionsCandidature,
} from '@/content/recrutement';

/** Page « Postuler » (16/12/2026). Contenu et règles : content/recrutement.ts. */

const TITRE = 'Recrutement ménage à Casablanca : postuler chez Najem';
const DESCRIPTION =
  'Najem Clean Service recrute pour le ménage chez des particuliers à Casablanca : plein temps 9h-18h en priorité, mi-temps 11h-15h, repos le dimanche, salaire au SMIG.';
const DATE_PUBLICATION = '2026-12-16';

export function generateMetadata(): Metadata {
  return createMetadata({ title: TITRE, description: DESCRIPTION, path: CHEMIN_POSTULER });
}

const crumbs = [
  { name: 'Accueil', path: '/' },
  { name: 'Postuler', path: CHEMIN_POSTULER },
];

/** Offres d'emploi pour Google (résultats « Emplois »). Sans adresse précise ni montant. */
const offresSchema = (): JsonLd[] =>
  postes.map((poste) => ({
    '@type': 'JobPosting',
    '@id': `${absoluteUrl(CHEMIN_POSTULER)}#${poste.id}`,
    title: `Agent(e) de ménage à domicile, ${poste.titre.toLowerCase()} (${poste.horaires.toLowerCase()})`,
    description: `<p>${siteConfig.name} recrute pour le ménage chez des particuliers à Casablanca.</p><p>${poste.titre} : ${poste.horaires.toLowerCase()}, ${poste.repos.toLowerCase()}. ${poste.salaire}.</p><p>Obligatoire : ${conditions.join(' ')}</p><p>Candidature par e-mail à ${EMAIL_CANDIDATURE}, objet « ${OBJET_CANDIDATURE} ».</p>`,
    datePosted: DATE_PUBLICATION,
    employmentType: poste.typeSchema,
    hiringOrganization: {
      '@type': 'Organization',
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Casablanca',
        addressRegion: 'Casablanca-Settat',
        addressCountry: 'MA',
      },
    },
    directApply: false,
  }));

const icones = { horaires: Clock, repos: CalendarX };

export default function PostulerPage() {
  const lien = lienCandidature();

  return (
    <>
      <PageHero
        eyebrow="Recrutement"
        title="Rejoindre l’équipe Najem"
        lead="Najem Clean Service recrute pour le ménage chez des particuliers à Casablanca. Priorité au plein temps."
        crumbs={crumbs}
      />

      <section className="bg-surface py-16 md:py-20" aria-labelledby="postes-titre">
        <Container>
          <SectionHeading id="postes-titre" eyebrow="Les postes" title="Deux horaires possibles" />

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {postes.map((poste) => (
              <li
                key={poste.id}
                className="rounded-[20px] border border-[var(--border)] bg-paper/70 p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[1.4rem] font-bold text-navy-900">{poste.titre}</h3>
                  <span className="rounded-full bg-brand-600 px-3 py-1 text-[0.75rem] font-semibold text-white">
                    {poste.badge}
                  </span>
                </div>
                <ul className="mt-5 space-y-3 text-ink">
                  <li className="flex items-center gap-3">
                    <icones.horaires className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    {poste.horaires}
                  </li>
                  <li className="flex items-center gap-3">
                    <icones.repos className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    {poste.repos}
                  </li>
                  <li className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    {poste.salaire}
                  </li>
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-[20px] border border-[var(--border)] bg-surface p-7">
            <h3 className="font-display text-[1.2rem] font-bold text-navy-900">Obligatoire</h3>
            <ul className="mt-4 space-y-3 text-ink">
              {conditions.map((condition) => (
                <li key={condition} className="flex items-start gap-3">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                  {condition}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-soft">L’expérience du ménage est un plus.</p>
            <p className="mt-2 text-ink-soft">{nonEtudie}</p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-16 md:py-20" aria-labelledby="candidature-titre">
        <Container>
          <SectionHeading
            id="candidature-titre"
            eyebrow="Candidature"
            title="Postuler par e-mail"
            lead={`Envoyez un e-mail à ${EMAIL_CANDIDATURE}, avec l’objet « ${OBJET_CANDIDATURE} », en répondant à ces cinq questions.`}
          />

          <ol className="mt-8 max-w-2xl list-decimal space-y-2 pl-6 text-ink">
            {questionsCandidature.map((question) => (
              <li key={question}>{question.replace(/ :$/, '')}</li>
            ))}
          </ol>

          <a
            href={lien}
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-600 px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <Mail className="h-5 w-5" aria-hidden />
            Postuler par e-mail
          </a>
          <p className="mt-3 text-[0.9rem] text-ink-soft">
            Le bouton ouvre votre messagerie avec l’objet et les questions déjà remplis.
          </p>

          <p className="mt-8 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">{mentionDonnees}</p>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20" aria-labelledby="darija-titre" lang="ar" dir="rtl">
        <Container>
          <h2
            id="darija-titre"
            className="font-display text-[clamp(1.4rem,1rem+1.6vw,2rem)] font-bold text-navy-900"
          >
            {darija.titre}
          </h2>
          <ul className="mt-6 max-w-2xl space-y-3 text-ink">
            {darija.lignes.map((ligne) => (
              <li key={ligne}>{ligne}</li>
            ))}
          </ul>
          <a
            href={lien}
            className="mt-6 inline-flex items-center gap-3 rounded-xl bg-brand-600 px-6 py-4 font-semibold text-white"
          >
            <Mail className="h-5 w-5" aria-hidden />
            <span dir="ltr">{EMAIL_CANDIDATURE}</span>
          </a>
          <p className="mt-6 max-w-2xl text-[0.9rem] text-ink-soft">{darija.mention}</p>
        </Container>
      </section>

      <StructuredData
        data={[
          webPageSchema({ path: CHEMIN_POSTULER, name: TITRE, description: DESCRIPTION }),
          breadcrumbSchema(crumbs),
          ...offresSchema(),
        ]}
      />
    </>
  );
}
