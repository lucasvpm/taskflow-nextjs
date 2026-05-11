import { cookies } from "next/headers";
import {
	signSessionToken,
	verifySessionToken,
	type SessionPayload,
} from "./jwt";

const SESSION_COOKIE = "taskflow_session";

export async function createSession(payload: SessionPayload) {
	const token = await signSessionToken(payload);
	const cookieStore = await cookies();

	cookieStore.set(SESSION_COOKIE, token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		path: "/",
		maxAge: 60 * 60 * 24 * 7,
	});
}

export async function getSession() {
	const cookieStore = await cookies();
	const token = cookieStore.get(SESSION_COOKIE)?.value;

	if (!token) return null;

	try {
		return await verifySessionToken(token);
	} catch {
		return null;
	}
}

export async function destroySession() {
	const cookieStore = await cookies();
	cookieStore.delete(SESSION_COOKIE);
}
