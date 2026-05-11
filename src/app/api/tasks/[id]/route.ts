import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { NextResponse } from "next/server";

export async function PATCH(
	req: Request,
	{ params }: { params: Promise<{ id: string }> },
) {
	const session = await getSession();
	if (!session)
		return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

	const { id } = await params;
	const body = await req.json();

	const existing = await prisma.task.findUnique({ where: { id } });

	if (!existing || existing.assigneeId !== session.sub) {
		return NextResponse.json(
			{ error: "Tarefa não encontrada." },
			{ status: 404 },
		);
	}

	const task = await prisma.task.update({
		where: { id },
		data: {
			title: body.title,
			description: body.description || null,
			status: body.status,
			priority: body.priority,
			dueDate: body.dueDate ? new Date(body.dueDate) : null,
		},
		include: {
			assignee: { select: { name: true, email: true } },
		},
	});

	return NextResponse.json(task, { status: 200 });
}
