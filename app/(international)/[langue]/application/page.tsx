import type { Metadata } from 'next';
import { headers } from 'next/headers';
import {
  Bell,
  CalendarClock,
  CreditCard,
  MessageSquareText,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { appFaqItems } from '@/config/faq';
import { cheminEn, type LangueTraduite } from '@/config/i18n';
import { absoluteUrl, siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { PhoneFrame } from '@/components/ui/PhoneFrame';
import { AppleGlyph, GooglePlayGlyph } from '@/components/ui/StoreButtons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LienBoutique } from '@/components/ui/LienBoutique';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCta } from '@/components/home/FinalCta';
import { Reveal } from '@/components/animations/Reveal';
import { Stagger, StaggerItem } from '@/components/animations/Stagger';
import { FloatingPhone } from '@/components/animations/FloatingPhone';
import { StructuredData } from '@/components/seo/StructuredData';
import { communs } from '@/content/i18n/commun';
import { faqTraduite } from '@/content/i18n/faq';
import {
  clesFonctionnalites,
  textesApplication,
  type CleFonctionnalite,
} from '@/content/i18n/pages/application';
import { detecterSysteme } from '@/components/application/Telechargement';
import { HeroApplication, ID_BOUTON_PRINCIPAL } from '@/components/application/HeroApplication';
import { BarreFixe } from '@/components/application/BarreFixe';
import { EtapesApplication } from '@/components/application/EtapesApplication';
import { SectionPrix } from '@/components/application/SectionPrix';
import { textesTelechargement } from '@/content/application-telechargement';
import { getGrilleTarifaire, montant } from '@/lib/tarifs';
import { whatsappHref } from '@/lib/content';
import { traduireDuree } from '@/lib/i18n';
import { createMetadata } from '@/lib/seo';
import { lireLangue } from '@/lib/i18n';
import {
  ORGANIZATION_ID,
  breadcrumbSchema,
  faqSchema,
  webPageSchema,
  type JsonLd,
} from '@/lib/schema';

/**
 * Page Application en arabe et en anglais : mêmes sections que la page
 * française. Les captures d'écran restent celles de l'application réelle, en
 * français.
 */

type Props = { params: Promise<{ langue: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const langue = await lireLangue(params);
  const { seo } = textesApplication[langue];
  return createMetadata({
    title: seo.titre,
    description: seo.description,
    path: cheminEn(langue, '/application'),
  });
}

const icones: Record<CleFonctionnalite, LucideIcon> = {
  reserver: Smartphone,
  rendezVous: CalendarClock,
  echanges: MessageSquareText,
  paiement: CreditCard,
  suivi: Bell,
};

/** Mêmes questions que la page française (appFaqItems), dans le même ordre. */
const idsFaqApplication = appFaqItems.map((item) => item.id);

/**
 * L'application elle-même, comme sur la page française (mobileApplicationSchema),
 * avec la description et l'adresse de la page traduites. Sa langue reste le
 * français : c'est celle de l'application.
 */
const applicationSchema = (langue: LangueTraduite): JsonLd => {
  const url = absoluteUrl(cheminEn(langue, '/application'));
  return {
    '@type': 'MobileApplication',
    '@id': `${url}#app`,
    name: siteConfig.apps.ios.appName,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'LifestyleApplication',
    description: textesApplication[langue].schema.descriptionApplication,
    url,
    installUrl: [siteConfig.apps.ios.url, siteConfig.apps.android.url],
    downloadUrl: [siteConfig.apps.ios.url, siteConfig.apps.android.url],
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: 'fr',
  };
};

export default async function ApplicationTraduite({ params }: Props) {
  const langue = await lireLangue(params);
  const t = textesApplication[langue];
  const commun = communs[langue];
  const chemin = cheminEn(langue, '/application');
  const faq = faqTraduite(langue, idsFaqApplication);

  const crumbs = [
    { name: t.fil.accueil, path: cheminEn(langue, '/') },
    { name: t.fil.page, path: chemin },
  ];

  const plateformes = [
    {
      icon: AppleGlyph,
      label: t.plateformes.ios.nom,
      detail: t.plateformes.ios.detail,
      boutique: 'ios' as const,
    },
    {
      icon: GooglePlayGlyph,
      label: t.plateformes.android.nom,
      detail: t.plateformes.android.detail,
      boutique: 'android' as const,
    },
  ];

  const fonctionnalites = clesFonctionnalites.map((cle) => ({
    cle,
    icon: icones[cle],
    ...t.fonctionnalites.liste[cle],
  }));

  const telechargement = textesTelechargement[langue];
  const [grille, entetes, whatsapp] = await Promise.all([getGrilleTarifaire(), headers(), whatsappHref()]);
  const systeme = detecterSysteme(entetes.get('user-agent') ?? '');
  const boutique = systeme === 'ios' ? 'ios' : 'android';

  // Grille de la page française, avec les noms traduits (content/i18n/commun.ts).
  // Une formule sans nom traduit ou au prix illisible n'est pas affichée.
  const logements = grille.flatMap((categorie) => {
    const noms = commun.grille.categories[categorie.id];
    if (!noms) return [];
    const formules = categorie.formules.flatMap((formule) => {
      const valeur = montant(formule.prix);
      const nom = commun.grille.formules[formule.id];
      return valeur === null || !nom
        ? []
        : [{ nom, valeur, prix: commun.prix(valeur), duree: traduireDuree(formule.duree, commun) }];
    });
    const mensuel = categorie.abonnement ? montant(categorie.abonnement.prix) : null;
    return formules.length === 0
      ? []
      : [
          {
            id: categorie.id,
            titre: noms.titre,
            precision: noms.precision,
            formules,
            mensuel,
            abonnement:
              mensuel === null ? null : { prix: commun.prix(mensuel), contenu: '' },
          },
        ];
  });

  // Prix les plus bas, par type de formule (la première formule de chaque
  // logement est l'express, la deuxième le complet, comme dans la grille).
  const plusBas = (valeurs: (number | undefined | null)[]): string | null => {
    const lisibles = valeurs.filter((valeur): valeur is number => typeof valeur === 'number');
    return lisibles.length > 0 ? commun.prix(Math.min(...lisibles)) : null;
  };
  const prixMin = plusBas(logements.flatMap((logement) => logement.formules.map((formule) => formule.valeur)));
  const prixCles = [
    { libelle: telechargement.hero.prixCles.express, prix: plusBas(logements.map((l) => l.formules[0]?.valeur)) },
    { libelle: telechargement.hero.prixCles.complet, prix: plusBas(logements.map((l) => l.formules[1]?.valeur)) },
    {
      libelle: telechargement.hero.prixCles.abonnement,
      prix: plusBas(logements.map((l) => l.mensuel)),
      suffixe: telechargement.hero.parMois,
    },
  ].filter((item): item is { libelle: string; prix: string; suffixe?: string } => item.prix !== null);

  return (
    <>
      <HeroApplication
        crumbs={crumbs}
        systeme={systeme}
        prixMin={prixMin}
        prixCles={prixCles}
        whatsapp={whatsapp}
        textes={telechargement.hero}
        boutiquesTraduites={commun.boutiques}
        libelleFil={t.fil.libelle}
      />

      <SectionPrix
        logements={logements}
        boutique={boutique}
        textes={telechargement.prix}
        textesSimulateur={telechargement.simulateur}
      />

      {/* Réponse directe — bloc facilement extractible */}
      <section
        className="border-b border-[var(--border)] bg-surface py-16 md:py-20"
        aria-labelledby="a-quoi-sert"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <h2
                id="a-quoi-sert"
                className="font-display text-[1.6rem] font-bold leading-tight text-navy-900 md:text-[2rem]"
              >
                {t.aQuoiSert.titre}
              </h2>
            </div>

            <div>
              <div>
                <p className="text-[1.05rem] leading-relaxed text-ink md:text-[1.12rem]">
                  {t.aQuoiSert.texte}
                </p>
              </div>

              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {plateformes.map((platform) => (
                  <div key={platform.boutique}>
                    <LienBoutique
                      boutique={platform.boutique}
                      className="group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-paper/60 p-5 transition-all duration-400 hover:-translate-y-0.5 hover:border-brand-line-strong hover:bg-surface"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-brand-600 shadow-[var(--shadow-soft)]">
                        <platform.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-display text-[1rem] font-semibold text-navy-800">
                          {platform.label}
                        </span>
                        <span className="text-[0.875rem] text-ink-soft">{platform.detail}</span>
                      </span>
                    </LienBoutique>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="hidden bg-paper py-20 md:block md:py-28" aria-labelledby="fonctionnalites-titre">
        <Container>
          <div className="grid items-start gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <SectionHeading
                id="fonctionnalites-titre"
                eyebrow={t.fonctionnalites.surtitre}
                title={t.fonctionnalites.titre}
              />

              <Stagger
                className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]"
                as="ul"
              >
                {fonctionnalites.map((capability) => (
                  <StaggerItem as="li" key={capability.cle}>
                    <div className="group flex items-start gap-5 py-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-brand-600 shadow-[var(--shadow-soft)] transition-transform duration-400 group-hover:-translate-y-0.5">
                        <capability.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[1.05rem] font-semibold text-navy-800">
                          {capability.titre}
                        </h3>
                        <p className="mt-2 text-[0.925rem] leading-relaxed text-ink-soft">
                          {capability.texte}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            <Reveal y={26} className="relative flex justify-center lg:justify-end lg:pt-10">
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(23,168,238,0.22),transparent_70%)] blur-2xl"
              />
              {/* Captures de l'application réelle, en français : seuls les textes alternatifs sont traduits. */}
              <div className="relative flex items-end justify-center">
                <div className="hidden translate-y-8 -rotate-6 opacity-95 sm:block rtl:rotate-6">
                  <PhoneFrame
                    src="/images/app/ecran-2026-12-catalogue.jpg"
                    alt={t.ecrans.reservation}
                    width={196}
                    sizes="196px"
                  />
                </div>
                <FloatingPhone amplitude={7} duration={9} className="-ms-10 sm:-ms-14">
                  <PhoneFrame
                    src="/images/app/ecran-2026-12-abonnement.jpg"
                    alt={t.ecrans.mesReservations}
                    width={242}
                    sizes="(max-width: 640px) 58vw, 242px"
                  />
                </FloatingPhone>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <EtapesApplication textes={telechargement.etapes} />

      <FaqSection
        id="faq-application"
        items={faq}
        eyebrow={t.faq.surtitre}
        title={t.faq.titre}
        tone="paper"
        link={{ label: t.faq.lien, href: cheminEn(langue, '/faq') }}
      />

      <FinalCta langue={langue} />

      {/* Place laissée sous le pied de page pour la barre fixe du téléphone. */}
      <div aria-hidden="true" className="h-24 md:hidden" />
      <BarreFixe
        boutique={boutique}
        repere={ID_BOUTON_PRINCIPAL}
        libelle={telechargement.barre.bouton}
        ariaLabel={telechargement.barre.aria(boutique === 'ios' ? 'App Store' : 'Google Play')}
      />

      <StructuredData
        id="application-schema"
        data={[
          webPageSchema({
            path: chemin,
            name: t.schema.nomPage,
            description: t.seo.description,
            langue,
          }),
          breadcrumbSchema(crumbs),
          applicationSchema(langue),
          faqSchema(faq),
        ]}
      />
    </>
  );
}
