export const isPlaceholder = (value: unknown): value is string =>
  typeof value === "string" && value.startsWith("[PLACEHOLDER");

/**
 * What the published site is built from. A list entry with a placeholder in any of its own
 * fields is left out, so an unfinished slot can't go live by accident.
 */
export function withoutPlaceholders<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.filter((entry) => !isUnfinished(entry)).map(withoutPlaceholders) as T;
  }
  if (value && typeof value === "object") {
    const filled = Object.entries(value).filter(([, field]) => !isPlaceholder(field));
    return Object.fromEntries(filled.map(([key, field]) => [key, withoutPlaceholders(field)])) as T;
  }
  return value;
}

const isUnfinished = (entry: unknown) =>
  isPlaceholder(entry) || (typeof entry === "object" && entry !== null && Object.values(entry).some(isPlaceholder));
