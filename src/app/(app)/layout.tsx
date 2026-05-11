import { Sidebar } from "@/components/sidebar";
import { getSession } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { UserProvider } from "@/contexts/user-context";

export default async function AppLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const session = await getSession();

	if (!session) {
		redirect("/login");
	}

	return (
		<UserProvider
			initialUser={{
				id: session.sub,
				name: session.name,
				email: session.email,
				role: session.role,
			}}
		>
			<div className="grid grid-cols-[auto_1fr] h-screen overflow-hidden">
				<Sidebar />
				<main className="overflow-auto">{children}</main>
			</div>
		</UserProvider>
	);
}
