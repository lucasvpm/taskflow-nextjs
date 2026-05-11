const stats = [
	{
		value: "40%",
		label: "mais produtividade",
		detail: "Média reportada por times após 30 dias de uso",
	},
	{
		value: "3x",
		label: "mais visibilidade",
		detail: "Gestores enxergam o status real das entregas",
	},
	{
		value: "< 2min",
		label: "para começar",
		detail: "Crie sua conta e importe suas tarefas",
	},
	{
		value: "0",
		label: "aprendizado necessário",
		detail: "Interface intuitiva, sem curva de adoção",
	},
];

export function StatsSection() {
	return (
		<section className="bg-[#1e2d42] py-20 px-6 lg:px-12">
			<div className="mx-auto max-w-6xl">
				<div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
					{stats.map((stat) => (
						<div key={stat.label} className="text-center">
							<p className="text-4xl font-bold text-white lg:text-5xl">
								{stat.value}
							</p>
							<p className="mt-1 text-sm font-semibold text-[#3d8ef8]">
								{stat.label}
							</p>
							<p className="mt-2 text-xs text-[#7a91b0] leading-snug">
								{stat.detail}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
