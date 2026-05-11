import Link from "next/link";

export function HomeNavbar() {
	return (
		<header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center border-b border-[#1e3050] bg-[#0d1520]/95 backdrop-blur-sm px-6 lg:px-12">
			<div className="mx-auto flex w-full max-w-6xl items-center justify-between">
				{/* Logo */}
				<div className="flex items-center gap-2">
					<div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0b6cf4]">
						<svg
							width="14"
							height="14"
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
					<span className="text-base font-bold tracking-tight text-white">
						TaskFlow
					</span>
				</div>

				{/* Nav links (desktop) */}
				<nav className="hidden md:flex items-center gap-6">
					<a href="#features" className="text-sm text-[#7a91b0] hover:text-white transition-colors">
						Funcionalidades
					</a>
					<a href="#how-it-works" className="text-sm text-[#7a91b0] hover:text-white transition-colors">
						Como funciona
					</a>
					<a href="#testimonials" className="text-sm text-[#7a91b0] hover:text-white transition-colors">
						Depoimentos
					</a>
				</nav>

				{/* Auth buttons */}
				<div className="flex items-center gap-3">
					<Link
						href="/login"
						className="text-sm font-medium text-[#7a91b0] hover:text-white transition-colors hidden sm:block"
					>
						Entrar
					</Link>
					<Link
						href="/registro"
						className="inline-flex items-center rounded-md bg-[#0b6cf4] hover:bg-[#0b6cf4]/90 text-white font-medium px-4 py-1.5 text-sm transition-all"
					>
						Começar grátis
					</Link>
				</div>
			</div>
		</header>
	);
}
