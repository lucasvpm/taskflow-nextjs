"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icon } from "@/components/icon";

/* ─── Types ─── */
type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface TaskFormData {
	title: string;
	description: string;
	status: TaskStatus;
	priority: TaskPriority;
	dueDate: string;
}

interface TaskModalProps {
	open: boolean;
	onClose: () => void;
	/** Passar uma tarefa existente ativa o modo de edição */
	task?: {
		id: string;
		title: string;
		description?: string | null;
		status: TaskStatus;
		priority: TaskPriority;
		dueDate?: string | null;
	} | null;
	/** TODO: conectar ao servidor — salvar nova tarefa */
	onSave?: (data: TaskFormData) => Promise<void>;
	/** TODO: conectar ao servidor — atualizar tarefa existente */
	onUpdate?: (id: string, data: TaskFormData) => Promise<void>;
}

/* ─── Config de opções ─── */
const STATUS_OPTIONS: { value: TaskStatus; label: string; color: string }[] = [
	{
		value: "TODO",
		label: "A fazer",
		color: "bg-primary/15 text-primary border-primary/30",
	},
	{
		value: "IN_PROGRESS",
		label: "Em andamento",
		color: "bg-warning/15 text-warning border-warning/30",
	},
	{
		value: "REVIEW",
		label: "Em revisão",
		color: "bg-info/15 text-info border-info/30",
	},
	{
		value: "DONE",
		label: "Concluído",
		color: "bg-success/15 text-success border-success/30",
	},
];

const PRIORITY_OPTIONS: { value: TaskPriority; label: string; dot: string }[] =
	[
		{ value: "LOW", label: "Baixa", dot: "bg-muted-foreground" },
		{ value: "MEDIUM", label: "Média", dot: "bg-warning" },
		{ value: "HIGH", label: "Alta", dot: "bg-destructive" },
		{ value: "URGENT", label: "Urgente", dot: "bg-destructive animate-pulse" },
	];

const EMPTY_FORM: TaskFormData = {
	title: "",
	description: "",
	status: "TODO",
	priority: "MEDIUM",
	dueDate: "",
};

/* ─── Component ─── */
export function TaskModal({
	open,
	onClose,
	task,
	onSave,
	onUpdate,
}: TaskModalProps) {
	const isEditing = Boolean(task);
	const [form, setForm] = useState<TaskFormData>(EMPTY_FORM);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState<
		Partial<Record<keyof TaskFormData, string>>
	>({});

	/* Popula o form ao abrir no modo edição */
	useEffect(() => {
		if (open) {
			if (task) {
				setForm({
					title: task.title,
					description: task.description ?? "",
					status: task.status,
					priority: task.priority,
					dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
				});
			} else {
				setForm(EMPTY_FORM);
			}
			setErrors({});
		}
	}, [open, task]);

	/* Fechar com Escape */
	useEffect(() => {
		if (!open) return;
		const handler = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [open, onClose]);

	/* ─── Validação simples ─── */
	function validate() {
		const newErrors: typeof errors = {};
		if (!form.title.trim()) newErrors.title = "O título é obrigatório.";
		if (form.title.trim().length > 120)
			newErrors.title = "Título muito longo (máx. 120 caracteres).";
		return newErrors;
	}

	/* ─── Submit ─── */
	async function handleSubmit() {
		const validationErrors = validate();
		if (Object.keys(validationErrors).length) {
			setErrors(validationErrors);
			return;
		}

		setLoading(true);
		try {
			if (isEditing && task && onUpdate) {
				// TODO: chamar API de atualização
				await onUpdate(task.id, form);
			} else if (onSave) {
				// TODO: chamar API de criação
				await onSave(form);
			}
			onClose();
		} catch (err) {
			console.error("Erro ao salvar tarefa:", err);
		} finally {
			setLoading(false);
		}
	}

	if (!open) return null;

	return (
		/* Overlay */
		<div
			className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
			aria-modal="true"
			role="dialog"
			aria-labelledby="modal-title"
		>
			{/* Backdrop */}
			<div
				className="absolute inset-0 bg-black/50 backdrop-blur-sm"
				onClick={onClose}
				aria-hidden="true"
			/>

			{/* Painel */}
			<div
				className={cn(
					"relative z-10 w-full sm:max-w-lg bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl",
					"flex flex-col max-h-[90dvh] overflow-hidden",
					"animate-in fade-in slide-in-from-bottom-4 duration-200",
				)}
			>
				{/* Header */}
				<div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border shrink-0">
					<div>
						<h2
							id="modal-title"
							className="text-base font-semibold text-foreground"
						>
							{isEditing ? "Editar tarefa" : "Nova tarefa"}
						</h2>
						<p className="text-xs text-muted-foreground mt-0.5">
							{isEditing
								? "Atualize os dados da tarefa abaixo."
								: "Preencha os dados para criar uma nova tarefa."}
						</p>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
						aria-label="Fechar modal"
					>
						<Icon name="x" className="h-4 w-4" />
					</button>
				</div>

				{/* Body — scrollável */}
				<div className="overflow-y-auto px-6 py-5 flex flex-col gap-5">
					{/* Título */}
					<Field label="Título" required error={errors.title}>
						<Input
							id="field-title"
							placeholder="Ex.: Revisar documentação da API"
							value={form.title}
							onChange={(e) =>
								setForm((f) => ({ ...f, title: e.target.value }))
							}
							aria-invalid={Boolean(errors.title)}
							maxLength={120}
							autoFocus
						/>
						<CharCount current={form.title.length} max={120} />
					</Field>

					{/* Status + Prioridade — grid 2 colunas */}
					<div className="grid grid-cols-2 gap-4">
						{/* Status */}
						<Field label="Status">
							<select
								className="flex flex-col gap-1.5 flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors resize-none placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50"
								value={form.status}
								onChange={(e) =>
									setForm((f) => ({ ...f, status: e.target.value }))
								}
							>
								{STATUS_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</Field>

						{/* Prioridade */}
						<Field label="Prioridade">
							<select
								className="flex flex-col gap-1.5 flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors resize-none placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50"
								value={form.priority}
								onChange={(e) =>
									setForm((f) => ({ ...f, priority: e.target.value }))
								}
							>
								{PRIORITY_OPTIONS.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
						</Field>
					</div>

					{/* Prazo */}
					<Field label="Prazo">
						<div className="relative">
							<Icon
								name="calendar"
								className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
							/>
							<Input
								id="field-dueDate"
								type="date"
								value={form.dueDate}
								onChange={(e) =>
									setForm((f) => ({ ...f, dueDate: e.target.value }))
								}
								className="pl-9"
								min={new Date().toISOString().slice(0, 10)}
							/>
						</div>
					</Field>

					{/* Descrição */}
					<Field label="Descrição">
						<textarea
							id="field-description"
							placeholder="Descreva o que precisa ser feito..."
							value={form.description}
							onChange={(e) =>
								setForm((f) => ({ ...f, description: e.target.value }))
							}
							rows={3}
							className={cn(
								"flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors resize-none",
								"placeholder:text-muted-foreground",
								"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring",
								"disabled:cursor-not-allowed disabled:opacity-50",
							)}
						/>
					</Field>
				</div>

				{/* Footer */}
				<div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border shrink-0 bg-muted/30">
					<Button variant="outline" onClick={onClose} disabled={loading}>
						Cancelar
					</Button>
					<Button onClick={handleSubmit} disabled={loading}>
						{loading ? (
							<>
								<Icon name="loader" className="h-4 w-4 animate-spin" />
								Salvando…
							</>
						) : isEditing ? (
							<>
								<Icon name="check" className="h-4 w-4" />
								Salvar alterações
							</>
						) : (
							<>
								<Icon name="plus" className="h-4 w-4" />
								Criar tarefa
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}

/* ─── Helpers de UI ─── */
function Field({
	label,
	required,
	error,
	children,
}: {
	label: string;
	required?: boolean;
	error?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="flex flex-col gap-1.5">
			<label className="text-xs font-medium text-foreground">
				{label}
				{required && <span className="ml-0.5 text-destructive">*</span>}
			</label>
			{children}
			{error && <p className="text-xs text-destructive">{error}</p>}
		</div>
	);
}

function CharCount({ current, max }: { current: number; max: number }) {
	const nearLimit = current >= max * 0.85;
	return (
		<p
			className={cn(
				"text-right text-[10px] tabular-nums",
				nearLimit ? "text-warning" : "text-muted-foreground",
			)}
		>
			{current}/{max}
		</p>
	);
}
