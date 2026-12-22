// Hub de la home v2 : contenus choisis à la main (pas d'API — X est payant, le flux RSS YouTube répond 404).
// shortcut: liste manuelle, à remplacer par un fetch au build si la mise à jour devient pénible.

// Toutes les vidéos longues de youtube.com/@jonvolio, la plus récente en premier (relevé du 2026-12-22, shorts exclus).
export const videos = [
  { id: 'MNXmwwhvOm0', date: '2026-12-22', duration: '19:03', title: 'Opus 5.6 vs Astra 6.3 : lequel est le meilleur ?' },
  { id: 'WJg2--e1XVY', date: '2026-12-14', duration: '28:25', title: 'Je copie un site de A à Z grâce à l\'IA' },
  { id: 'whYaeTE3Qi0', date: '2026-12-07', duration: '35:28', title: 'L\'IA déboussole les développeurs en 2026' },
  { id: 'sQEOCIvJSC0', date: '2026-11-29', duration: '23:38', title: 'Je teste Nod, le concurrent de Hermes, GrokBot et OpenBot ?' },
  { id: 'ruS_zty2qYU', date: '2026-11-21', duration: '32:24', title: 'OpenBot gère mes rendez-vous depuis mon téléphone - Agenda, Gmail et agent IA (Partie 2)' },
  { id: 'mYakiXsKi1o', date: '2026-11-18', duration: '20:49', title: 'On teste OpenBot, l\'agent IA qui révolutionne le game ?' },
  { id: 'tOxjgPTTYeE', date: '2026-10-23', duration: '17:55', title: 'Assistant IA qui réponds à TOUT vos emails et formulaires - Hermes Agent' },
  { id: 'Z2R60BWDBlY', date: '2026-09-04', duration: '10:49', title: 'Hack Google Discover, seo/aso mobile app, on discute' },
  { id: '8G4tVxksd3k', date: '2026-08-21', duration: '20:40', title: 'Spider-Man et son maillage interne propulse ton SEO et GEO' },
  { id: '6AciFifIfRk', date: '2026-08-07', duration: '22:20', title: 'Arrête de faire ton SEO à la main (voilà mon système agents IA complet)' },
  { id: 'vhSJYGojWwQ', date: '2026-07-31', duration: '20:41', title: 'Arrête de publier du contenu à l\'aveugle (Google te DIT TOUT ce qu\'il faut faire pour ranker en SEO)' },
  { id: '4VOvshPr10E', date: '2026-07-24', duration: '12:37', title: 'Ce détail peut tuer votre SEO et vous faire perdre des clients' },
  { id: 'NLJXNLBBBDE', date: '2026-07-17', duration: '27:27', title: 'Google Business Profile : les secrets pour ranker en SEO local [BIP6]' },
  { id: 'k__n0e0sIH0', date: '2026-07-10', duration: '33:40', title: 'Arrête WordPress pour tes sites vitrines (Passe à Astro) - [BIP5]' },
  { id: 'K_M1OTF9_f4', date: '2026-07-03', duration: '23:48', title: 'Mon process pour créer des articles SEO - [BIP4]' },
  { id: 'rQL-c3ojH5I', date: '2026-06-26', duration: '19:03', title: 'Redirigez vos page (canonical) et Design System [BIP3]' },
  { id: '_ym0VE-z5bc', date: '2026-06-19', duration: '21:46', title: 'Indexer son site web - Site de zéro en SEO [BIP2]' },
  { id: 'zvgltlnyY38', date: '2026-06-12', duration: '17:42', title: 'Je monte un site SEO de zéro - Architecture de site [BIP1]' },
];

// Tweets choisis par Jonathan (2026-11-17) : accroche seulement, la case renvoie au tweet complet.
export const tweets = [
  { text: 'Le plus gros gaspillage de tokens quand on dev avec l\'IA, c\'est rarement le code généré. C\'est le temps que ton IA passe à comprendre le code qu\'elle a écrit 2 jours plus tôt.', url: 'https://x.com/jonvolio/status/2118995969408647257' },
  { text: 'On se complique beaucoup trop la vie quand on veut intégrer de l\'IA dans nos apps. Parfois, 5 bonnes fonctions valent mieux qu\'un agent avec 50 outils.', url: 'https://x.com/jonvolio/status/2118690309383029139' },
];

// Pas de post LinkedIn pour l'instant : la home affiche un 2e article du blog. Ajouter ici { text, url } quand il y en a un.
export const linkedinPost: { text: string; url: string } | null = null;
