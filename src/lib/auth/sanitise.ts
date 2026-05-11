export function sanitizeName(value: unknown) {
	const input = String(value ?? "")
		.trim()
		.replace(/\s+/g, " ")
		.replace(/[\u0000-\u001F\u007F]/g, "");

	return input;
}

export function normalizeEmail(value: unknown) {
	return String(value ?? "")
		.trim()
		.toLowerCase();
}
