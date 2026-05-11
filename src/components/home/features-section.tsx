const features = [
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<rect x="3" y="3" width="7" height="7" rx="1" />
				<rect x="14" y="3" width="7" height="7" rx="1" />
				<rect x="3" y="14" width="7" height="7" rx="1" />
				<rect x="14" y="14" width="7" height="7" rx="1" />
			</svg>
		),
		title: "Quadro Kanban",
		description:
			"Visualize o fluxo completo de trabalho. Arraste cards entre colunas e identifique gargalos antes que virem problema.",
		color: "#0b6cf4",
	},
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<path d="M3 3v18h18" />
				<path d="M18 17V9" />
				<path d="M13 17V5" />
				<path d="M8 17v-3" />
			</svg>
		),
		title: "Relatórios em Tempo Real",
		description:
			"Dashboards com métricas de produtividade, burndown de sprint e distribuição por status — sempre atualizados.",
		color: "#22c55e",
	},
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
				<circle cx="9" cy="7" r="4" />
				<path d="M23 21v-2a4 4 0 0 0-3-3.87" />
				<path d="M16 3.13a4 4 0 0 1 0 7.75" />
			</svg>
		),
		title: "Gestão de Equipe",
		description:
			"Atribua tarefas, defina responsáveis e acompanhe a carga de trabalho de cada membro do time em tempo real.",
		color: "#a855f7",
	},
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
				<line x1="16" y1="2" x2="16" y2="6" />
				<line x1="8" y1="2" x2="8" y2="6" />
				<line x1="3" y1="10" x2="21" y2="10" />
			</svg>
		),
		title: "Prazos e Sprints",
		description:
			"Organize entregas em sprints com datas definidas. Receba alertas automáticos quando prazos se aproximam.",
		color: "#f59e0b",
	},
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
			</svg>
		),
		title: "Comentários e Histórico",
		description:
			"Toda discussão acontece dentro da tarefa. Histórico de mudanças registrado automaticamente para rastreabilidade total.",
		color: "#06b6d4",
	},
	{
		icon: (
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<circle cx="12" cy="12" r="3" />
				<path d="M19.07 4.93l-1.41 1.41" />
				<path d="M4.93 4.93l1.41 1.41" />
				<path d="M12 2v2" />
				<path d="M12 20v2" />
				<path d="M4.93 19.07l1.41-1.41" />
				<path d="M19.07 19.07l-1.41-1.41" />
				<path d="M2 12h2" />
				<path d="M20 12h2" />
			</svg>
		),
		title: "Automações Inteligentes",
		description:
			"Configure regras que movem tarefas, notificam membros ou criam subtarefas automaticamente quando condições são atendidas.",
		color: "#f03e3e",
	},
];

export function FeaturesSection() {
	return (
		<section className="bg-[#f6f8fb] py-24 px-6 lg:px-12">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-16 max-w-2xl">
					<p className="text-xs font-semibold uppercase tracking-widest text-[#0b6cf4] mb-3">
						Funcionalidades
					</p>
					<h2 className="text-3xl lg:text-4xl font-bold text-[#1a2233] tracking-tight mb-4">
						Tudo que um time ágil precisa
					</h2>
					<p className="text-[#6b7a99] text-base leading-relaxed">
						Do backlog ao deploy, o TaskFlow cobre cada etapa do seu ciclo de
						desenvolvimento com ferramentas que se encaixam no seu processo.
					</p>
				</div>

				{/* Grid */}
				<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{features.map((feature) => (
						<div
							key={feature.title}
							className="group relative rounded-xl bg-white border border-[#d3dce8] p-6 hover:border-[#0b6cf4]/30 hover:shadow-lg hover:shadow-[#0b6cf4]/5 transition-all duration-200"
						>
							{/* Icon */}
							<div
								className="inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4 transition-transform group-hover:scale-110"
								style={{
									backgroundColor: `${feature.color}12`,
									color: feature.color,
								}}
							>
								{feature.icon}
							</div>

							{/* Content */}
							<h3 className="text-sm font-semibold text-[#1a2233] mb-2">
								{feature.title}
							</h3>
							<p className="text-sm text-[#6b7a99] leading-relaxed">
								{feature.description}
							</p>

							{/* Subtle accent line on hover */}
							<div
								className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
								style={{ backgroundColor: feature.color }}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
