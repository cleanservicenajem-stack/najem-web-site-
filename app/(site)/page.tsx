import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { ServicesEditorial } from '@/components/home/ServicesEditorial';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCta } from '@/components/home/FinalCta';
import { StructuredData } from '@/components/seo/StructuredData';
import { homeFaqItems } from '@/config/faq';
import { CHEMIN_SHOOTING } from '@/content/shooting';
import { mentionOuverture, reservationsOuvertes } from '@/config/ouverture';
import { createMetadata } from '@/lib/seo';
import { webPageSchema } from '@/lib/schema';
import { getSeo, getTexte, whatsappHref } from '@/lib/content';
import { versionsAccueil } from '@/config/i18n';
import { premierePhrase } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  return createMetadata({
    ...(await getSeo('accueil')),
    path: '/',
    titreComplet: true,
    langues: versionsAccueil,
  });
}

/**
 * Accueil simplifié (30/11/2026, demande de Houssam : « plus premium, plus
 * minimaliste, moins d’écriture ») : le slogan, une phrase, deux boutons
 * (application et WhatsApp), puis les prestations, les questions fréquentes et
 * l’appel final. Les sections Présentation, Pourquoi Najem, Application,
 * Confiance et Témoignages ne sont plus affichées (composants gardés).
 */
export default async function HomePage() {
  const [badge, titre, accroche, whatsapp] = await Promise.all([
    getTexte('accueil.badge'),
    getTexte('accueil.titre'),
    getTexte('accueil.accroche'),
    whatsappHref(),
  ]);

  return (
    <>
      <Hero
        badge={badge}
        titre={titre}
        accroche={premierePhrase(accroche)}
        mention={reservationsOuvertes ? null : mentionOuverture.fr}
        whatsapp={whatsapp}
      />
      <ServicesEditorial
        liensComplementaires={[
          { href: '/femme-de-menage-casablanca', label: 'Femme de ménage à Casablanca' },
          { href: '/tarifs', label: 'Tarifs du ménage à domicile' },
          { href: CHEMIN_SHOOTING, label: 'Shooting photo immobilier' },
        ]}
      />
      <FaqSection
        items={homeFaqItems}
        lead="Si vous ne trouvez pas votre réponse ici, la FAQ complète et le formulaire de contact prennent le relais."
        link={{ label: 'Consulter la FAQ complète', href: '/faq' }}
        tone="white"
      />
      <FinalCta />

      <StructuredData
        id="home-schema"
        data={[
          webPageSchema({
            path: '/',
            name: 'Najem Clean Service — services de nettoyage à domicile',
            description:
              'Présentation du service de nettoyage à domicile Najem Clean Service et de son application mobile iOS et Android.',
            primaryImage: '/images/og/og-default.png',
          }),
        ]}
      />
    </>
  );
}
