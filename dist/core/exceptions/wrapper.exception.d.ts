import { type HttpStatus } from '@nestjs/common';
import { DomainException } from './domain.exception.js';
export declare class WrapperException extends DomainException {
    readonly source: string;
    readonly title: string;
    constructor(message: string, source: string, statusCode: HttpStatus);
}
