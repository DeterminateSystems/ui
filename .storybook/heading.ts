/**
 * "Atoms/Button", or the tab's "Atoms / Button", as "Atom/Button": the sidebar's group is plural,
 * the level singular.
 */
export const heading = (title: string): string => title.replace(/^(\w+?)s?\s*\/\s*/, "$1/");
