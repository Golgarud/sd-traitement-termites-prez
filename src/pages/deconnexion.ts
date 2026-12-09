import type { APIRoute } from "astro";
import { GATE_PATH, TOKEN_COOKIE } from "@/lib/token";

export const GET: APIRoute = ({ cookies }) => {
	cookies.delete(TOKEN_COOKIE, { path: "/" });
	return new Response(null, { status: 303, headers: { Location: GATE_PATH } });
};
