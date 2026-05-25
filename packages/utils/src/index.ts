export function formatDate(date: Date): string {
	return date.toLocaleDateString()
}

export function slugify(text: string): string {
	return text.toLowerCase().replace(/\s+/g, '-') // Replace spaces with -
}
