/**
 * Page « Postuler » (16/12/2026, demande de Houssam : « ajoute avec le service
 * RH une page postuler »).
 *
 * Textes repris des annonces de l'agent RH (RH/PARTAGE/annonces-recrutement.md,
 * 26/11/2026) et de la décision de Houssam du 26/11/2026 : plein temps 9h-18h en
 * priorité, mi-temps 11h-15h, repos le dimanche, SMIG, smartphone obligatoire.
 * Volontairement absents (choix de la RH) : total d'heures, nombre de postes,
 * type de contrat.
 *
 * Candidature par e-mail seulement : le site ne collecte ni ne stocke aucune
 * donnée de candidat (les données du personnel sont réservées à la RH, CLAUDE.md
 * 5 quater ; formalité CNDP non faite).
 */

export const CHEMIN_POSTULER = '/postuler';

export const EMAIL_CANDIDATURE = 'najemcleanservice@gmail.com';
export const OBJET_CANDIDATURE = 'Candidature ménage';

export const questionsCandidature = [
  'Plein temps ou mi-temps :',
  'Disponible sur tous les horaires (oui / non) :',
  'Smartphone, application, WhatsApp et photos (oui / non) :',
  'Quartier :',
  'Prénom et téléphone :',
];

export const postes = [
  {
    id: 'plein-temps',
    titre: 'Plein temps',
    badge: 'Priorité',
    horaires: 'De 9h à 18h',
    repos: 'Repos le dimanche',
    salaire: 'Salaire au SMIG',
    typeSchema: 'FULL_TIME',
  },
  {
    id: 'mi-temps',
    titre: 'Mi-temps',
    badge: 'En second',
    horaires: 'De 11h à 15h',
    repos: 'Repos le dimanche',
    salaire: 'Salaire au SMIG, au prorata des heures',
    typeSchema: 'PART_TIME',
  },
] as const;

export const conditions = [
  'Être disponible sur tous les horaires du poste choisi.',
  'Avoir un smartphone et savoir utiliser une application, WhatsApp et les photos.',
];

export const nonEtudie =
  'Les disponibilités de quelques heures par semaine, ou sur d’autres horaires, ne sont pas étudiées.';

export const mentionDonnees =
  'Vos réponses servent seulement au recrutement. Pour les corriger ou les supprimer, écrivez à la même adresse. N’envoyez aucune pièce d’identité.';

/** Version darija (annonce Avito de la RH). À faire relire avant la mise en ligne. */
export const darija = {
  titre: 'خدمة التنظيف فكازا : الأولوية للوقت الكامل',
  lignes: [
    'الأولوية للوقت الكامل : من 9 ديال الصباح حتى 6 ديال العشية، والراحة نهار الحد.',
    'ومن بعد : نص الوقت من 11 ديال الصباح حتى 3 ديال العشية، والراحة نهار الحد.',
    'الخلصة بالسميك (SMIG)، وفنص الوقت على حساب ساعات الخدمة.',
    'ضروري : تكون موجود(ة) فالتوقيت كامل، ويكون عندك سمارتفون وتعرف(ي) تخدم(ي) بالتطبيق وواتساب والتصاور.',
    'الجواب غير بالإيميل، الموضوع : Candidature ménage',
  ],
  mention:
    'المعلومات ديالك غير للتشغيل. باش تصححها ولا تمسحها، كتب(ي) لنفس الإيميل. ما تصيفط(ي) حتى بطاقة تعريف.',
};

/** Lien mailto avec l'objet et le modèle à compléter déjà remplis. */
export const lienCandidature = (): string => {
  const corps = [
    'Bonjour,',
    '',
    ...questionsCandidature.map((question, index) => `${index + 1}. ${question} `),
  ].join('\n');
  return `mailto:${EMAIL_CANDIDATURE}?subject=${encodeURIComponent(OBJET_CANDIDATURE)}&body=${encodeURIComponent(corps)}`;
};
