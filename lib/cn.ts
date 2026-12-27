/** Joins class names. No merging: it can't tell our text sizes from our text colors. */
export const cn = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");
