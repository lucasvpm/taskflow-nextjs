import { RegisterForm } from "@/components/auth/register-form";
import { Icon } from "@/components/icon";
import Link from "next/link";

const benefits = [
	{
		icon: "checkCircle2" as const,
		text: "Kanban e gestão de tarefas ilimitados",
	},
	{
		icon: "checkCircle2" as const,
		text: "Convide sua equipe sem custo adicional",
	},
	{
		icon: "checkCircle2" as const,
		text: "Relatórios e métricas em tempo real",
	},
	{
		icon: "checkCircle2" as const,
		text: "14 dias grátis, sem cartão de crédito",
	},
];

export default function RegisterPage() {
	return (
		<div className="grid min-h-screen lg:grid-cols-2">
			{/* ── Painel esquerdo — branding ── */}
			<div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-sidebar px-12 py-10">
				{/* Grid decorativo */}
				<div
					className="pointer-events-none absolute inset-0 opacity-[0.04]"
					style={{
						backgroundImage:
							"linear-gradient(var(--sidebar-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--sidebar-foreground) 1px, transparent 1px)",
						backgroundSize: "40px 40px",
					}}
				/>
				<div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sidebar-primary opacity-10 blur-3xl" />
				<div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-sidebar-primary opacity-10 blur-3xl" />

				{/* Logo */}
				<div className="relative z-10 flex items-center gap-2.5">
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary shadow-lg">
						<Icon
							name="checkSquare"
							className="h-4 w-4 text-sidebar-primary-foreground"
						/>
					</div>
					<span className="text-lg font-bold tracking-tight text-sidebar-foreground">
						TaskFlow
					</span>
				</div>

				{/* Conteúdo central */}
				<div className="relative z-10 space-y-8">
					<div className="space-y-3">
						<p className="text-[11px] font-semibold uppercase tracking-widest text-sidebar-primary">
							Comece agora — é grátis
						</p>
						<h1 className="text-4xl font-bold leading-tight tracking-tight text-sidebar-foreground">
							Sua equipe merece
							<br />
							uma ferramenta melhor.
						</h1>
						<p className="text-base leading-relaxed text-sidebar-foreground/60">
							Junte-se a centenas de times que já usam o TaskFlow para entregar
							mais com menos esforço.
						</p>
					</div>

					{/* Benefits list */}
					<ul className="space-y-3">
						{benefits.map((b) => (
							<li key={b.text} className="flex items-center gap-3">
								<div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sidebar-primary/20">
									<Icon
										name={b.icon}
										className="h-3 w-3 text-sidebar-primary"
									/>
								</div>
								<span className="text-sm text-sidebar-foreground/80">
									{b.text}
								</span>
							</li>
						))}
					</ul>

					{/* Social proof */}
					<div className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-sidebar-accent/40 px-4 py-3">
						<div className="flex -space-x-2">
							{["A", "R", "J", "L"].map((initial) => (
								<div
									key={initial}
									className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-sidebar bg-sidebar-primary text-[10px] font-bold text-sidebar-primary-foreground"
								>
									{initial}
								</div>
							))}
						</div>
						<p className="text-xs text-sidebar-foreground/70">
							<span className="font-semibold text-sidebar-foreground">
								+480 times
							</span>{" "}
							criaram conta este mês
						</p>
					</div>
				</div>

				{/* Rodapé legal */}
				<p className="relative z-10 text-[11px] text-sidebar-foreground/30">
					Ao criar sua conta você concorda com os{" "}
					<a
						href="/termos"
						className="underline underline-offset-2 hover:text-sidebar-foreground/60 transition-colors"
					>
						Termos de Uso
					</a>{" "}
					e a{" "}
					<a
						href="/privacidade"
						className="underline underline-offset-2 hover:text-sidebar-foreground/60 transition-colors"
					>
						Política de Privacidade
					</a>
					.
				</p>
			</div>

			{/* ── Painel direito — formulário ── */}
			<div className="flex items-center justify-center px-6 py-12 sm:px-12">
				<div className="w-full max-w-sm space-y-8">
					{/* Logo mobile */}
					<div className="flex items-center gap-2 lg:hidden">
						<div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
							<Icon
								name="checkSquare"
								className="h-4 w-4 text-primary-foreground"
							/>
						</div>
						<span className="text-base font-bold tracking-tight">TaskFlow</span>
					</div>

					{/* Header */}
					<div className="space-y-1.5">
						<h2 className="text-2xl font-bold tracking-tight text-foreground">
							Criar sua conta
						</h2>
						<p className="text-sm text-muted-foreground">
							14 dias grátis · Sem cartão de crédito
						</p>
					</div>

					{/* Formulário */}
					<RegisterForm />

					{/* Divider 
					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<div className="w-full border-t border-border" />
						</div>
						<div className="relative flex justify-center text-xs">
							<span className="bg-background px-3 text-muted-foreground">
								ou continue com
							</span>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<OAuthButton provider="google" label="Google" />
						<OAuthButton provider="github" label="GitHub" />
					</div>
					*/}
					{/* Já tem conta */}
					<p className="text-center text-xs text-muted-foreground">
						Já tem uma conta?{" "}
						<Link
							href="/login"
							className="font-medium text-primary underline-offset-4 hover:underline"
						>
							Entrar
						</Link>
					</p>
				</div>
			</div>
		</div>
	);
}

function OAuthButton({
	provider,
	label,
}: {
	provider: "google" | "github";
	label: string;
}) {
	const svgs = {
		google: (
			<svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
				<title>Google</title>
				<path
					d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
					fill="#4285F4"
				/>
				<path
					d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
					fill="#34A853"
				/>
				<path
					d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
					fill="#FBBC05"
				/>
				<path
					d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
					fill="#EA4335"
				/>
			</svg>
		),
		github: (
			<svg viewBox="0 0 24 24" className="h-4 w-4 fill-foreground" aria-hidden>
				<title>GitHub</title>
				<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
			</svg>
		),
	};

	return (
		<button
			type="button"
			className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
		>
			{svgs[provider]}
			{label}
		</button>
	);
}
