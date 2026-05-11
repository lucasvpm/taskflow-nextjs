// components/Icon.tsx
import * as icons from "@/components/icons";

type IconName = keyof typeof icons;

type IconProps = {
	name: IconName;
	className?: string;
};

export function Icon({ name, className }: IconProps) {
	const SvgIcon = icons[name];

	if (!SvgIcon) {
		console.warn(`Icon "${name}" não encontrado`);
		return null;
	}

	return <SvgIcon className={className} />;
}
