const steps = [
	{
		number: "01",
		title: "Crie sua conta",
		description:
			"Cadastre-se em segundos. Nenhum cartão de crédito necessário. Comece com a versão gratuita e escale conforme crescer.",
	},
	{
		number: "02",
		title: "Configure seu projeto",
		description:
			"Crie um projeto, defina colunas do Kanban e convide os membros do time. Tudo pronto para receber tarefas.",
	},
	{
		number: "03",
		title: "Adicione e distribua tarefas",
		description:
			"Crie tarefas, defina prioridades, responsáveis e prazos. Categorize por sprint e visualize no quadro.",
	},
	{
		number: "04",
		title: "Acompanhe e entregue",
		description:
			"Monitore o progresso com dashboards em tempo real. Identifique bloqueios e celebre as entregas com o time.",
	},
];

export function HowItWorksSection() {
	return (
		<section className="bg-white py-24 px-6 lg:px-12">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-16 max-w-2xl">
					<p className="text-xs font-semibold uppercase tracking-widest text-[#0b6cf4] mb-3">
						Como funciona
					</p>
					<h2 className="text-3xl lg:text-4xl font-bold text-[#1a2233] tracking-tight mb-4">
						Do zero ao primeiro sprint em minutos
					</h2>
					<p className="text-[#6b7a99] text-base leading-relaxed">
						Quatro passos simples para ter seu time organizado e entregando com
						mais clareza e velocidade.
					</p>
				</div>

				{/* Steps */}
				<div className="relative">
					{/* Connector line (desktop) */}
					<div className="absolute top-8 left-[3.5rem] right-[3.5rem] h-px bg-gradient-to-r from-[#d3dce8] via-[#0b6cf4]/30 to-[#d3dce8] hidden lg:block" />

					<div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
						{steps.map((step, index) => (
							<div key={step.number} className="relative flex flex-col items-start lg:items-center">
								{/* Number bubble */}
								<div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d3dce8] bg-white shadow-sm mb-6">
									<span className="text-lg font-bold text-[#0b6cf4]">
										{step.number}
									</span>
									{/* Active dot */}
									{index === 0 && (
										<span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#0b6cf4] border-2 border-white" />
									)}
								</div>

								{/* Content */}
								<div className="lg:text-center">
									<h3 className="text-base font-semibold text-[#1a2233] mb-2">
										{step.title}
									</h3>
									<p className="text-sm text-[#6b7a99] leading-relaxed">
										{step.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
