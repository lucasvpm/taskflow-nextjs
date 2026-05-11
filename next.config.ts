import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	webpack(config) {
		config.module.rules = config.module.rules.map((rule: any) => {
			if (rule.test instanceof RegExp && rule.test.test(".svg")) {
				return {
					...rule,
					exclude: /\.svg$/i,
				};
			}
			return rule;
		});

		config.module.rules.push({
			test: /\.svg$/i,
			use: [
				{
					loader: "@svgr/webpack",
					options: {
						icon: true,
						dimensions: false,
					},
				},
			],
		});

		return config;
	},
};

export default nextConfig;
