import Link from "next/link";

export function HeroSection() {
	return (
		<section className="relative overflow-hidden bg-[#0d1520] min-h-screen flex items-center">
			{/* Background grid */}
			<div
				className="absolute inset-0 opacity-[0.04]"
				style={{
					backgroundImage: `linear-gradient(#3d8ef8 1px, transparent 1px), linear-gradient(to right, #3d8ef8 1px, transparent 1px)`,
					backgroundSize: "64px 64px",
				}}
			/>

			{/* Glow orbs */}
			<div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-[#0b6cf4] opacity-[0.07] blur-[120px] pointer-events-none" />
			<div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#3d8ef8] opacity-[0.06] blur-[100px] pointer-events-none" />

			<div className="relative z-10 mx-auto max-w-6xl px-6 py-28 lg:px-12">
				<div className="max-w-3xl">
					{/* Badge */}
					<div className="inline-flex items-center gap-2 rounded-full border border-[#2e4060] bg-[#182131] px-4 py-1.5 mb-8">
						<span className="h-1.5 w-1.5 rounded-full bg-[#3d8ef8] animate-pulse" />
						<span className="text-xs font-medium text-[#7a91b0] tracking-wide uppercase">
							Gerenciamento ágil de tarefas
						</span>
					</div>

					{/* Headline */}
					<h1 className="text-[3.5rem] leading-[1.1] font-bold tracking-tight text-white mb-6 lg:text-[4.5rem]">
						Organize seu time.{" "}
						<span className="relative">
							<span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#3d8ef8] to-[#22d3ee]">
								Entregue mais.
							</span>
						</span>
					</h1>

					{/* Subheadline */}
					<p className="text-lg text-[#7a91b0] leading-relaxed mb-10 max-w-2xl">
						TaskFlow reúne tarefas, projetos e equipe em um único lugar — com
						visão Kanban, relatórios em tempo real e fluxos que se adaptam ao
						jeito que você trabalha.
					</p>

					{/* CTAs */}
					<div className="flex flex-wrap gap-4 items-center">
						<Link
							href="/registro"
							className="inline-flex items-center gap-2 rounded-md bg-[#0b6cf4] hover:bg-[#0b6cf4]/90 text-white font-semibold px-6 py-3 text-sm transition-all shadow-lg shadow-[#0b6cf4]/20 hover:shadow-[#0b6cf4]/30 hover:-translate-y-px active:translate-y-0"
						>
							Comece gratuitamente
							<svg
								width="16"
								height="16"
								viewBox="0 0 16 16"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
								aria-hidden="true"
							>
								<path
									d="M3 8h10M9 4l4 4-4 4"
									stroke="currentColor"
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</Link>
						<Link
							href="/login"
							className="inline-flex items-center gap-2 rounded-md border border-[#2e4060] bg-[#182131] hover:bg-[#1e2d42] text-[#c5d3e8] font-medium px-6 py-3 text-sm transition-all hover:-translate-y-px active:translate-y-0"
						>
							Fazer login
						</Link>
					</div>

					{/* Social proof */}
					<p className="mt-8 text-xs text-[#4a607d]">
						Sem cartão de crédito &bull; Conta gratuita para sempre &bull; Setup
						em 2 minutos
					</p>
				</div>
			</div>

			{/* App preview */}
			<div className="absolute right-0 top-0 bottom-0 hidden xl:flex items-center pr-6">
				<AppPreview />
			</div>
		</section>
	);
}

function AppPreview() {
	const tasks = [
		{
			label: "Design do wireframe",
			status: "done",
			priority: "Alta",
			color: "#22c55e",
		},
		{
			label: "Integração de API",
			status: "progress",
			priority: "Alta",
			color: "#f59e0b",
		},
		{
			label: "Revisão de código",
			status: "review",
			priority: "Média",
			color: "#a855f7",
		},
		{
			label: "Testes unitários",
			status: "todo",
			priority: "Normal",
			color: "#0b6cf4",
		},
		{
			label: "Deploy em staging",
			status: "todo",
			priority: "Alta",
			color: "#0b6cf4",
		},
	];

	return (
		<div className="w-[380px] rounded-xl border border-[#2e4060] bg-[#111923] shadow-2xl overflow-hidden">
			{/* Window bar */}
			<div className="flex items-center gap-2 px-4 py-3 bg-[#0d1520] border-b border-[#1e3050]">
				<span className="w-3 h-3 rounded-full bg-[#f03e3e]/60" />
				<span className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
				<span className="w-3 h-3 rounded-full bg-[#22c55e]/60" />
				<span className="ml-auto text-[11px] text-[#4a607d] font-medium">
					TaskFlow — Tarefas
				</span>
			</div>

			{/* Header */}
			<div className="px-5 pt-5 pb-4 flex items-center justify-between border-b border-[#1e3050]">
				<div>
					<p className="text-xs text-[#4a607d] font-medium uppercase tracking-wider">
						Sprint atual
					</p>
					<h2 className="text-sm font-semibold text-white mt-0.5">
						v2.4 — Lançamento
					</h2>
				</div>
				<div className="flex items-center gap-1.5 rounded-full bg-[#0b6cf4]/10 border border-[#0b6cf4]/20 px-3 py-1">
					<span className="text-xs font-semibold text-[#3d8ef8]">3/5</span>
					<span className="text-[11px] text-[#4a607d]">concluídas</span>
				</div>
			</div>

			{/* Tasks */}
			<div className="p-3 space-y-2">
				{tasks.map((task, i) => (
					<div
						key={i}
						className="flex items-center gap-3 rounded-lg px-3 py-2.5 bg-[#182131] border border-[#1e3050] hover:border-[#2e4060] transition-colors"
					>
						<span
							className="w-1.5 h-1.5 rounded-full shrink-0"
							style={{ backgroundColor: task.color }}
						/>
						<span className="flex-1 text-xs text-[#c5d3e8] truncate">
							{task.label}
						</span>
						<span
							className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
							style={{
								color: task.color,
								borderColor: `${task.color}30`,
								backgroundColor: `${task.color}10`,
							}}
						>
							{task.priority}
						</span>
					</div>
				))}
			</div>

			{/* Progress bar */}
			<div className="px-5 pb-5 pt-2">
				<div className="flex justify-between text-[11px] text-[#4a607d] mb-1.5">
					<span>Progresso geral</span>
					<span>60%</span>
				</div>
				<div className="h-1.5 rounded-full bg-[#1e3050]">
					<div
						className="h-full rounded-full bg-gradient-to-r from-[#0b6cf4] to-[#22d3ee] transition-all"
						style={{ width: "60%" }}
					/>
				</div>
			</div>
		</div>
	);
}
