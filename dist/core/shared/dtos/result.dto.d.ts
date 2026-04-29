export declare class ResultDto {
    readonly message: string;
    constructor(message: string);
    static success(message: string): ResultDto;
}
export declare class ResultDataDto<T> {
    readonly results: T;
    constructor(results: T);
    static success<T>(results: T): ResultDataDto<T>;
}
