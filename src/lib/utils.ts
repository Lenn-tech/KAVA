/**
 * Joins conditional class names together.
 * Keeps the project dependency-free — no clsx or tailwind-merge required.
 */
export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(" ");
}
