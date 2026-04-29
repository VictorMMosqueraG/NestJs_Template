export class PaginatedResultDto<T> {
  readonly results: T[];
  readonly total: number;
  readonly page: number;
  readonly page_size: number;
  readonly has_next: boolean;
  readonly has_prev: boolean;

  private constructor(total: number, page: number, pageSize: number, results: T[]) {
    this.results = results;
    this.total = Math.max(0, total);
    this.page = page;
    this.page_size = pageSize;
    this.has_next = page < (this.total > 0 ? Math.ceil(this.total / pageSize) : 0);
    this.has_prev = page > 1;
  }

  static success<T>(total: number, page: number, pageSize: number, results: T[]): PaginatedResultDto<T> {
    return new PaginatedResultDto(total, page, pageSize, results);
  }
}
