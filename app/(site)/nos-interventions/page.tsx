import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { FinalCta } from '@/components/home/FinalCta';
import { Reveal } from '@/components/animations/Reveal';
import { StructuredData } from '@/components/seo/StructuredData';
import { createMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/config/site';
import { breadcrumbSchema, webPageSchema, ORGANIZATION_ID, type JsonLd } from '@/lib/schema';
import {
  CHEMIN_INTERVENTIONS,
  photosInterventions,
  videosInterventions,
} from '@/content/interventions';

/**
 * Page « Nos interventions » (08/12/2026) : photos de vraies missions, sans visage.
 * Contenu et règles : content/interventions.ts.
 *
 * Vidéos : hébergées sur YouTube (youtube-nocookie). Avant d'ajouter la première,
 * autoriser `frame-src https://www.youtube-nocookie.com` dans la CSP de next.config.ts
 * (aujourd'hui `default-src 'self'` bloque toute iframe externe).
 */

const TITRE = 'Nos interventions de ménage à Casablanca en photos | Najem';
const DESCRIPTION =
  'Photos de vraies interventions Najem à Casablanca : salons, cuisines, tapis, logements de location courte durée. Le résultat, pièce par pièce.';

export function generateMetadata(): Metadata {
  return createMetadata({
    title: TITRE,
    titreComplet: true,
    description: DESCRIPTION,
    path: CHEMIN_INTERVENTIONS,
  });
}

const crumbs = [
  { name: 'Accueil', path: '/' },
  { name: 'Nos interventions', path: CHEMIN_INTERVENTIONS },
];

const galerieSchema = (): JsonLd => ({
  '@type': 'ImageGallery',
  '@id': `${absoluteUrl(CHEMIN_INTERVENTIONS)}#galerie`,
  name: 'Interventions Najem Clean Service à Casablanca',
  description: DESCRIPTION,
  url: absoluteUrl(CHEMIN_INTERVENTIONS),
  author: { '@id': ORGANIZATION_ID },
  associatedMedia: photosInterventions.map((photo) => ({
    '@type': 'ImageObject',
    contentUrl: absoluteUrl(photo.src),
    caption: photo.legende,
    description: photo.alt,
    creditText: siteConfig.name,
    creator: { '@id': ORGANIZATION_ID },
    copyrightNotice: `© ${siteConfig.name}`,
    width: 1080,
    height: 810,
  })),
});

const videosSchema = (): JsonLd[] =>
  videosInterventions.map((video) => ({
    '@type': 'VideoObject',
    name: video.titre,
    description: video.description,
    uploadDate: video.datePublication,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    publisher: { '@id': ORGANIZATION_ID },
  }));

export default function NosInterventionsPage() {
  return (
    <>
      <PageHero
        eyebrow="En images"
        title="Nos interventions à Casablanca"
        lead="Des photos prises pendant de vraies missions de l’équipe Najem : salons, cuisines, tapis, logements de location courte durée. Pas de mise en scène, pas de visage, et toujours avec l’accord du client."
        crumbs={crumbs}
      />

      <section className="bg-surface py-16 md:py-24" aria-labelledby="galerie-titre">
        <Container>
          <SectionHeading
            id="galerie-titre"
            eyebrow="Le résultat"
            title="Pièce par pièce, le standard Najem"
            lead="Du haut vers le bas, du plus propre au plus sale, et des finitions vérifiées avant de partir : coussins gonflés, plans de travail dégagés, sols nets."
          />

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photosInterventions.map((photo, index) => (
              <li key={photo.src}>
                <Reveal y={12}>
                  <figure className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-paper">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={1080}
                      height={810}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="aspect-[4/3] h-auto w-full object-cover"
                      priority={index < 2}
                    />
                    <figcaption className="flex items-center justify-between gap-3 px-5 py-4 text-[0.925rem]">
                      <span className="font-medium text-ink">{photo.legende}</span>
                      {photo.lien ? (
                        <Link
                          href={photo.lien.href}
                          className="shrink-0 text-[0.85rem] font-semibold text-brand-600 hover:underline"
                        >
                          {photo.lien.label}
                        </Link>
                      ) : null}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {videosInterventions.length > 0 ? (
        <section className="bg-paper py-16 md:py-24" aria-labelledby="videos-titre">
          <Container>
            <SectionHeading
              id="videos-titre"
              eyebrow="En vidéo"
              title="Une intervention, du début à la fin"
            />
            <ul className="mt-12 grid gap-6 md:grid-cols-2">
              {videosInterventions.map((video) => (
                <li key={video.youtubeId}>
                  <figure className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-surface">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                      title={video.titre}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="aspect-video w-full"
                    />
                    <figcaption className="px-5 py-4 text-[0.925rem] text-ink">
                      {video.titre}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-surface pb-16 md:pb-24" aria-labelledby="engagements-titre">
        <Container>
          <div className="rounded-[20px] border border-[var(--border)] bg-paper/70 p-7 md:p-10">
            <h2
              id="engagements-titre"
              className="font-display text-[clamp(1.35rem,1rem+1.4vw,1.9rem)] font-bold text-navy-900"
            >
              Le même soin chez vous
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">
              Produits et matériel inclus, prix affiché avant de réserver, suivi de l’intervention
              dans l’application. Des photos avant et après peuvent être prises pendant la mission
              et restent visibles dans le détail de votre réservation : elles ne sont jamais
              publiées sans votre accord écrit.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink href="/tarifs">Voir les tarifs</ArrowLink>
              <ArrowLink href="/services">Toutes nos prestations</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />

      <StructuredData
        data={[
          webPageSchema({
            path: CHEMIN_INTERVENTIONS,
            name: 'Nos interventions à Casablanca — Najem Clean Service',
            description: DESCRIPTION,
            primaryImage: photosInterventions[0]?.src,
          }),
          breadcrumbSchema(crumbs),
          galerieSchema(),
          ...videosSchema(),
        ]}
      />
    </>
  );
}
