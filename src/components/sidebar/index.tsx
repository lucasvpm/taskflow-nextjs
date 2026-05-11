import { SidebarGroup } from "./sidebar-group";
import { Separator } from "@/components/ui/separator";
import { Icon } from "@/components/icon";

const mainNav = [
	{ href: "/dashboard", label: "Dashboard", icon: "layoutDashboard" },
	{ href: "/tarefas", label: "Tarefas", icon: "checkSquare" },
	{ href: "/kanban", label: "Projetos", icon: "folderKanban" },
	{ href: "/relatorios", label: "Relatórios", icon: "barChart3" },
];

const secondaryNav = [
	{ href: "/equipe", label: "Equipe", icon: "users" },
	{ href: "/configuracoes", label: "Configurações", icon: "settings" },
];

export function Sidebar() {
	return (
		<aside className="flex h-screen w-60 flex-col bg-sidebar border-r border-sidebar-border">
			{/* Logo */}
			<div className="flex h-14 items-center gap-2 px-4 border-b border-sidebar-border shrink-0">
				<div className="flex h-7 w-7 items-center justify-center rounded-md bg-sidebar-primary">
					<Icon
						name="checkSquare"
						className="h-4 w-4 text-sidebar-primary-foreground"
					/>
				</div>
				<span className="text-base font-bold tracking-tight text-sidebar-foreground">
					TaskFlow
				</span>
			</div>

			{/* Nav */}
			<nav className="flex flex-1 flex-col gap-4 overflow-y-auto px-3 py-4">
				<SidebarGroup title="Principal" items={mainNav} />

				<Separator className="bg-sidebar-border" />

				<SidebarGroup title="Configurações" items={secondaryNav} />
			</nav>

			<form action="/api/auth/logout" method="POST">
				<button
					type="submit"
					className=" w-full group flex items-center gap-2.5 rounded-md px-4.5 py-2 text-sm font-medium transition-colors text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground  cursor-pointer"
				>
					<Icon name="exit" className="h-4 w-4" />
					Fazer Logout
				</button>
			</form>

			{/* Footer */}
			<div className="shrink-0 border-t border-sidebar-border px-3 py-3">
				<div className="flex items-center gap-2.5 rounded-md px-2 py-2">
					<div className="flex h-7 w-7 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-foreground shrink-0">
						U
					</div>
					<div className="flex min-w-0 flex-col">
						<span className="truncate text-xs font-medium text-sidebar-foreground">
							Usuário
						</span>
						<span className="truncate text-[11px] text-sidebar-foreground/50">
							usuario@taskflow.com
						</span>
					</div>
				</div>
			</div>
		</aside>
	);
}
