/**
 * Removes keys with undefined values from an object.
 * Useful for building partial update payloads from DTOs.
 */
export function stripUndefined<T extends object>(
  obj: T,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}

/**
 * Extracts filter fields from a paginated DTO by removing known pagination keys.
 */
export function extractFilters(
  dto: object,
): Record<string, string> {
  const paginationKeys = new Set(['page', 'page_size', 'sort', 'order']);

  return Object.fromEntries(
    Object.entries(dto).filter(
      ([key, value]) => !paginationKeys.has(key) && value !== undefined,
    ),
  ) as Record<string, string>;
}
