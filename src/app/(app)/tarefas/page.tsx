import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { TasksClient } from "./tasks-client";
import { TasksProvider } from "@/contexts/tasks-context";

export default async function TasksPage() {
	const session = await getSession();
	if (!session) redirect("/login");

	const tasks = await prisma.task.findMany({
		orderBy: { createdAt: "desc" },
		where: { assigneeId: session.sub },
		include: {
			assignee: {
				select: { name: true, email: true },
			},
		},
	});

	const serialized = JSON.stringify(tasks);

	return (
		<TasksProvider initialTasks={serialized}>
			<TasksClient />
		</TasksProvider>
	);
}
