import { CHEMIN_SHOOTING, formulesShooting, livraisonHeures, textesShooting } from '@/content/shooting';
import { formaterDh } from '@/lib/tarifs';
import { enabledServices } from '@/config/services';
import { faqItems } from '@/config/faq';
import { absoluteUrl, siteConfig } from '@/config/site';
import { publishedPosts } from '@/lib/blog';
import { getServicesAffiches, getTexte } from '@/lib/content';

/**
 * /llms.txt — complément expérimental destiné aux agents et moteurs
 * génératifs. Il résume l'entité et pointe vers les pages canoniques.
 *
 * Ce fichier ne remplace ni le sitemap, ni les données structurées, ni le
 * contenu des pages : il ne fait que les refléter.
 */
export const dynamic = 'force-static';

export async function GET() {
  const [resume, activite, zones, precisionTarifs, precisionAvis, precisionReservation] =
    await Promise.all([
      getTexte('geo.resume'),
      getTexte('geo.activite'),
      getTexte('geo.zones'),
      getTexte('geo.precision.tarifs'),
      getTexte('geo.precision.avis'),
      getTexte('geo.precision.reservation'),
    ]);

  const services = (await getServicesAffiches(enabledServices))
    .map((service) => `- [${service.title}](${absoluteUrl(`/services/${service.slug}`)}) : ${service.benefit}.`)
    .join('\n');

  const shooting = `photos retouchées qui mettent le bien en valeur dans les annonces de location courte durée, de location longue ou de vente, livrées sous ${livraisonHeures} h : ${formulesShooting
    .map((formule) => `${textesShooting.fr.prix.logements[formule.id]} ${formaterDh(formule.prix)} (${formule.photos} photos)`)
    .join(', ')} ; visite virtuelle 360° en option`;

  const faq = faqItems
    .slice(0, 6)
    .map((item) => `- ${item.question} ${item.answer[0]}`)
    .join('\n');

  const posts = publishedPosts.length
    ? publishedPosts.map((post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)})`).join('\n')
    : '- Aucun article publié pour le moment.';

  const body = `# ${siteConfig.name}

> ${resume}

## En bref

- Activité : ${activite}
- Canal de réservation : application mobile ${siteConfig.name}, disponible sur iOS et Android.
- Site officiel : ${siteConfig.url}
- Application iOS (App Store) : ${siteConfig.apps.ios.url}
- Application Android (Google Play) : ${siteConfig.apps.android.url}
- Langues du site : français ; les pages principales existent aussi en arabe (${absoluteUrl('/ar')}) et en anglais (${absoluteUrl('/en')}).
- Zones desservies : ${zones}

## Comment fonctionne le service

1. Télécharger l'application ${siteConfig.name} sur l'App Store ou Google Play.
2. Choisir la prestation de nettoyage souhaitée.
3. Sélectionner une date et un créneau.
4. Suivre la demande et les échanges depuis son compte.

## Prestations

${services}
- [Shooting photo immobilier](${absoluteUrl(CHEMIN_SHOOTING)}) : ${shooting}.
- [Nos interventions](${absoluteUrl('/nos-interventions')}) : photos de vraies interventions de l’équipe à Casablanca (studio après le ménage, shampouinage de canapé), sans visage, avec l’accord des clients.

## Pages principales

- [Accueil](${absoluteUrl('/')})
- [Version arabe du site](${absoluteUrl('/ar')})
- [Version anglaise du site](${absoluteUrl('/en')})
- [Services](${absoluteUrl('/services')})
- [Tarifs](${absoluteUrl('/tarifs')})
- [Femme de ménage à Casablanca](${absoluteUrl('/femme-de-menage-casablanca')})
- [Nettoyage canapé et tapis à Casablanca](${absoluteUrl('/nettoyage-canape-tapis-casablanca')})
- [Shooting photo immobilier à Casablanca](${absoluteUrl('/shooting-photo-immobilier-casablanca')})
- [Conciergeries et propriétaires multi-biens, demande de devis](${absoluteUrl('/devis-pro')})
- [Application mobile](${absoluteUrl('/application')})
- [À propos](${absoluteUrl('/a-propos')})
- [FAQ](${absoluteUrl('/faq')})
- [Contact](${absoluteUrl('/contact')})
- [Conseils](${absoluteUrl('/blog')})

## Questions fréquentes

${faq}

## Articles publiés

${posts}

## Précisions importantes

- ${precisionTarifs}
- ${precisionAvis}
- ${precisionReservation}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
