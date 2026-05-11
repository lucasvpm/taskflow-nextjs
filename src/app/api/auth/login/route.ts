import argon2 from "argon2";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth/session";
import { normalizeEmail } from "@/lib/auth/sanitise";

export async function POST(request: Request) {
	try {
		const body = await request.json();

		const email = normalizeEmail(body.email);
		const password = String(body.password ?? "");

		if (!email || !password) {
			return NextResponse.json(
				{ error: "Email e senha são obrigatórios." },
				{ status: 400 },
			);
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(email)) {
			return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
		}

		const checkUser = await prisma.user.findUnique({
			where: { email },
		});

		if (!checkUser) {
			return NextResponse.json(
				{ error: "Credenciais inválidas." },
				{ status: 401 },
			);
		}

		const isValid = await argon2.verify(checkUser.passwordHash, password);

		if (!isValid) {
			return NextResponse.json(
				{ error: "Credenciais inválidas." + password },
				{ status: 401 },
			);
		}

		await createSession({
			sub: checkUser.id,
			email: checkUser.email,
			role: checkUser.role,
		});

		return NextResponse.json(
			{
				user: {
					id: checkUser.id,
					name: checkUser.name,
					email: checkUser.email,
					role: checkUser.role,
				},
			},
			{ status: 200 },
		);
	} catch (error) {
		console.error("Erro ao fazer login:", error);

		return NextResponse.json(
			{ error: "Erro interno ao fazer login." },
			{ status: 500 },
		);
	}
}
