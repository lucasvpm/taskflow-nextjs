"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";

export function LoginForm() {
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError(null);
		setLoading(true);

		const form = e.currentTarget;
		const email = (form.elements.namedItem("email") as HTMLInputElement).value;
		const password = (form.elements.namedItem("password") as HTMLInputElement)
			.value;

		// TODO: chamar sua função de autenticação aqui

		try {
			const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password }),
			});
			if (!res.ok) {
				setError("E-mail ou senha inválidos. Tente novamente.");
				setLoading(false);
				return;
			}
			window.location.href = "/dashboard";

			// Simulação temporária — remover quando integrar auth real
			await new Promise((r) => setTimeout(r, 1200));
			if (email === "erro@teste.com") {
				setError("E-mail ou senha inválidos. Tente novamente.");
				setLoading(false);
				return;
			}

			setLoading(false);
		} catch (err) {
			console.error("Erro ao fazer login:", err);
			setError("Ocorreu um erro ao tentar entrar. Tente novamente mais tarde.");
			setLoading(false);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4" noValidate>
			{/* Mensagem de erro */}
			{error && (
				<div
					role="alert"
					className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/8 px-3.5 py-3 text-sm text-destructive"
				>
					<svg
						className="mt-0.5 h-4 w-4 shrink-0"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth={2}
						aria-hidden
					>
						<title>Icone de erro</title>
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<line x1="12" y1="16" x2="12.01" y2="16" />
					</svg>
					{error}
				</div>
			)}

			{/* E-mail */}
			<div className="space-y-1.5">
				<label
					htmlFor="email"
					className="block text-sm font-medium text-foreground"
				>
					E-mail
				</label>
				<input
					id="email"
					name="email"
					type="email"
					autoComplete="email"
					required
					placeholder="seu@email.com"
					disabled={loading}
					className={cn(
						"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
						"placeholder:text-muted-foreground",
						"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
						"disabled:cursor-not-allowed disabled:opacity-50",
					)}
				/>
			</div>

			{/* Senha */}
			<div className="space-y-1.5">
				<div className="flex items-center justify-between">
					<label
						htmlFor="password"
						className="block text-sm font-medium text-foreground"
					>
						Senha
					</label>
					<a
						href="/esqueci-senha"
						className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline transition-colors"
						tabIndex={-1}
					>
						Esqueci a senha
					</a>
				</div>
				<div className="relative">
					<input
						id="password"
						name="password"
						type={showPassword ? "text" : "password"}
						autoComplete="current-password"
						required
						placeholder="••••••••"
						disabled={loading}
						className={cn(
							"flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pr-10 text-sm shadow-sm transition-colors",
							"placeholder:text-muted-foreground",
							"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
							"disabled:cursor-not-allowed disabled:opacity-50",
						)}
					/>
					<button
						type="button"
						onClick={() => setShowPassword((v) => !v)}
						disabled={loading}
						aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
						className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none"
					>
						<Icon name={showPassword ? "eyeOff" : "eye"} className="h-4 w-4" />
					</button>
				</div>
			</div>

			{/* Lembrar-me */}
			<div className="flex items-center gap-2">
				<input
					id="remember"
					name="remember"
					type="checkbox"
					disabled={loading}
					className="h-4 w-4 rounded border-input accent-primary disabled:cursor-not-allowed"
				/>
				<label
					htmlFor="remember"
					className="text-sm text-muted-foreground select-none"
				>
					Lembrar de mim por 30 dias
				</label>
			</div>

			{/* Botão */}
			<button
				type="submit"
				disabled={loading}
				className={cn(
					"mt-2 inline-flex h-9 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-all",
					"hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
					"disabled:cursor-not-allowed disabled:opacity-70 active:translate-y-px",
				)}
			>
				{loading ? (
					<>
						<Icon name="loader" className="h-4 w-4 animate-spin" />
						Entrando…
					</>
				) : (
					<>
						<Icon name="logIn" className="h-4 w-4" />
						Entrar
					</>
				)}
			</button>
		</form>
	);
}
