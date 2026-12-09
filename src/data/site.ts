// Address of the new website, once it is online. Linked at the bottom of the "Première proposition"
// page; until then that page shows "Lien bientôt disponible".
export const PROPOSAL_URL: string | null = null;

export const NAV = [
	{ href: "/", label: "Pourquoi Keir" },
	{ href: "/comparatif/", label: "Comparatif" },
	{ href: "/tarifs/", label: "Tarifs" },
] as const;

// Shown as a button at the end of the menu.
export const PROPOSAL_PAGE = {
	href: "/premiere-proposition/",
	label: "Première proposition",
} as const;
