import "dotenv/config";
import argon2 from "argon2";
import {
	PrismaClient,
	TaskPriority,
	TaskStatus,
	UserRole,
} from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
	adapter: new PrismaPg({
		connectionString: process.env.DATABASE_URL!,
	}),
});

async function main() {
	console.log("🌱 Iniciando seed...");

	// Limpeza na ordem correta por causa das relações
	await prisma.attachment.deleteMany();
	await prisma.comment.deleteMany();
	await prisma.task.deleteMany();
	await prisma.project.deleteMany();
	await prisma.user.deleteMany();

	const passwordHash = await argon2.hash("12345678", {
		type: argon2.argon2id,
	});

	// Usuários
	const admin = await prisma.user.create({
		data: {
			name: "Admin",
			email: "admin@email.com",
			passwordHash,
			role: UserRole.ADMIN,
			isActive: true,
		},
	});

	const ana = await prisma.user.create({
		data: {
			name: "Ana Costa",
			email: "ana@email.com",
			passwordHash,
			role: UserRole.MEMBER,
			isActive: true,
		},
	});

	const bruno = await prisma.user.create({
		data: {
			name: "Bruno Lima",
			email: "bruno@email.com",
			passwordHash,
			role: UserRole.MANAGER,
			isActive: true,
		},
	});

	// Projetos
	const appMobile = await prisma.project.create({
		data: {
			name: "App Mobile",
			color: "#3B82F6",
		},
	});

	const dashboardWeb = await prisma.project.create({
		data: {
			name: "Dashboard Web",
			color: "#8B5CF6",
		},
	});

	// Tarefas
	const task1 = await prisma.task.create({
		data: {
			title: "Redesenhar a página de login com novo branding",
			description:
				"Atualizar tipografia, cores e hierarquia visual da tela de login.",
			status: TaskStatus.TODO,
			priority: TaskPriority.HIGH,
			dueDate: new Date("2026-03-12T12:00:00.000Z"),
			projectId: appMobile.id,
			assigneeId: ana.id,
		},
	});

	const task2 = await prisma.task.create({
		data: {
			title: "Implementar filtro por prioridade na listagem",
			description: "Adicionar filtro visual e persistência na URL.",
			status: TaskStatus.IN_PROGRESS,
			priority: TaskPriority.MEDIUM,
			dueDate: new Date("2026-03-18T12:00:00.000Z"),
			projectId: dashboardWeb.id,
			assigneeId: bruno.id,
		},
	});

	const task3 = await prisma.task.create({
		data: {
			title: "Criar componente reutilizável de card de tarefa",
			description: "Padronizar estrutura visual para lista e kanban.",
			status: TaskStatus.REVIEW,
			priority: TaskPriority.LOW,
			dueDate: new Date("2026-03-20T12:00:00.000Z"),
			projectId: appMobile.id,
			assigneeId: ana.id,
		},
	});

	const task4 = await prisma.task.create({
		data: {
			title: "Validar fluxo de autenticação JWT",
			description: "Testar login, logout e leitura de sessão.",
			status: TaskStatus.DONE,
			priority: TaskPriority.URGENT,
			dueDate: new Date("2026-03-10T12:00:00.000Z"),
			projectId: dashboardWeb.id,
			assigneeId: admin.id,
		},
	});

	// Comentários
	await prisma.comment.createMany({
		data: [
			{
				content: "Podemos testar uma versão com fundo mais claro.",
				taskId: task1.id,
				authorId: ana.id,
			},
			{
				content: "A headline precisa ficar mais forte.",
				taskId: task1.id,
				authorId: bruno.id,
			},
			{
				content: "Vou alinhar esse filtro com o backend.",
				taskId: task2.id,
				authorId: bruno.id,
			},
			{
				content: "Fluxo validado com sucesso.",
				taskId: task4.id,
				authorId: admin.id,
			},
		],
	});

	// Anexos
	await prisma.attachment.createMany({
		data: [
			{
				name: "branding-login-v2.fig",
				fileUrl: "/files/branding-login-v2.fig",
				taskId: task1.id,
				uploaderId: ana.id,
			},
			{
				name: "wireframe-login.png",
				fileUrl: "/files/wireframe-login.png",
				taskId: task1.id,
				uploaderId: ana.id,
			},
			{
				name: "task-card-spec.pdf",
				fileUrl: "/files/task-card-spec.pdf",
				taskId: task3.id,
				uploaderId: ana.id,
			},
			{
				name: "jwt-flow-checklist.pdf",
				fileUrl: "/files/jwt-flow-checklist.pdf",
				taskId: task4.id,
				uploaderId: admin.id,
			},
		],
	});

	console.log("✅ Seed finalizado com sucesso!");
	console.log("Usuários criados:");
	console.log("admin@email.com / 12345678");
	console.log("ana@email.com / 12345678");
	console.log("bruno@email.com / 12345678");
}

main()
	.catch((error) => {
		console.error("❌ Erro no seed:", error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
