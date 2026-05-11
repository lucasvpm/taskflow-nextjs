"use client";

import { useState } from "react";
import { Tasks } from "@/components/tasks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { TaskModal, type TaskFormData } from "@/components/tasks/task-modal";
import { useTasks } from "@/contexts/tasks-context";

type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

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

export function TasksClient() {
	const { tasks, setTasks } = useTasks();

	const [modalOpen, setModalOpen] = useState(false);
	const [editingTask, setEditingTask] = useState<Task | null>(null);

	function openCreate() {
		setEditingTask(null);
		setModalOpen(true);
	}

	function openEdit(task: Task) {
		setEditingTask(task);
		setModalOpen(true);
	}

	async function handleSave(data: TaskFormData) {
		const res = await fetch("/api/tasks", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});

		if (!res.ok) {
			console.error("Erro ao criar tarefa");
			return;
		}

		const created: Task = await res.json();

		const parsedTasks: Task[] = JSON.parse(tasks);

		setTasks(JSON.stringify([created, ...parsedTasks]));

		setModalOpen(false);
		setEditingTask(null);
	}

	async function handleUpdate(id: string, data: TaskFormData) {
		const res = await fetch(`/api/tasks/${id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});

		if (!res.ok) {
			console.error("Erro ao atualizar tarefa");
			return;
		}

		const updated: Task = await res.json();

		// Substitui a tarefa editada na lista local, mantendo a ordem
		const parsedTasks: Task[] = JSON.parse(tasks);
		const nextTasks = parsedTasks.map((t) => (t.id === id ? updated : t));
		setTasks(JSON.stringify(nextTasks));

		setModalOpen(false);
		setEditingTask(null);
	}

	return (
		<>
			<div className="p-6 w-full space-y-8">
				<div className="flex items-start justify-between gap-4">
					<div>
						<h1 className="text-h2 text-foreground">Tarefas</h1>
						<p className="mt-0.5 text-sm text-muted-foreground">
							Visualize e gerencie todas as tarefas dos projetos
						</p>
					</div>

					<Button onClick={openCreate}>
						<Icon name="plus" className="h-4 w-4" />
						Nova Tarefa
					</Button>
				</div>

				<Tasks tasks={tasks} onEdit={openEdit} />
			</div>

			<TaskModal
				open={modalOpen}
				onClose={() => setModalOpen(false)}
				task={editingTask}
				onSave={handleSave}
				onUpdate={handleUpdate}
			/>
		</>
	);
}
