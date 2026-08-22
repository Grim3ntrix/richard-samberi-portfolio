/**
 * Joins class names, dropping anything falsy.
 *
 * Deliberately four lines: the component set here is small and has no
 * conflicting-class problem to solve, so a variant library would be weight
 * without a purpose.
 */
export function cx(...parts: readonly (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
