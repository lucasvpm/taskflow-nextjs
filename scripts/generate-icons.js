// scripts/generate-icons.js
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// equivalente ao __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const iconsDir = path.join(__dirname, "../components/icons");
const files = fs.readdirSync(iconsDir);

const exports = files
	.filter((file) => file.endsWith(".svg"))
	.map((file) => {
		const name = file
			.replace(".svg", "")
			.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

		return `export { default as ${name} } from "./${file}";`;
	})
	.join("\n");

fs.writeFileSync(path.join(iconsDir, "index.ts"), exports);

console.log("✅ Icons index gerado!");
