// Address of the new website, once it is online. Until then the "Première proposition"
// menu entry stays visible but inactive, marked "Bientôt".
export const PROPOSAL_URL: string | null = null;

export const NAV = [
	{ href: "/", label: "Pourquoi Keir" },
	{ href: "/comparatif/", label: "Comparatif" },
	{ href: "/tarifs/", label: "Tarifs" },
] as const;
