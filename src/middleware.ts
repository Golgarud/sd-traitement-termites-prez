import { defineMiddleware } from "astro:middleware";
import {
	GATE_PATH,
	isValidToken,
	NEXT_PARAM,
	normalizeToken,
	safeNext,
	TOKEN_COOKIE,
	TOKEN_MAX_AGE,
	TOKEN_PARAM,
} from "@/lib/token";

// Same gate as bbm-assistant-ia: every page needs the token, kept in an httpOnly cookie.
// A shared link (any page + ?token=...) stores it, then redirects to drop it from the address bar.
const PUBLIC_PATHS = new Set([GATE_PATH, "/deconnexion/"]);

export const onRequest = defineMiddleware(async (context, next) => {
	const { url, cookies, locals } = context;
	const fromQuery = url.searchParams.get(TOKEN_PARAM);

	if (fromQuery !== null) {
		url.searchParams.delete(TOKEN_PARAM);
		const back =
			url.pathname === GATE_PATH
				? safeNext(url.searchParams.get(NEXT_PARAM))
				: url.pathname + url.search;
		if (isValidToken(fromQuery)) {
			cookies.set(TOKEN_COOKIE, normalizeToken(fromQuery), {
				path: "/",
				httpOnly: true,
				sameSite: "lax",
				secure: import.meta.env.PROD,
				maxAge: TOKEN_MAX_AGE,
			});
			return context.redirect(back, 303);
		}
		locals.tokenError = true;
		if (url.pathname !== GATE_PATH) {
			return context.redirect(
				`${GATE_PATH}?${NEXT_PARAM}=${encodeURIComponent(back)}&erreur`,
				303,
			);
		}
	}

	locals.authorized = isValidToken(cookies.get(TOKEN_COOKIE)?.value);
	if (!locals.authorized && !PUBLIC_PATHS.has(url.pathname)) {
		return context.redirect(
			`${GATE_PATH}?${NEXT_PARAM}=${encodeURIComponent(url.pathname + url.search)}`,
			303,
		);
	}

	const response = await next();
	response.headers.set("Cache-Control", "private, no-store");
	response.headers.set("X-Robots-Tag", "noindex, nofollow");
	response.headers.set("Referrer-Policy", "no-referrer");
	return response;
});
