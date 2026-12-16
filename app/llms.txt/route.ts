import { CHEMIN_SHOOTING, formulesShooting, livraisonHeures, textesShooting } from '@/content/shooting';
import { formaterDh, getGrilleTarifaire } from '@/lib/tarifs';
import { prestationsFidelite, recharges, shampouineuseSeule } from '@/config/tarifs';
import { enabledServices } from '@/config/services';
import { faqItems } from '@/config/faq';
import { absoluteUrl, siteConfig } from '@/config/site';
import { publishedPosts } from '@/lib/blog';
import { getContact, getServicesAffiches, getTexte } from '@/lib/content';

/** Date de la dernière relecture du contenu de ce fichier. */
const MISE_A_JOUR = '8 décembre 2026';

/**
 * /llms.txt — complément expérimental destiné aux agents et moteurs
 * génératifs. Il résume l'entité et pointe vers les pages canoniques.
 *
 * Ce fichier ne remplace ni le sitemap, ni les données structurées, ni le
 * contenu des pages : il ne fait que les refléter.
 */
export const dynamic = 'force-static';

export async function GET() {
  const [
    resume,
    activite,
    zones,
    precisionTarifs,
    precisionAvis,
    precisionReservation,
    grille,
    contact,
  ] = await Promise.all([
      getTexte('geo.resume'),
      getTexte('geo.activite'),
      getTexte('geo.zones'),
      getTexte('geo.precision.tarifs'),
      getTexte('geo.precision.avis'),
      getTexte('geo.precision.reservation'),
      getGrilleTarifaire(),
      getContact(),
    ]);

  const services = (await getServicesAffiches(enabledServices))
    .map((service) => `- [${service.title}](${absoluteUrl(`/services/${service.slug}`)}) : ${service.benefit}.`)
    .join('\n');

  const shooting = `photos retouchées qui mettent le bien en valeur dans les annonces de location courte durée, de location longue ou de vente, livrées sous ${livraisonHeures} h : ${formulesShooting
    .map((formule) => `${textesShooting.fr.prix.logements[formule.id]} ${formaterDh(formule.prix)} (${formule.photos} photos)`)
    .join(', ')} ; visite virtuelle 360° en option`;

  // Grille des particuliers, lue comme sur /tarifs (même source, mêmes montants).
  const tarifs = grille
    .map((categorie) => {
      const formules = categorie.formules
        .map((formule) => `${formule.nom} ${formule.prix}${formule.duree ? ` (${formule.duree})` : ''}`)
        .join(', ');
      const abonnement = categorie.abonnement
        ? `. Abonnement 4 passages : ${categorie.abonnement.prix} par mois, ${categorie.abonnement.contenu.replace(/^3 ménages/, 'soit 3 ménages')}`
        : '';
      return `- ${categorie.titre} (${categorie.precision.toLowerCase()}) : ${formules}${abonnement.replace(/\.$/, '')}.`;
    })
    .join('\n');

  const rechargesTexte = recharges
    .map((recharge) => `${formaterDh(recharge.paye)} donnent ${formaterDh(recharge.credit)} de crédit`)
    .join(', ');

  const joindre = [
    contact.phone ? `téléphone et WhatsApp ${contact.phone}` : null,
    contact.email ? `e-mail ${contact.email}` : null,
  ]
    .filter(Boolean)
    .join(' ; ');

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
- Zones desservies : ${zones} En dehors de Casablanca, d’éventuels frais de déplacement sont confirmés au cas par cas après l’adresse.
- Prix : ménage à domicile à partir de 200 DH, prix fixe affiché dans l’application avant de réserver, options comprises. Produits et matériel inclus.
- Service client : 7 jours sur 7, de 8 h à 20 h${joindre ? ` (${joindre})` : ''}. Questions par WhatsApp ou par le formulaire de contact ; la réservation se fait uniquement dans l’application.
- Dernière mise à jour de ce fichier : ${MISE_A_JOUR}.

## Comment fonctionne le service

1. Télécharger l'application ${siteConfig.name} sur l'App Store ou Google Play.
2. Choisir la prestation de nettoyage souhaitée.
3. Sélectionner une date et un créneau.
4. Suivre la demande et les échanges depuis son compte.

## Conditions de réservation

- Réservation au moins 3 h à l’avance, pour une intervention entre 8 h et 18 h.
- La réservation est confirmée après validation par l’équipe Najem.
- Déplacement ou annulation gratuits jusqu’à 24 h avant l’intervention, depuis l’application.

## Tarifs des particuliers (grille de l’application, en DH TTC)

${tarifs}
- Nettoyage à la shampouineuse (canapé, tapis ou matelas, 1 élément) : ${formaterDh(shampouineuseSeule.prix)} (${shampouineuseSeule.duree}), ou +${formaterDh(shampouineuseSeule.supplement)} en option d’une autre prestation.
- Porte-monnaie de l’application : ${rechargesTexte}.
- Carte de fidélité : après ${prestationsFidelite} prestations, la suivante est offerte.
- Professionnels et conciergeries : demande de devis pro (${absoluteUrl('/devis-pro')}).
- Détail complet : ${absoluteUrl('/tarifs')}

## Prestations

${services}
- [Shooting photo immobilier](${absoluteUrl(CHEMIN_SHOOTING)}) : ${shooting}.
- [Postuler](${absoluteUrl('/postuler')}) : recrutement pour le ménage chez des particuliers à Casablanca, plein temps 9h-18h en priorité, mi-temps 11h-15h, repos le dimanche, salaire au SMIG ; candidature par e-mail.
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
