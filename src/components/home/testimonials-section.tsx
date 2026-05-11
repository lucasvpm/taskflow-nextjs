const testimonials = [
	{
		quote:
			"O TaskFlow mudou completamente a forma como nosso time de produto trabalha. Antes, perdíamos horas em reuniões de status. Agora, todo mundo vê o que precisa no dashboard.",
		name: "Mariana Costa",
		role: "Product Manager · Fintech startup",
		initials: "MC",
		color: "#0b6cf4",
	},
	{
		quote:
			"Testamos três ferramentas antes do TaskFlow. Essa foi a única que o time adotou sem resistência. A interface é limpa e não tem curva de aprendizado.",
		name: "Rafael Mendes",
		role: "Tech Lead · Agência digital",
		initials: "RM",
		color: "#22c55e",
	},
	{
		quote:
			"O Kanban visual e as métricas de sprint foram decisivos. Conseguimos reduzir o tempo de entrega em quase 30% no primeiro mês.",
		name: "Juliana Ferreira",
		role: "Scrum Master · Consultoria de TI",
		initials: "JF",
		color: "#a855f7",
	},
];

export function TestimonialsSection() {
	return (
		<section className="bg-[#f6f8fb] py-24 px-6 lg:px-12">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-16 max-w-2xl">
					<p className="text-xs font-semibold uppercase tracking-widest text-[#0b6cf4] mb-3">
						Depoimentos
					</p>
					<h2 className="text-3xl lg:text-4xl font-bold text-[#1a2233] tracking-tight">
						Times que já fazem mais com menos
					</h2>
				</div>

				{/* Cards */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					{testimonials.map((t) => (
						<div
							key={t.name}
							className="flex flex-col justify-between rounded-xl bg-white border border-[#d3dce8] p-6 hover:shadow-md transition-shadow duration-200"
						>
							{/* Quote mark */}
							<div>
								<svg
									width="28"
									height="20"
									viewBox="0 0 28 20"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
									aria-hidden="true"
									className="mb-4 opacity-20"
									style={{ color: t.color }}
								>
									<path
										d="M0 20V12.182C0 5.636 3.818 1.636 11.455 0l1.09 1.818C9 2.909 7.09 5.273 6.545 8.727H11.455V20H0zm16.545 0V12.182C16.545 5.636 20.364 1.636 28 0l1.09 1.818C25.545 2.909 23.636 5.273 23.09 8.727H28V20H16.545z"
										fill="currentColor"
									/>
								</svg>
								<p className="text-sm text-[#4a5568] leading-relaxed mb-6">
									{t.quote}
								</p>
							</div>

							{/* Author */}
							<div className="flex items-center gap-3 pt-4 border-t border-[#eaf0f7]">
								<div
									className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white shrink-0"
									style={{ backgroundColor: t.color }}
								>
									{t.initials}
								</div>
								<div>
									<p className="text-sm font-semibold text-[#1a2233]">
										{t.name}
									</p>
									<p className="text-xs text-[#6b7a99]">{t.role}</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
