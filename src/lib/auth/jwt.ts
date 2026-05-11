import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export type SessionPayload = {
	sub: string;
	email: string;
	name: string;
	role: "ADMIN" | "MANAGER" | "MEMBER";
};

export async function signSessionToken(payload: SessionPayload) {
	return new SignJWT(payload)
		.setProtectedHeader({ alg: "HS256" })
		.setIssuedAt()
		.setExpirationTime("7d")
		.sign(secret);
}

export async function verifySessionToken(token: string) {
	const { payload } = await jwtVerify(token, secret);
	return payload as SessionPayload;
}
