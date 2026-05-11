"use client";

import { createContext, useContext, useState } from "react";

interface TasksContextData {
	tasks: string;
	setTasks: (tasks: string) => void;
}

const TasksContext = createContext<TasksContextData | null>(null);

export function TasksProvider({
	children,
	initialTasks,
}: {
	children: React.ReactNode;
	initialTasks: string;
}) {
	const [tasks, setTasks] = useState(initialTasks);

	return (
		<TasksContext.Provider value={{ tasks, setTasks }}>
			{children}
		</TasksContext.Provider>
	);
}

export function useTasks() {
	const context = useContext(TasksContext);
	if (!context) throw new Error("useTasks fora do provider");
	return context;
}
