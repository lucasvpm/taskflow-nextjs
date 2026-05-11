import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/session";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	const session = await getSession();
	if (!session)
		return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

	const body = await req.json();

	const task = await prisma.task.create({
		data: {
			title: body.title,
			description: body.description || null,
			status: body.status,
			priority: body.priority,
			dueDate: body.dueDate ? new Date(body.dueDate) : null,
			assigneeId: session.sub,
		},
		include: {
			assignee: { select: { name: true, email: true } },
		},
	});

	return NextResponse.json(task, { status: 201 });
}
