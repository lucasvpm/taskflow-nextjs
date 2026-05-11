import Link from "next/link";

export function HomeFooter() {
	return (
		<footer className="bg-[#0d1520] border-t border-[#1e3050] py-10 px-6 lg:px-12">
			<div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
				{/* Logo */}
				<div className="flex items-center gap-2">
					<div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0b6cf4]">
						<svg
							width="12"
							height="12"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							strokeWidth="2.5"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
						>
							<polyline points="9 11 12 14 22 4" />
							<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
						</svg>
					</div>
					<span className="text-sm font-bold tracking-tight text-white">
						TaskFlow
					</span>
				</div>

				<p className="text-xs text-[#4a607d]">
					© {new Date().getFullYear()} TaskFlow. Gerenciador de Tarefas para
					Equipes Ágeis.
				</p>

				<div className="flex items-center gap-5">
					<Link href="/login" className="text-xs text-[#4a607d] hover:text-[#7a91b0] transition-colors">
						Login
					</Link>
					<Link href="/registro" className="text-xs text-[#4a607d] hover:text-[#7a91b0] transition-colors">
						Registro
					</Link>
				</div>
			</div>
		</footer>
	);
}
