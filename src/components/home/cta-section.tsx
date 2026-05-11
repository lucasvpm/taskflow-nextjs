import Link from "next/link";

export function CTASection() {
	return (
		<section className="relative overflow-hidden bg-[#0d1520] py-24 px-6 lg:px-12">
			{/* Background decoration */}
			<div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
				backgroundImage: `radial-gradient(#3d8ef8 1px, transparent 1px)`,
				backgroundSize: "32px 32px",
			}} />
			<div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#0b6cf4] opacity-[0.06] blur-[100px] pointer-events-none" />

			<div className="relative z-10 mx-auto max-w-3xl text-center">
				<h2 className="text-3xl lg:text-5xl font-bold text-white tracking-tight mb-6">
					Pronto para organizar{" "}
					<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3d8ef8] to-[#22d3ee]">
						seu time?
					</span>
				</h2>
				<p className="text-[#7a91b0] text-lg mb-10 leading-relaxed">
					Crie sua conta gratuita agora e veja a diferença que uma ferramenta
					certa faz na produtividade do seu time.
				</p>

				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Link
						href="/registro"
						className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0b6cf4] hover:bg-[#0b6cf4]/90 text-white font-semibold px-8 py-3.5 text-sm transition-all shadow-lg shadow-[#0b6cf4]/25 hover:shadow-[#0b6cf4]/40 hover:-translate-y-px active:translate-y-0"
					>
						Criar conta gratuita
					</Link>
					<Link
						href="/login"
						className="inline-flex items-center justify-center gap-2 rounded-md border border-[#2e4060] bg-transparent hover:bg-[#182131] text-[#c5d3e8] font-medium px-8 py-3.5 text-sm transition-all"
					>
						Já tenho uma conta
					</Link>
				</div>

				<p className="mt-8 text-xs text-[#4a607d]">
					Gratuito para equipes de até 5 pessoas &bull; Sem limite de tarefas
				</p>
			</div>
		</section>
	);
}
