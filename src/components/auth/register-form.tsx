"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";

interface FieldError {
	name?: string;
	email?: string;
	password?: string;
	confirmPassword?: string;
}

function validate(
	name: string,
	email: string,
	password: string,
	confirmPassword: string,
): FieldError {
	const errors: FieldError = {};
	if (!name.trim() || name.trim().length < 2)
		errors.name = "Nome deve ter pelo menos 2 caracteres.";
	if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
		errors.email = "Informe um e-mail válido.";
	if (!password || password.length < 8)
		errors.password = "A senha deve ter pelo menos 8 caracteres.";
	if (password !== confirmPassword)
		errors.confirmPassword = "As senhas não coincidem.";
	return errors;
}

/* Indicador de força de senha */
function PasswordStrength({ password }: { password: string }) {
	if (!password) return null;

	const checks = [
		password.length >= 8,
		/[A-Z]/.test(password),
		/[0-9]/.test(password),
		/[^A-Za-z0-9]/.test(password),
	];
	const score = checks.filter(Boolean).length;

	const levels = [
		{ label: "Fraca", color: "bg-destructive" },
		{ label: "Razoável", color: "bg-warning" },
		{ label: "Boa", color: "bg-warning" },
		{ label: "Forte", color: "bg-success" },
	];
	const level = levels[score - 1] ?? levels[0];

	return (
		<div className="mt-2 space-y-1.5">
			<div className="flex gap-1">
				{[1, 2, 3, 4].map((i) => (
					<div
						key={i}
						className={cn(
							"h-1 flex-1 rounded-full transition-all duration-300",
							i <= score ? level.color : "bg-border",
						)}
					/>
				))}
			</div>
			<p
				className={cn(
					"text-[11px]",
					score >= 4
						? "text-success"
						: score >= 2
							? "text-warning"
							: "text-destructive",
				)}
			>
				Senha {level.label}
				{score < 4 && " — adicione letras maiúsculas, números ou símbolos"}
			</p>
		</div>
	);
}

export function RegisterForm() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [globalError, setGlobalError] = useState<string | null>(null);
	const [fieldErrors, setFieldErrors] = useState<FieldError>({});
	const [password, setPassword] = useState("");

	async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setGlobalError(null);

		const form = e.currentTarget;
		const name = (form.elements.namedItem("name") as HTMLInputElement).value;
		const email = (form.elements.namedItem("email") as HTMLInputElement).value;
		const pwd = (form.elements.namedItem("password") as HTMLInputElement).value;
		const confirmPassword = (
			form.elements.namedItem("confirmPassword") as HTMLInputElement
		).value;

		const errors = validate(name, email, pwd, confirmPassword);
		if (Object.keys(errors).length > 0) {
			setFieldErrors(errors);
			return;
		}
		setFieldErrors({});
		setLoading(true);

		// TODO: substituir pela chamada real à sua API de registro
		// Exemplo:
		const res = await fetch("/api/auth/register", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ name, email, password: pwd }),
		});
		if (!res.ok) {
			setGlobalError("Este e-mail já está em uso.");
			setLoading(false);
			return;
		}
		window.location.href = "/dashboard";

		await new Promise((r) => setTimeout(r, 1400));

		setLoading(false);
		setSuccess(true);
	}

	/* ── Estado de sucesso ── */
	if (success) {
		return (
			<div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-muted/40 px-6 py-10 text-center">
				<div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15">
					<Icon name="checkCircle2" className="h-6 w-6 text-success" />
				</div>
				<div className="space-y-1">
					<p className="text-base font-semibold text-foreground">
						Conta criada com sucesso!
					</p>
					<p className="text-sm text-muted-foreground">
						Verifique seu e-mail para ativar a conta e começar a usar o
						TaskFlow.
					</p>
				</div>
				<a
					href="/login"
					className="mt-2 inline-flex h-9 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
				>
					Ir para o login
				</a>
			</div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4" noValidate>
			{/* Erro global */}
			{globalError && (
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
						<title>Erro</title>
						<circle cx="12" cy="12" r="10" />
						<line x1="12" y1="8" x2="12" y2="12" />
						<line x1="12" y1="16" x2="12.01" y2="16" />
					</svg>
					{globalError}
				</div>
			)}

			{/* Nome */}
			<div className="space-y-1.5">
				<label
					htmlFor="name"
					className="block text-sm font-medium text-foreground"
				>
					Nome completo
				</label>
				<input
					id="name"
					name="name"
					type="text"
					autoComplete="name"
					required
					placeholder="Seu nome"
					disabled={loading}
					aria-invalid={!!fieldErrors.name}
					className={cn(
						"flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
						"placeholder:text-muted-foreground",
						"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
						"disabled:cursor-not-allowed disabled:opacity-50",
						fieldErrors.name
							? "border-destructive focus-visible:ring-destructive/30"
							: "border-input",
					)}
				/>
				{fieldErrors.name && (
					<p className="text-xs text-destructive">{fieldErrors.name}</p>
				)}
			</div>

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
					aria-invalid={!!fieldErrors.email}
					className={cn(
						"flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
						"placeholder:text-muted-foreground",
						"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
						"disabled:cursor-not-allowed disabled:opacity-50",
						fieldErrors.email
							? "border-destructive focus-visible:ring-destructive/30"
							: "border-input",
					)}
				/>
				{fieldErrors.email && (
					<p className="text-xs text-destructive">{fieldErrors.email}</p>
				)}
			</div>

			{/* Senha */}
			<div className="space-y-1.5">
				<label
					htmlFor="password"
					className="block text-sm font-medium text-foreground"
				>
					Senha
				</label>
				<div className="relative">
					<input
						id="password"
						name="password"
						type={showPassword ? "text" : "password"}
						autoComplete="new-password"
						required
						placeholder="Mínimo 8 caracteres"
						disabled={loading}
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						aria-invalid={!!fieldErrors.password}
						className={cn(
							"flex h-9 w-full rounded-md border bg-transparent px-3 py-1 pr-10 text-sm shadow-sm transition-colors",
							"placeholder:text-muted-foreground",
							"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
							"disabled:cursor-not-allowed disabled:opacity-50",
							fieldErrors.password
								? "border-destructive focus-visible:ring-destructive/30"
								: "border-input",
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
				<PasswordStrength password={password} />
				{fieldErrors.password && (
					<p className="text-xs text-destructive">{fieldErrors.password}</p>
				)}
			</div>

			{/* Confirmar senha */}
			<div className="space-y-1.5">
				<label
					htmlFor="confirmPassword"
					className="block text-sm font-medium text-foreground"
				>
					Confirmar senha
				</label>
				<div className="relative">
					<input
						id="confirmPassword"
						name="confirmPassword"
						type={showConfirm ? "text" : "password"}
						autoComplete="new-password"
						required
						placeholder="Repita a senha"
						disabled={loading}
						aria-invalid={!!fieldErrors.confirmPassword}
						className={cn(
							"flex h-9 w-full rounded-md border bg-transparent px-3 py-1 pr-10 text-sm shadow-sm transition-colors",
							"placeholder:text-muted-foreground",
							"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
							"disabled:cursor-not-allowed disabled:opacity-50",
							fieldErrors.confirmPassword
								? "border-destructive focus-visible:ring-destructive/30"
								: "border-input",
						)}
					/>
					<button
						type="button"
						onClick={() => setShowConfirm((v) => !v)}
						disabled={loading}
						aria-label={
							showConfirm ? "Ocultar confirmação" : "Mostrar confirmação"
						}
						className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none"
					>
						<Icon name={showConfirm ? "eyeOff" : "eye"} className="h-4 w-4" />
					</button>
				</div>
				{fieldErrors.confirmPassword && (
					<p className="text-xs text-destructive">
						{fieldErrors.confirmPassword}
					</p>
				)}
			</div>

			{/* Submit */}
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
						Criando conta…
					</>
				) : (
					<>
						<Icon name="checkSquare" className="h-4 w-4" />
						Criar conta grátis
					</>
				)}
			</button>
		</form>
	);
}
