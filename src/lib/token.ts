import { ACCESS_TOKEN } from "astro:env/server";
import { createHash, timingSafeEqual } from "node:crypto";

export const TOKEN_PARAM = "token";
export const TOKEN_COOKIE = "sd_prez_token";
export const TOKEN_MAX_AGE = 60 * 60 * 24 * 90;
/** The access page, and where it sends the visitor back once the token is accepted. */
export const GATE_PATH = "/acces/";
export const NEXT_PARAM = "suite";

const SHA1 = /^[0-9a-f]{40}$/;

export const normalizeToken = (value: string) => value.trim().toLowerCase();

// Hashing both sides gives equal-length buffers, so the comparison stays constant-time whatever the input.
const digest = (value: string) => createHash("sha256").update(value).digest();

/** True when the candidate matches ACCESS_TOKEN. A malformed ACCESS_TOKEN locks everyone out. */
export function isValidToken(candidate: string | null | undefined): boolean {
	if (!candidate || !SHA1.test(ACCESS_TOKEN)) return false;
	return timingSafeEqual(
		digest(normalizeToken(candidate)),
		digest(ACCESS_TOKEN),
	);
}

/** The page to go back to: a path of this site only, never another host. */
export const safeNext = (value: string | null | undefined) =>
	value?.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\")
		? value
		: "/";
