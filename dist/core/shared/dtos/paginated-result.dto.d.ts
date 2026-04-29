export declare class PaginatedResultDto<T> {
    readonly results: T[];
    readonly total: number;
    readonly page: number;
    readonly page_size: number;
    readonly has_next: boolean;
    readonly has_prev: boolean;
    private constructor();
    static success<T>(total: number, page: number, pageSize: number, results: T[]): PaginatedResultDto<T>;
}
