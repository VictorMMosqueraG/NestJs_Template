import { type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import { DomainException } from '../../core/exceptions/domain.exception.js';
export declare class DomainExceptionFilter implements ExceptionFilter {
    private readonly handlers;
    private readonly fallback;
    constructor();
    catch(exception: DomainException, host: ArgumentsHost): void;
    private resolveHandler;
}
