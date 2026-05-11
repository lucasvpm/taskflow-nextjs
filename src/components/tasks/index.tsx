import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";

type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH";

interface Task {
	id: string;
	title: string;
	description?: string | null;
	status: TaskStatus;
	priority: TaskPriority;
	dueDate?: string | null;
	createdAt: string;
	assignee: { name: string; email: string };
}

interface TasksProps {
	tableList?: boolean;
	tasks: string;
	onEdit?: (task: Task) => void;
}

/* ─── helpers de label/variante ─── */
const statusConfig: Record<
	TaskStatus,
	{ label: string; variant: "default" | "warning" | "success" }
> = {
	TODO: { label: "A fazer", variant: "default" },
	IN_PROGRESS: { label: "Em andamento", variant: "warning" },
	DONE: { label: "Concluído", variant: "success" },
};

const priorityConfig: Record<
	TaskPriority,
	{ label: string; className: string }
> = {
	LOW: { label: "Baixa", className: "text-muted-foreground" },
	MEDIUM: { label: "Média", className: "text-warning" },
	HIGH: { label: "Alta", className: "text-destructive font-semibold" },
};

function formatDate(iso?: string | null) {
	if (!iso) return "—";
	return new Date(iso).toLocaleDateString("pt-BR", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export function Tasks({ tasks, onEdit }: TasksProps) {
	const taskList: Task[] = JSON.parse(tasks);

	if (taskList.length === 0) {
		return (
			<div className="mt-8 flex flex-col items-center justify-center gap-2 py-16 text-center text-muted-foreground">
				<span className="text-4xl">📋</span>
				<p className="text-sm font-medium">Nenhuma tarefa encontrada.</p>
				<p className="text-xs">Crie sua primeira tarefa para começar.</p>
			</div>
		);
	}

	return (
		<div className="mt-6 rounded-xl border border-border bg-card shadow-sm overflow-hidden">
			<Table>
				<TableHeader>
					<TableRow className="bg-muted/40">
						<TableHead>Título</TableHead>
						<TableHead className="hidden md:table-cell">Status</TableHead>
						<TableHead className="hidden md:table-cell">Prioridade</TableHead>
						<TableHead className="hidden lg:table-cell">Responsável</TableHead>
						<TableHead className="hidden lg:table-cell">Prazo</TableHead>
						<TableHead className="hidden xl:table-cell">Criado em</TableHead>
					<TableHead className="w-[60px]" />
					</TableRow>
				</TableHeader>
				<TableBody>
					{taskList.map((task) => {
						const status = statusConfig[task.status] ?? {
							label: task.status,
							variant: "default" as const,
						};
						const priority = priorityConfig[task.priority] ?? {
							label: task.priority,
							className: "",
						};

						return (
							<TableRow key={task.id}>
								<TableCell>
									<div className="flex flex-col gap-0.5">
										<span className="font-medium text-foreground">
											{task.title}
										</span>
										{task.description && (
											<span className="hidden text-xs text-muted-foreground sm:block line-clamp-1">
												{task.description}
											</span>
										)}
										{/* mobile badges */}
										<div className="flex gap-1.5 mt-1 md:hidden">
											<Badge variant={status.variant}>{status.label}</Badge>
											<span className={cn("text-xs", priority.className)}>
												{priority.label}
											</span>
										</div>
									</div>
								</TableCell>

								<TableCell className="hidden md:table-cell">
									<Badge variant={status.variant}>{status.label}</Badge>
								</TableCell>

								<TableCell className="hidden md:table-cell">
									<span className={cn("text-sm", priority.className)}>
										{priority.label}
									</span>
								</TableCell>

								<TableCell className="hidden lg:table-cell">
									<div className="flex items-center gap-2">
										<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary uppercase">
											{task?.assignee?.name.charAt(0) || "?"}
										</div>
										<span className="text-sm">
											{task?.assignee?.name || "Desconhecido"}
										</span>
									</div>
								</TableCell>

								<TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
									{formatDate(task.dueDate)}
								</TableCell>

								<TableCell className="hidden xl:table-cell text-sm text-muted-foreground">
									{formatDate(task.createdAt)}
								</TableCell>

								<TableCell>
									{onEdit && (
										<Button
											variant="ghost"
											size="sm"
											className="h-7 w-7 p-0"
											onClick={() => onEdit(task)}
											aria-label="Editar tarefa"
										>
											<Icon name="pencil" className="h-3.5 w-3.5" />
										</Button>
									)}
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
}
