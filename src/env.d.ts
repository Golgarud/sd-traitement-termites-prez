declare namespace App {
	interface Locals {
		/** Set by the middleware when the request carries a valid token cookie. */
		authorized: boolean;
		/** Set when a ?token= value was given but did not match. */
		tokenError?: boolean;
	}
}
