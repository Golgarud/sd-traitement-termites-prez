// Address of the new website (preview, token-gated like this presentation). Linked at the bottom of the
// "Première proposition" page with the token appended; null shows "Lien bientôt disponible" instead.
export const PROPOSAL_URL: string | null =
	"https://sd-termites-site.rozenkier.com/";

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
