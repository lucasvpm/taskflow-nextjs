import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = localFont({
	src: [
		{ path: "../../public/fonts/Inter-Light.woff2",    weight: "300", style: "normal" },
		{ path: "../../public/fonts/Inter-Regular.woff2",  weight: "400", style: "normal" },
		{ path: "../../public/fonts/Inter-Medium.woff2",   weight: "500", style: "normal" },
		{ path: "../../public/fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
		{ path: "../../public/fonts/Inter-Bold.woff2",     weight: "700", style: "normal" },
	],
	variable: "--font-inter",
	display: "swap",
});

export const metadata: Metadata = {
	title: "TaskFlow",
	description: "Gerenciador de Tarefas para Equipes Ágeis",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="pt-br" className={cn("h-full antialiased", inter.variable)} suppressHydrationWarning>
			<body className="min-h-full bg-background text-foreground">
				{children}
			</body>
		</html>
	);
}
