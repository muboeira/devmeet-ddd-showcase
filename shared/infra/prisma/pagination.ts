export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export async function paginate<T>(
  fetch: () => Promise<[T[], number]>,
  page: number,
  limit: number
): Promise<PaginationResult<T>> {
  const [data, total] = await fetch();
  return { data, total, page, limit };
}
