export interface FindPaginatedOptions {
    page: number;
    pageSize: number;
    sort?: string;
    order?: 'asc' | 'desc';
    filters?: Record<string, string>;
}
export interface PaginatedResult<T> {
    results: T[];
    total: number;
}
export interface BaseRepositoryPort<T> {
    create(data: Partial<T>): Promise<T>;
    findById(id: string): Promise<T | null>;
    findPaginated(options: FindPaginatedOptions): Promise<PaginatedResult<T>>;
    update(id: string, data: Partial<T>): Promise<T | null>;
    delete(id: string): Promise<boolean>;
}
