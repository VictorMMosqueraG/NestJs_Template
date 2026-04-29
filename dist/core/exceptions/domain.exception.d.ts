import { HttpStatus } from '@nestjs/common';
export declare class DomainException extends Error {
    readonly statusCode: HttpStatus;
    constructor(message: string, statusCode: HttpStatus);
}
