import { tv } from "tailwind-variants";

// From keirozen-front (src/components/starwind/button/variants.ts). Starwind full set: https://starwind.dev/docs/components/button
export const button = tv({
	base: [
		"inline-flex items-center justify-center gap-2 rounded-sm border border-transparent font-bold whitespace-nowrap",
		// Admin .btn metrics (assets/scss/components/_button.scss), one notch taller for 16px labels.
		"h-12 px-5 text-base [&_svg:not([class*='size-'])]:size-5",
		"[&_svg]:pointer-events-none [&_svg]:shrink-0",
		"transition-all",
		"disabled:pointer-events-none disabled:opacity-50",
		"data-disabled:pointer-events-none data-disabled:opacity-50",
	],
	variants: {
		variant: {
			primary:
				"bg-primary border-primary text-white hover:bg-primary-hover hover:border-primary-hover",
			outline:
				"text-primary border-primary/50 bg-transparent hover:bg-primary-hover hover:border-primary-hover hover:text-white",
			// Dark surfaces (night, primary).
			inverse:
				"bg-grey-50 border-grey-50 text-primary hover:bg-inverse-hover hover:border-inverse-hover",
			"inverse-outline":
				"border-grey-50/40 text-grey-50 bg-transparent hover:border-grey-50 hover:bg-grey-50/10",
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});
