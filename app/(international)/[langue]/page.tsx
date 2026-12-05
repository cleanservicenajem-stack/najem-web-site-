import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { ServicesEditorial } from '@/components/home/ServicesEditorial';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCta } from '@/components/home/FinalCta';
import { StructuredData } from '@/components/seo/StructuredData';
import { homeFaqIds } from '@/config/faq';
import { cheminEn, type LangueTraduite } from '@/config/i18n';
import { mentionOuverture, reservationsOuvertes } from '@/config/ouverture';
import { enabledServices } from '@/config/services';
import { libellesLiensInternes } from '@/config/liens-internes';
import { CHEMIN_SHOOTING, textesShooting } from '@/content/shooting';
import { communs } from '@/content/i18n/commun';
import { faqTraduite } from '@/content/i18n/faq';
import { textesAccueil } from '@/content/i18n/pages/accueil';
import { servicesTraduits } from '@/content/i18n/services';
import { lireLangue, traduireGrille } from '@/lib/i18n';
import { webPageSchema } from '@/lib/schema';
import { createMetadata } from '@/lib/seo';
import { getGrilleTarifaire } from '@/lib/tarifs';
import { whatsappHref } from '@/lib/content';
import { premierePhrase } from '@/lib/utils';

/**
 * Accueil traduit (/ar, /en) : les sections de l'accueil français
 * (app/(site)/page.tsx), dans le même ordre et avec la même mise en page, et
 * les textes de content/i18n/pages/accueil.ts.
 */

type Props = { params: Promise<{ langue: string }> };

/**
 * Prix de départ cité par l'accroche et la description (« 200 DH ») : le prix
 * le plus bas de la grille tarifaire de l'administration, formaté dans la
 * langue de la page. `null` s'il est illisible : la mention disparaît.
 */
const prixDeDepart = async (langue: LangueTraduite): Promise<string | null> => {
  const { prixMin } = traduireGrille(await getGrilleTarifaire(), communs[langue]);
  return prixMin === null ? null : communs[langue].prix(prixMin);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const langue = await lireLangue(params);
  const { seo } = textesAccueil[langue];
  return createMetadata({
    title: seo.titre,
    description: seo.description(await prixDeDepart(langue)),
    path: cheminEn(langue, '/'),
    titreComplet: true,
  });
}

export default async function AccueilTraduit({ params }: Props) {
  const langue = await lireLangue(params);
  const t = textesAccueil[langue];
  const [prix, whatsapp] = await Promise.all([prixDeDepart(langue), whatsappHref()]);

  // Même structure que l’accueil français simplifié du 30/11/2026.
  return (
    <>
      <Hero
        badge={t.hero.badge}
        titre={t.hero.titre}
        accroche={premierePhrase(t.hero.accroche(prix))}
        mention={reservationsOuvertes ? null : mentionOuverture[langue]}
        whatsapp={whatsapp}
        textes={t.hero.textes}
        boutiques={communs[langue].boutiques}
      />
      {/* Mêmes prestations traduites que la page /services. */}
      <ServicesEditorial
        langue={langue}
        textes={t.services}
        prestations={servicesTraduits(langue, enabledServices)}
        liensComplementaires={[
          {
            href: cheminEn(langue, '/femme-de-menage-casablanca'),
            label: libellesLiensInternes[langue].femmeDeMenage,
          },
          { href: cheminEn(langue, '/tarifs'), label: libellesLiensInternes[langue].tarifs },
          {
            href: cheminEn(langue, '/nettoyage-canape-tapis-casablanca'),
            label: libellesLiensInternes[langue].canapeTapis,
          },
          { href: cheminEn(langue, CHEMIN_SHOOTING), label: textesShooting[langue].tarifs.lien },
        ]}
      />
      <FaqSection
        items={faqTraduite(langue, homeFaqIds)}
        eyebrow={t.faq.surtitre}
        title={t.faq.titre}
        lead={t.faq.introduction}
        link={{ label: t.faq.lien, href: cheminEn(langue, '/faq') }}
        tone="white"
      />
      <FinalCta langue={langue} />

      <StructuredData
        id="home-schema"
        data={[
          webPageSchema({
            path: cheminEn(langue, '/'),
            name: t.schema.nomPage,
            description: t.schema.description,
            primaryImage: '/images/og/og-default.png',
            langue,
          }),
        ]}
      />
    </>
  );
}
