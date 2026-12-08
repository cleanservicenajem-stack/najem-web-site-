import { CalendarCheck, ListChecks, Sparkles } from 'lucide-react';
import { Container } from '@/components/ui/Container';

/**
 * Les trois étapes de l'application (« Choisissez, Réservez, Profitez »,
 * libellés de l'écran d'accueil de l'application), illustrées par des
 * pictogrammes. Aucune capture d'écran n'est reconstituée : des captures
 * réelles pourront remplacer les pictogrammes quand elles seront fournies.
 */
const etapes = [
  {
    Icone: ListChecks,
    titre: 'Choisissez',
    texte: 'Votre prestation et votre logement. Le prix s’affiche tout de suite, options comprises.',
  },
  {
    Icone: CalendarCheck,
    titre: 'Réservez',
    texte: 'La date et le créneau qui vous conviennent. Modifiable gratuitement jusqu’à 24 h avant.',
  },
  {
    Icone: Sparkles,
    titre: 'Profitez',
    texte: 'L’équipe Najem vient chez vous avec produits et matériel. Vous suivez tout dans l’application.',
  },
];

export function EtapesApplication() {
  return (
    <section className="relative overflow-hidden bg-night py-16 text-white md:py-24" aria-labelledby="etapes-titre">
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(23,168,238,0.22),transparent_70%)]"
      />
      <Container className="relative">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-teal-soft">Comment ça marche</p>
        <h2
          id="etapes-titre"
          className="mt-3 max-w-2xl font-display text-[1.7rem] font-bold leading-tight text-white md:text-[2.2rem]"
        >
          Trois étapes, et votre ménage est réservé.
        </h2>

        <ol className="relative mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {/* Trait qui relie les trois étapes sur ordinateur. */}
          <li
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(127,222,214,0.6),transparent)] md:block"
          />
          {etapes.map(({ Icone, titre, texte }, index) => (
            <li
              key={titre}
              className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm md:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-3xl bg-[image:var(--gradient-brand)] shadow-[0_18px_40px_-18px_rgba(23,168,238,0.9)]">
                  <Icone className="h-8 w-8" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <span className="font-display text-[2.6rem] font-extrabold leading-none text-white/15">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[1.3rem] font-bold text-white">{titre}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-white/75">{texte}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
