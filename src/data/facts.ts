// Figures of the before / after, measured on 2026-12-08.
// "Avant": the WordPress site still online at www.sd-traitement-termites.fr, and its HTML archive.
// "Après": the Astro rebuild (repository sd-traitement-termites), built and served locally.
// Lighthouse figures live in lighthouse.json (one run per page, mobile, default settings).

export const SITE_URL = "https://www.sd-traitement-termites.fr";

// W3C Nu HTML Checker (vnu.jar), every page of each site
export const w3c = {
	before: { errors: 4196, warnings: 5365, pages: 119, pagesWithErrors: 119 },
	after: { errors: 0, warnings: 0, pages: 123, pagesWithErrors: 0 },
};

// Home page, raw HTML document (before compression)
export const homeHtmlKiB = { before: 956, after: 91 };

// Script files loaded by the home page
export const homeScripts = { before: 38, after: 0 };

export const stack = {
	after: {
		name: "Astro",
		parts: [
			"Pages HTML générées à l’avance : rien à calculer à chaque visite",
			"Aucune extension, aucune base de données, aucune page d’administration",
			"Aucun script ni cookie de service tiers",
			"Images converties en WebP, en plusieurs tailles",
			"Code source sur GitHub, hébergement OVH",
		],
	},
};

export const content = {
	pages: 80,
	posts: 42,
	reviews: 10,
	media: 200,
	urlsKept: 119,
	corrections: 196,
	correctedFiles: 84,
	flagged: 6,
};

// A few corrections from docs/corrections-orthographe.md of the site repository
export const correctionExamples = [
	{ before: "les huiles sont se spécialisentes pour nourrir le bois", after: "les huiles sont excellentes pour nourrir le bois", why: "Mot abîmé par un ancien rechercher-remplacer" },
	{ before: "Tous les informations indiquées sur le site", after: "Toutes les informations indiquées sur le site", why: "Accord" },
	{ before: "Devis et déplacement gratuit", after: "Devis et déplacement gratuits", why: "Accord, dans les titres de nombreuses pages" },
	{ before: "…des traces de sciure sur votre plancher ou les encadrements de vos portes. Nous vous recommandons vivement…", after: "…des traces de sciure sur votre plancher ou les encadrements de vos portes, nous vous recommandons vivement…", why: "Phrase en « Si… » coupée par un point, sur 9 pages" },
];

export const novelties = [
	{ icon: "ph:phone", title: "Numéros protégés", text: "Les numéros de téléphone sont encodés dans le code de la page : les robots qui collectent des numéros ne les lisent plus, les visiteurs les voient et les appellent comme avant." },
	{ icon: "ph:envelope-simple", title: "Formulaire de contact", text: "Le formulaire de l’ancien site est repris champ par champ, avec une protection anti-robots sans reCAPTCHA. Il reste à le brancher sur une adresse e-mail." },
	{ icon: "ph:buildings", title: "Page « Notre entreprise »", text: "L’histoire, les valeurs, les certifications et la zone d’intervention, rassemblées sur une page dédiée, résumée sur l’accueil." },
	{ icon: "ph:device-mobile", title: "Pensé pour le mobile", text: "Menu mobile plein écran avec les agences et les numéros, barre « Appeler / Devis gratuit » toujours visible en bas de l’écran." },
	{ icon: "ph:images", title: "Images optimisées", text: "Chaque image existe en plusieurs tailles au format WebP : un téléphone télécharge une image adaptée à son écran, pas celle d’un écran de bureau." },
	{ icon: "ph:scales", title: "Mentions légales à jour", text: "Keir comme webmaster et OVH comme hébergeur. Le numéro de l’ancienne agence est retiré." },
];


// Security: what anyone could see from outside on 2026-12-08 (public pages, response headers, public API index).
// Read-only checks, no login attempt, no attack.
export const security = {
	rows: [
		{
			topic: "Accès à l’administration",
			before: "Détenu par l’ancienne agence : l’entreprise ne peut ni mettre le site à jour, ni vérifier qui y a accès, ni couper un accès.",
			after: "Pas d’administration en ligne. Le code appartient à l’entreprise, sur son propre dépôt GitHub.",
		},
		{
			topic: "Logiciel sur le serveur",
			before: "WordPress et PHP 8.2, dont le support de sécurité s’arrête le 31 décembre 2026. La version de PHP est annoncée dans chaque réponse du serveur.",
			after: "Aucun : le serveur envoie des fichiers prêts à l’emploi, sans code à exécuter ni base de données.",
		},
		{
			topic: "Extensions à maintenir",
			before: "Plus de 20, dont des accès à distance pour l’IA (Elementor MCP), un outil de sauvegarde et migration, un outil d’import. Chacune doit être mise à jour dès qu’une faille est publiée.",
			after: "Aucune.",
		},
		{
			topic: "Portes d’entrée publiques",
			before: "483 adresses d’API ouvertes sur Internet et XML-RPC actif, une cible classique des attaques par mot de passe.",
			after: "Aucune : il n’y a rien à interroger, seulement des pages à lire.",
		},
		{
			topic: "En-têtes de sécurité HTTP",
			before: "Aucun des 6 en-têtes recommandés (HTTPS forcé, politique de contenu, protection contre l’affichage dans un cadre…).",
			after: "À configurer chez OVH à la mise en ligne.",
		},
		{
			topic: "Services tiers",
			before: "Google Tag Manager, Google Analytics, reCAPTCHA et Trustindex chargés sur l’accueil : du code extérieur, que l’entreprise ne contrôle pas, s’exécute sur chaque visite.",
			after: "Aucun script tiers : si l’un de ces services est piraté, le site n’est pas touché.",
		},
		{
			topic: "Cookies sans consentement",
			before: "Un cookie Google (reCAPTCHA) est déposé dès l’arrivée sur la page, avant que le visiteur ait répondu au bandeau. En France, la CNIL impose de recueillir l’accord avant tout cookie non indispensable : c’est illégal.",
			after: "Aucun cookie déposé : aucun consentement à demander, plus de bandeau.",
		},
		{
			topic: "Numéros de téléphone",
			before: "1 096 liens d’appel en clair dans le code des pages, faciles à collecter par les robots de démarchage.",
			after: "Encodés dans le code, affichés normalement aux visiteurs.",
		},
		{
			topic: "Versions affichées",
			before: "Les versions de PHP, d’Elementor et de l’extension du thème sont lisibles par tous : un attaquant sait quelles failles essayer.",
			after: "Aucune.",
		},
	],
	positives: "L’ancien site avait quelques protections : extension Wordfence, page de connexion masquée, liste des comptes non publique.",
};

// Most frequent W3C errors on the old site
export const w3cTop = [
	{ count: 1748, label: "Scripts déclarés avec un type invalide (chargement différé de WP Rocket)" },
	{ count: 558, label: "Liens d’appel mal formés (espaces dans les numéros)" },
	{ count: 340, label: "Valeurs CSS invalides dans le code généré par Elementor" },
	{ count: 189, label: "Styles placés au milieu de la page au lieu de l’en-tête" },
	{ count: 188, label: "Blocs imbriqués dans des éléments qui ne peuvent pas les contenir" },
];

// docs/corrections-orthographe.md of the site repository
export const correctionTypes = [
	{ label: "Accords", count: 142 },
	{ label: "Orthographe", count: 26 },
	{ label: "Grammaire", count: 13 },
	{ label: "Typographie", count: 7 },
	{ label: "Conjugaison", count: 5 },
	{ label: "Mots manquants", count: 2 },
	{ label: "Homophones", count: 1 },
];
