import type { Metadata } from 'next';
import Link from 'next/link';
import { headers } from 'next/headers';
import { CalendarCheck, Check, MessageCircle, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { mentionOuverture, reservationsOuvertes } from '@/config/ouverture';
import { alentoursTexte } from '@/config/local-seo';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { AppleGlyph, GooglePlayGlyph } from '@/components/ui/StoreButtons';
import { whatsappHref } from '@/lib/content';
import { createMetadata } from '@/lib/seo';
import { formaterDh, getGrilleTarifaire } from '@/lib/tarifs';
import { fourchette } from '@/lib/landing';
import { cn } from '@/lib/utils';
import { LienBoutique } from '@/components/ui/LienBoutique';
import { SimulateurPrix } from '@/components/application/SimulateurPrix';

/**
 * Page d'arrivée des publicités (TikTok, Facebook, Instagram, Google), ajoutée
 * le 07/12/2026 à la demande de Houssam.
 *
 * Constat du 07/12 : plus de 1 300 visiteurs par jour venus des publicités,
 * 93 % repartent de l'accueil sans autre clic, 1 à 2 inscrits par jour. Cette
 * page ne garde qu'une action : télécharger l'application, avec le bon
 * bouton selon le téléphone. Les boutons passent par /reserver/app-store et
 * /reserver/google-play, dont les visites comptent les clics (Vercel).
 *
 * Non indexée et absente du plan du site : elle ne sert qu'aux annonces.
 * Aucun code promo, avis, chiffre ou promesse non confirmés.
 */

export const metadata: Metadata = createMetadata({
  title: 'Votre ménage à Casablanca, réservé depuis l’application | Najem',
  titreComplet: true,
  description:
    'Ménage à domicile à Casablanca : prix affiché avant de réserver, produits et matériel inclus. Téléchargez l’application Najem Clean Service.',
  path: '/reserver',
  noindex: true,
});

type Systeme = 'ios' | 'android' | 'autre';

const detecterSysteme = (agent: string): Systeme => {
  if (/android/i.test(agent)) return 'android';
  if (/iphone|ipad|ipod/i.test(agent)) return 'ios';
  return 'autre';
};

const boutons = {
  ios: { haut: 'Télécharger dans l’', bas: 'App Store', Glyphe: AppleGlyph },
  android: { haut: 'Disponible sur', bas: 'Google Play', Glyphe: GooglePlayGlyph },
} as const;

function BoutonBoutique({ boutique, principal }: { boutique: 'ios' | 'android'; principal: boolean }) {
  const { haut, bas, Glyphe } = boutons[boutique];
  return (
    <LienBoutique
      boutique={boutique}
      className={cn(
        'flex items-center justify-center gap-3 rounded-2xl px-5 transition-transform duration-300 active:scale-[0.98]',
        principal
          ? 'h-16 w-full bg-white text-night shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]'
          : 'h-[3.25rem] border border-white/30 bg-white/10 text-white',
      )}
    >
      <Glyphe className={principal ? 'h-7 w-7 shrink-0' : 'h-5 w-5 shrink-0'} />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.14em] opacity-70">{haut}</span>
        <span className={cn('mt-1 font-display font-bold', principal ? 'text-[1.2rem]' : 'text-[0.95rem]')}>
          {bas}
        </span>
      </span>
    </LienBoutique>
  );
}

const atouts = [
  { Icone: ShieldCheck, texte: 'Prestataires sélectionnés et vérifiés' },
  { Icone: Sparkles, texte: 'Produits et matériel inclus' },
  { Icone: Tag, texte: 'Prix fixe affiché avant de réserver' },
  { Icone: CalendarCheck, texte: 'Modifiable gratuitement jusqu’à 24 h avant' },
];

const etapes = ['Téléchargez l’application', 'Choisissez votre ménage et votre créneau', 'Confirmez : c’est réservé'];

export default async function ReserverPage() {
  const agent = (await headers()).get('user-agent') ?? '';
  const systeme = detecterSysteme(agent);
  const grille = await getGrilleTarifaire();
  const prix = fourchette(grille);
  const logements = grille.map((categorie) => ({
    id: categorie.id,
    titre: categorie.titre,
    precision: categorie.precision,
    formules: categorie.formules.map(({ nom, prix: tarif, duree }) => ({ nom, prix: tarif, duree })),
    abonnement: categorie.abonnement
      ? { prix: categorie.abonnement.prix, contenu: categorie.abonnement.contenu }
      : null,
  }));
  const whatsapp = await whatsappHref('Bonjour, j’ai une question sur Najem Clean Service.');

  // Le bouton du téléphone du visiteur passe en premier ; l'autre reste proposé.
  const ordre: ('ios' | 'android')[] = systeme === 'ios' ? ['ios', 'android'] : ['android', 'ios'];
  const [premier, second] = ordre as ['ios' | 'android', 'ios' | 'android'];

  return (
    <div className="min-h-dvh bg-[image:var(--gradient-brand)] text-white">
      <Container className="flex min-h-dvh max-w-lg flex-col py-6">
        <div className="flex justify-center">
          <Logo tone="dark" size={34} priority />
        </div>

        <section className="mt-10 text-center" aria-labelledby="reserver-titre">
          <h1
            id="reserver-titre"
            className="font-display text-[clamp(1.9rem,1.4rem+2.4vw,2.6rem)] font-extrabold leading-[1.1] text-white"
          >
            Votre ménage à Casablanca, réservé en 3 clics
          </h1>
          {prix ? (
            <p className="mt-4 text-[1.15rem] font-semibold">
              Dès <span className="text-[1.5rem] font-extrabold">{formaterDh(prix.min)}</span>, prix
              affiché avant de réserver
            </p>
          ) : null}
        </section>

        <section className="mt-8 space-y-3" aria-label="Télécharger l’application">
          {!reservationsOuvertes ? (
            <p className="text-center text-[0.95rem] font-semibold">{mentionOuverture.fr}</p>
          ) : null}
          <BoutonBoutique boutique={premier} principal />
          {systeme === 'autre' ? (
            <BoutonBoutique boutique={second} principal />
          ) : (
            <div className="flex justify-center">
              <BoutonBoutique boutique={second} principal={false} />
            </div>
          )}
        </section>

        <ul className="mt-10 grid gap-3">
          {atouts.map(({ Icone, texte }) => (
            <li key={texte} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3.5 text-[1rem]">
              <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
              {texte}
            </li>
          ))}
        </ul>

        <section className="mt-10" aria-labelledby="reserver-prix">
          <h2 id="reserver-prix" className="text-center font-display text-[1.25rem] font-bold text-white">
            Voir le prix de mon ménage
          </h2>
          <div className="mt-4 text-ink">
            <SimulateurPrix logements={logements} boutique={premier} />
          </div>
        </section>

        <section className="mt-10" aria-labelledby="reserver-etapes">
          <h2 id="reserver-etapes" className="text-center font-display text-[1.25rem] font-bold text-white">
            Comment ça marche
          </h2>
          <ol className="mt-4 space-y-2.5">
            {etapes.map((etape, index) => (
              <li key={etape} className="flex items-center gap-3 text-[1rem]">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white font-bold text-brand-700">
                  {index + 1}
                </span>
                {etape}
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-8 flex items-start gap-2.5 text-[0.95rem] text-white/85">
          <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Casablanca et alentours : {alentoursTexte()}.
        </p>

        {whatsapp ? (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-2.5 rounded-2xl border border-white/35 px-5 py-4 text-[1rem] font-semibold"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Une question ? Écrivez-nous sur WhatsApp
          </a>
        ) : null}

        <div className="mt-auto pt-10 text-center text-[0.85rem] text-white/70">
          <Link href="/tarifs" className="underline underline-offset-4">
            Voir tous les prix
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href="/" className="underline underline-offset-4">
            {siteConfig.name}
          </Link>
        </div>
      </Container>
    </div>
  );
}
