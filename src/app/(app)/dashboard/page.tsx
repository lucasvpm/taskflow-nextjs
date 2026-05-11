import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import Link from "next/link";

const stats = [
	{
		label: "Total de Tarefas",
		value: "—",
		icon: "checkSquare" as const,
		color: "text-primary",
		bg: "bg-primary/10",
	},
	{
		label: "Concluídas",
		value: "—",
		icon: "check" as const,
		color: "text-success",
		bg: "bg-success/10",
	},
	{
		label: "Em Andamento",
		value: "—",
		icon: "clock" as const,
		color: "text-warning",
		bg: "bg-warning/10",
	},
	{
		label: "Alta Prioridade",
		value: "—",
		icon: "bell" as const,
		color: "text-destructive",
		bg: "bg-destructive/10",
	},
];

export default async function Dashboard() {
	return (
		<div className="p-6 w-full space-y-8">
			<div>
				<h1 className="text-h2 text-foreground">Dashboard</h1>
				<p className="mt-0.5 text-sm text-muted-foreground">
					Bem-vindo ao TaskFlow — visão geral dos seus projetos
				</p>
			</div>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{stats.map((stat) => (
					<Card key={stat.label}>
						<CardContent className="flex items-center gap-4 pt-6">
							<div
								className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
							>
								<Icon name={stat.icon} className={`h-5 w-5 ${stat.color}`} />
							</div>
							<div>
								<p className="text-2xl font-bold">{stat.value}</p>
								<p className="text-xs text-muted-foreground">{stat.label}</p>
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle>Acesso Rápido</CardTitle>
					<CardDescription>
						Navegue pelas principais áreas do sistema
					</CardDescription>
				</CardHeader>
				<CardContent className="flex flex-wrap gap-3">
					<Link href="/tarefas">
						<Button>
							Ver Tarefas
							<Icon name="chevronRight" className="h-4 w-4" />
						</Button>
					</Link>
					<Link href="/kanban">
						<Button variant="outline">
							Abrir Kanban
							<Icon name="chevronRight" className="h-4 w-4" />
						</Button>
					</Link>
				</CardContent>
			</Card>
		</div>
	);
}
