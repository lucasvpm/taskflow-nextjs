import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { normalizeEmail, sanitizeName } from "@/lib/auth/sanitise";

export async function POST(request: Request) {
	try {
		const body = await request.json();

		const name = sanitizeName(body.name);
		const email = normalizeEmail(body.email);
		const password = String(body.password ?? "");

		if (!name || !email || !password) {
			return NextResponse.json(
				{ error: "Nome, email e senha são obrigatórios." },
				{ status: 400 },
			);
		}

		if (name.length < 2 || name.length > 80) {
			return NextResponse.json({ error: "Nome inválido." }, { status: 400 });
		}

		if (/[<>]/.test(name)) {
			return NextResponse.json(
				{ error: "Nome contém caracteres inválidos." },
				{ status: 400 },
			);
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!emailRegex.test(email)) {
			return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
		}

		const existingUser = await prisma.user.findUnique({
			where: { email },
		});

		if (existingUser) {
			return NextResponse.json(
				{ error: "Este e-mail já está em uso." },
				{ status: 409 },
			);
		}

		const passwordHash = await hashPassword(password);

		const user = await prisma.user.create({
			data: {
				name,
				email,
				passwordHash,
			},
		});

		await createSession({
			sub: user.id,
			email: user.email,
			role: user.role,
		});

		return NextResponse.json(
			{
				user: {
					id: user.id,
					name: user.name,
					email: user.email,
					role: user.role,
				},
			},
			{ status: 201 },
		);
	} catch (error) {
		console.error("Erro ao registrar usuário:", error);

		return NextResponse.json(
			{ error: "Erro interno ao cadastrar usuário." },
			{ status: 500 },
		);
	}
}
