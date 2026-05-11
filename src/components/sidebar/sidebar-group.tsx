import { cn } from "@/lib/utils";
import { SidebarLink } from "./sidebar-link";

interface SidebarGroupItem {
	href: string;
	label: string;
	icon: string;
}

interface SidebarGroupProps {
	title: string;
	items: SidebarGroupItem[];
	className?: string;
}

export function SidebarGroup({ title, items, className }: SidebarGroupProps) {
	return (
		<div className={cn("flex w-full flex-col gap-0.5", className)}>
			<span className="mb-1 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-foreground/40">
				{title}
			</span>
			{items.map((item) => (
				<SidebarLink key={item.href} {...item} />
			))}
		</div>
	);
}
