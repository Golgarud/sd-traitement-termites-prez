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
	before: {
		name: "WordPress",
		parts: [
			"Thème Coherence + thème enfant",
			"Elementor (constructeur de pages)",
			"WP Rocket (cache et chargement différé)",
			"Contact Form 7 + reCAPTCHA + Honeypot",
			"Complianz + Consent Mode Pro (bandeau cookies)",
			"Depicter (diaporama)",
			"Shortcodes Ultimate, WP Media Folder, Coherence Core",
			"Google Tag Manager, widget d’avis Trustindex",
		],
	},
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

export const nextSteps = [
	{ title: "Brancher le formulaire de contact", text: "Choisir l’adresse e-mail qui reçoit les demandes de devis." },
	{ title: "Mettre en ligne chez OVH", text: "Les adresses des pages sont identiques : aucune redirection à prévoir." },
	{ title: "Valider les points de contenu", text: "6 passages à confirmer par l’entreprise (termes techniques, mesures, références légales)." },
	{ title: "Mesure d’audience", text: "À rebrancher si besoin, de préférence une solution sans cookies, pour garder un site sans bandeau." },
	{ title: "Google Search Console", text: "Déclarer le nouveau plan du site et suivre l’indexation après la bascule." },
];
