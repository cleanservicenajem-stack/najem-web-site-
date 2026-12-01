import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const formatDateFr = (iso: string): string =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${iso}T12:00:00Z`),
  );

/** Slug simple et stable, utilisé pour les ancres de sommaire. */
export const slugify = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Première phrase d'un texte (jusqu'au premier point, point d'exclamation ou
 * d'interrogation suivi d'un espace). Le texte entier s'il n'en a qu'une.
 */
export const premierePhrase = (texte: string): string => {
  const fin = texte.search(/[.!?؟](\s|$)/);
  return fin === -1 ? texte.trim() : texte.slice(0, fin + 1).trim();
};
