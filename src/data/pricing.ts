// Grille tarifaire — SEULE source de vérité des prix affichés sur le site.
// Toute page, carte, FAQ ou schema JSON-LD qui cite un prix lit ce fichier.
// Grille du 27.09.2026, amendée le 09.11 : trois services (site web, app mobile, IA). Offre SEO local fermée.
// Site web statique (Astro) dès 850, site Webflow dès 950.
// Pas de taux horaire affiché, pas de prix en EUR (pages villes frontalières : devis en CHF).

export const pricing = {
  siteWeb: {
    label: "Développement de site web",
    from: 850,
    display: "Dès CHF 850",
    note: "Devis sur demande",
    // Site statique sur mesure (Astro)
  },
  webflow: {
    label: "Site Webflow",
    from: 950,
    display: "Dès CHF 950",
    note: "Devis sur demande",
  },
  appMobile: {
    label: "Application mobile",
    from: null,
    display: "Sur devis",
    note: "Devis sur demande",
  },
  appSurMesure: {
    label: "Application sur mesure",
    from: null,
    display: "Sur devis",
    note: "Devis sur demande",
  },
  agentIA: {
    label: "Agent IA Hermès pour entreprise",
    from: 1500,
    display: "Dès CHF 1'500",
    note: "Sur devis",
    // Coût de fonctionnement payé directement par le client (hébergement Infomaniak + API du modèle)
    runningCost: "dès CHF 15 / mois",
  },
  formationIA: {
    label: "Formation IA (entreprise ou particulier)",
    from: null,
    display: "Sur devis",
    note: "Devis sur mesure",
  },
} as const;

// Logiciel de gestion de box (/logiciel-gestion-box) : mise en place unique, puis une base mensuelle
// et un prix par box dégressif par tranche (`upTo` = dernière box de la tranche).
export const gestionBox = {
  setupFrom: 850,
  base: 19,
  tiers: [
    { upTo: 100, perUnit: 0.7 },
    { upTo: 200, perUnit: 0.6 },
    { upTo: Infinity, perUnit: 0.4 },
  ],
};

/** Abonnement mensuel en francs pour `units` box et places. */
export function boxMonthlyPrice(units: number): number {
  const n = Math.max(0, Math.floor(units));
  let from = 0;
  let total = gestionBox.base;
  for (const t of gestionBox.tiers) {
    total += t.perUnit * Math.max(0, Math.min(n, t.upTo) - from);
    from = t.upTo;
  }
  return total;
}

// Conditions communes
export const terms = {
  payment: "20 % à la commande, 80 % à la livraison",
  commitment: "Aucun contrat de durée : le suivi mensuel se résilie d'un mois à l'autre",
};

/** Formate un montant CHF à la suisse : 1500 → "1'500". */
export function chf(n: number): string {
  return n.toLocaleString("de-CH").replace(/’/g, "'");
}

// Les 3 offres affichées en cartes (page /tarifs, cartes v2).
export const offers = [
  {
    name: "Site web",
    subtitle: "Un site clair, rapide, trouvable",
    prefix: "Dès",
    price: chf(pricing.siteWeb.from),
    unit: "CHF",
    after: "Devis sur demande",
    highlighted: false,
    features: [
      "Site statique sur mesure, très rapide",
      "Optimisé pour Google dès la mise en ligne",
      `Site Webflow (géré par vous) : dès CHF ${chf(pricing.webflow.from)}`,
    ],
    href: "/services/creation-site-web",
    hrefLabel: "Création de site web",
    cta: "Demander un devis",
  },
  {
    name: "IA en entreprise",
    subtitle: "Agent IA Hermès, automatisation",
    prefix: "Dès",
    price: chf(pricing.agentIA.from),
    unit: "CHF",
    after: `Fonctionnement ${pricing.agentIA.runningCost}, hébergé en Suisse`,
    highlighted: true,
    features: [
      "Un agent branché sur vos outils",
      "Vous validez avant chaque envoi",
      "Formation IA équipe ou individuelle : sur devis",
    ],
    href: "/hermes",
    hrefLabel: "Agent IA Hermès",
    cta: "Parler de mon projet IA",
  },
  {
    name: "Application mobile",
    subtitle: "iPhone et Android",
    prefix: "",
    price: "Sur devis",
    unit: "",
    after: "Selon votre projet",
    highlighted: false,
    features: [
      "De l'idée à la publication sur les stores",
      "Une première version simple, puis on ajoute",
      "Un seul interlocuteur",
    ],
    href: "/services/developpement-application-mobile",
    hrefLabel: "Développement d'application mobile",
    cta: "Parler de mon app",
  },
];
