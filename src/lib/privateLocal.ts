// Private source files on this laptop only (src/private/ is git-ignored, so
// the public build on GitHub has none). Each file exports `privateItems`:
// a map of key → JSON, uploaded to Supabase from Settings while signed in.
const modules = import.meta.glob<{ privateItems?: Record<string, unknown> }>('../private/*.ts', { eager: true });

export const localPrivateItems: Record<string, unknown> = Object.assign({}, ...Object.values(modules).map((m) => m.privateItems ?? {}));
